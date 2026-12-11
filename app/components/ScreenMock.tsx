"use client";

import Image, { getImageProps } from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";

type Point = [number, number];

export type ScreenMockProps = {
  /** Device photo/mock in /public. */
  mock: string;
  /** Natural size of the mock image in px. */
  mockSize: [number, number];
  /** Screen corners in mock px: top-left, top-right, bottom-right, bottom-left. */
  corners: [Point, Point, Point, Point];
  /** Live page shown on the screen (laid out at screenSize, not interactive). */
  page?: string;
  /** Pixels (in screen points) to shift the live page up, e.g. to hide its fixed nav bar. */
  pageOffsetTop?: number;
  /** Covers the top of the live page with a plain strip (height in points, colour), e.g. its fixed nav. */
  pageCover?: { height: number; color: string };
  /** Still of that page at screenSize: shown while it loads and for reduced motion. */
  still?: string;
  /**
   * A tall page design (instead of a live page) that scrolls slowly on the screen:
   * down to two stops (image y in px at the top of the screen), then back up.
   */
  scroll?: {
    image: string;
    imageSize: [number, number];
    stops: [number, number];
    /** Split-second stop at the first stop, slow scroll on to the second, then straight back up. */
    /** "slow": one even run down to stop 2 with a short pause at the top. */
    glide?: boolean | "slow";
    /** Seconds per loop (default 9.5, or 12 with glide); higher is slower. */
    duration?: number;
  };
  /**
   * A row of cards (one wide image) laid over part of the still, swiped sideways like a carousel:
   * rect is where the row sits on the screen [x, y, w, h] in screenSize px; stops are the row's x
   * offsets to swipe to (two), before it swipes back to the start.
   */
  swipe?: {
    image: string;
    imageSize: [number, number];
    rect: [number, number, number, number];
    stops: [number, number];
  };
  /** Browser viewport the page is laid out at; match the display's aspect so it isn't stretched. */
  screenSize?: [number, number];
  /** Radius of the display's top corners, in screenSize px. */
  topRadius?: number;
  /** Darken the screen slightly to sit in a dim photo. */
  shade?: boolean;
  /**
   * Optional alpha mask (same size as the mock) of exactly where the screen is: the design shows only there,
   * so fingers, a camera cut-out or rounded corners in the photo stay on top of it.
   */
  mask?: string;
  /**
   * "aspect" (default): the box takes the mock's own proportions.
   * "cover": the box is sized by its parent (e.g. a card slot) and the mock is cropped to fill it;
   * the screen mapping follows the crop.
   */
  fit?: "aspect" | "cover";
  /** With fit "cover": which part of the mock to keep, as [x, y] fractions (like object-position). */
  coverPosition?: [number, number];
  /** Sizes hint for the mock image. */
  sizes?: string;
  /** Load the mock eagerly (above the fold, e.g. a hero). */
  priority?: boolean;
  alt: string;
  className?: string;
  /**
   * Live layer on top of the screen, laid out in screenSize px and warped with it (e.g. a carousel to
   * hover). The screen ignores the pointer; give the parts that should react `pointer-events-auto`.
   */
  children?: ReactNode;
};

// Push the warped screen out this many mock px so no old screen pixels show at the edges.
const BLEED = 1.5;

// Default flat "screen" (a laptop browser viewport) before it is warped onto the corners:
// 1440 × 935 = a 1.54 MacBook Pro panel.
const DEFAULT_SCREEN: [number, number] = [1440, 935];

/** Solve the 8 homography params mapping the 4 src points to the 4 dst points. */
function homography(src: Point[], dst: Point[]): number[] {
  const a: number[][] = [];
  const b: number[] = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i];
    const [u, v] = dst[i];
    a.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
    a.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
    b.push(u, v);
  }
  // Gaussian elimination with partial pivoting.
  const n = 8;
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(a[r][col]) > Math.abs(a[pivot][col])) pivot = r;
    }
    [a[col], a[pivot]] = [a[pivot], a[col]];
    [b[col], b[pivot]] = [b[pivot], b[col]];
    for (let r = col + 1; r < n; r++) {
      const f = a[r][col] / a[col][col];
      for (let c = col; c < n; c++) a[r][c] -= f * a[col][c];
      b[r] -= f * b[col];
    }
  }
  const h = new Array(n).fill(0);
  for (let r = n - 1; r >= 0; r--) {
    let s = b[r];
    for (let c = r + 1; c < n; c++) s -= a[r][c] * h[c];
    h[r] = s / a[r][r];
  }
  return h;
}

function matrix3d([w, h]: [number, number], dst: Point[]): string {
  const src: Point[] = [
    [0, 0],
    [w, 0],
    [w, h],
    [0, h],
  ];
  const [h0, h1, h2, h3, h4, h5, h6, h7] = homography(src, dst);
  // CSS matrix3d is column-major.
  return `matrix3d(${[h0, h3, 0, h6, h1, h4, 0, h7, 0, 0, 1, 0, h2, h5, 0, 1].join(",")})`;
}

/** A device mock with a live page (e.g. a landing with a moving hero) laid onto its screen in perspective. */
export function ScreenMock({
  mock,
  mockSize,
  corners,
  page,
  pageOffsetTop = 0,
  pageCover,
  still,
  scroll,
  swipe,
  screenSize = DEFAULT_SCREEN,
  topRadius = 14,
  shade = true,
  mask,
  fit = "aspect",
  coverPosition = [0.5, 0.5],
  sizes = "100vw",
  priority = false,
  alt,
  className = "",
  children,
}: ScreenMockProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState<string | null>(null);
  const [reduced, setReduced] = useState(false);
  // Phones get the still instead of the live page: a whole site in a warped iframe is too heavy there.
  const [small, setSmall] = useState(false);
  const live = page && !reduced && !small;
  const [loaded, setLoaded] = useState(false);
  const [mockLoaded, setMockLoaded] = useState(false);
  // Photo and screen appear together: never the photo's own screen, never a floating design.
  const ready = transform !== null && mockLoaded;

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setSmall(window.matchMedia("(max-width: 639px)").matches);
    const box = boxRef.current;
    if (!box) return;
    // Corners pushed BLEED px outward from the screen's centre.
    const cx = corners.reduce((sum, [x]) => sum + x, 0) / 4;
    const cy = corners.reduce((sum, [, y]) => sum + y, 0) / 4;
    const bled: Point[] = corners.map(([x, y]) => {
      const d = Math.hypot(x - cx, y - cy);
      return [x + ((x - cx) / d) * BLEED, y + ((y - cy) / d) * BLEED];
    });
    const update = () => {
      const W = box.clientWidth;
      const H = box.clientHeight;
      // Same maths as object-cover: scale to cover the box, centred.
      const k =
        fit === "cover"
          ? Math.max(W / mockSize[0], H / mockSize[1])
          : W / mockSize[0];
      // Same maths as object-position: the leftover space split by coverPosition.
      const ox = fit === "cover" ? (W - mockSize[0] * k) * coverPosition[0] : 0;
      const oy = fit === "cover" ? (H - mockSize[1] * k) * coverPosition[1] : 0;
      setTransform(
        matrix3d(
          screenSize,
          bled.map(([x, y]) => [ox + x * k, oy + y * k]),
        ),
      );
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(box);
    return () => ro.disconnect();
    // Depends on the two numbers, not the (fresh-per-render default) array.
  }, [corners, mockSize, screenSize, fit, coverPosition[0], coverPosition[1]]);

  // Screen images go through the image optimiser, sized for the box on screen, never the raw file
  // (a full-page capture can be 40+ megapixels, more than a phone browser decodes cleanly).
  const optimised = (src: string) => {
    const { props } = getImageProps({
      src,
      alt: "",
      fill: true,
      sizes,
      quality: 95,
    });
    return { src: props.src, srcSet: props.srcSet, sizes: props.sizes };
  };

  return (
    <div
      ref={boxRef}
      className={`relative overflow-hidden ${fit === "cover" ? "size-full" : ""} ${className}`}
      style={
        fit === "aspect"
          ? { aspectRatio: `${mockSize[0]} / ${mockSize[1]}` }
          : undefined
      }
    >
      {/* Hidden until the screen layer is placed, so the mock's own screen never flashes. */}
      <Image
        src={mock}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        onLoad={() => setMockLoaded(true)}
        className={`object-cover transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`}
        style={{
          objectPosition: `${coverPosition[0] * 100}% ${coverPosition[1] * 100}%`,
        }}
      />
      {ready ? (
        // Wrapper covers the box exactly like the mock image, so a mask lines up with the photo.
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={
            mask
              ? {
                  maskImage: `url(${mask})`,
                  WebkitMaskImage: `url(${mask})`,
                  maskSize: fit === "cover" ? "cover" : "100% 100%",
                  WebkitMaskSize: fit === "cover" ? "cover" : "100% 100%",
                  maskPosition: `${coverPosition[0] * 100}% ${coverPosition[1] * 100}%`,
                  WebkitMaskPosition: `${coverPosition[0] * 100}% ${coverPosition[1] * 100}%`,
                  maskRepeat: "no-repeat",
                  WebkitMaskRepeat: "no-repeat",
                }
              : undefined
          }
        >
          <div
            className="absolute top-0 left-0 overflow-hidden bg-black"
            style={{
              width: screenSize[0],
              height: screenSize[1],
              borderTopLeftRadius: topRadius,
              borderTopRightRadius: topRadius,
              transformOrigin: "0 0",
              transform,
            }}
          >
            {scroll ? (
              // The design at the screen's width; page-scroll moves it between the stops (still for reduced motion).
              // biome-ignore lint/performance/noImgElement: plain image inside a CSS-warped layer
              <img
                {...optimised(scroll.image)}
                alt=""
                className={`page-scroll absolute top-0 left-0 block h-auto w-full max-w-none ${scroll.glide === "slow" ? "page-scroll-slow" : scroll.glide ? "page-scroll-glide" : ""}`}
                style={{
                  ["--page-stop-1" as string]: `${(-scroll.stops[0] / scroll.imageSize[1]) * 100}%`,
                  ["--page-stop-2" as string]: `${(-scroll.stops[1] / scroll.imageSize[1]) * 100}%`,
                  ...(scroll.duration && {
                    animationDuration: `${scroll.duration}s`,
                  }),
                }}
              />
            ) : null}
            {/* Still first: visible while the page loads, and the only layer for reduced motion. */}
            {still ? (
              // biome-ignore lint/performance/noImgElement: plain still inside a CSS-warped layer
              <img
                {...optimised(still)}
                alt=""
                className="absolute inset-0 size-full object-cover"
              />
            ) : null}
            {swipe ? (
              // The card row over the still, clipped to its place on the screen and swiped sideways.
              <div
                className="absolute overflow-hidden"
                style={{
                  left: swipe.rect[0],
                  top: swipe.rect[1],
                  width: swipe.rect[2],
                  height: swipe.rect[3],
                }}
              >
                {/* Full-size file: the row is several screens wide, so the optimiser's screen-sized pick would be soft. */}
                {/* biome-ignore lint/performance/noImgElement: plain image inside a CSS-warped layer */}
                <img
                  src={swipe.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="card-swipe absolute top-0 left-0 block max-w-none"
                  style={{
                    width: swipe.imageSize[0],
                    height: swipe.imageSize[1],
                    ["--swipe-1" as string]: `${-swipe.stops[0]}px`,
                    ["--swipe-2" as string]: `${-swipe.stops[1]}px`,
                  }}
                />
              </div>
            ) : null}
            {children}
            {!live ? null : (
              <iframe
                src={page}
                title={alt}
                tabIndex={-1}
                loading="lazy"
                scrolling="no"
                sandbox="allow-scripts allow-same-origin"
                onLoad={() => setLoaded(true)}
                // Taller by the offset and moved up by it, so the page's top strip sits above the screen.
                style={
                  pageOffsetTop
                    ? {
                        top: -pageOffsetTop,
                        height: `calc(100% + ${pageOffsetTop}px)`,
                      }
                    : undefined
                }
                className={`pointer-events-none absolute inset-0 size-full border-0 transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
              />
            )}
            {live && pageCover ? (
              <div
                className="pointer-events-none absolute top-0 right-0 left-0"
                style={{
                  height: pageCover.height,
                  backgroundColor: pageCover.color,
                }}
              />
            ) : null}
            {shade ? (
              // Soft shading so the screen sits in a dim scene.
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-black/0 via-black/5 to-black/25" />
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
