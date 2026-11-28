"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Point = [number, number];

export type ScreenMockProps = {
  /** Device photo/mock in /public. */
  mock: string;
  /** Natural size of the mock image in px. */
  mockSize: [number, number];
  /** Screen corners in mock px: top-left, top-right, bottom-right, bottom-left. */
  corners: [Point, Point, Point, Point];
  /** Live page shown on the screen (laid out at screenSize, not interactive). */
  page: string;
  /** Still of that page at screenSize: shown while it loads and for reduced motion. */
  still: string;
  /** Browser viewport the page is laid out at; match the display's aspect so it isn't stretched. */
  screenSize?: [number, number];
  /** Radius of the display's top corners, in screenSize px. */
  topRadius?: number;
  /** Darken the screen slightly to sit in a dim photo. */
  shade?: boolean;
  /**
   * "aspect" (default): the box takes the mock's own proportions.
   * "cover": the box is sized by its parent (e.g. a card slot) and the mock is cropped to fill it;
   * the screen mapping follows the crop.
   */
  fit?: "aspect" | "cover";
  /** Sizes hint for the mock image. */
  sizes?: string;
  alt: string;
  className?: string;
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
  still,
  screenSize = DEFAULT_SCREEN,
  topRadius = 14,
  shade = true,
  fit = "aspect",
  sizes = "100vw",
  alt,
  className = "",
}: ScreenMockProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState<string | null>(null);
  const [reduced, setReduced] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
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
      const ox = fit === "cover" ? (W - mockSize[0] * k) / 2 : 0;
      const oy = fit === "cover" ? (H - mockSize[1] * k) / 2 : 0;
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
  }, [corners, mockSize, screenSize, fit]);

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
      <Image src={mock} alt={alt} fill sizes={sizes} className="object-cover" />
      {transform ? (
        <div
          aria-hidden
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
          {/* Still first: visible while the page loads, and the only layer for reduced motion. */}
          {/* biome-ignore lint/performance/noImgElement: plain still inside a CSS-warped layer */}
          <img
            src={still}
            alt=""
            className="absolute inset-0 size-full object-cover"
          />
          {reduced ? null : (
            <iframe
              src={page}
              title={alt}
              tabIndex={-1}
              loading="lazy"
              scrolling="no"
              sandbox="allow-scripts allow-same-origin"
              onLoad={() => setLoaded(true)}
              className={`pointer-events-none absolute inset-0 size-full border-0 transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
            />
          )}
          {shade ? (
            // Soft shading so the screen sits in a dim scene.
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-black/0 via-black/5 to-black/25" />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
