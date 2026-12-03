"use client";

import { Instrument_Sans } from "next/font/google";
import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";

/** The carousel's own typeface, with its width axis for the condensed "Ted Bundy" headline. */
const instrument = Instrument_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
});

/**
 * The hero carousel from the Lifetime home page design (Figma, Lifetime playground, node 390:11720),
 * laid over the still on the laptop screen so it can be played with: hover a panel and it opens,
 * the others close up into slanted slices. Coordinates are the design's own (1440 wide), the strip
 * starting 89px down, under the nav.
 *
 * Each panel is 1030 × 648 with a slanted right edge (top-right 1030,0 → bottom-right 717,648). The
 * panels stack with the left one on top, so each shows from the previous one's slanted edge to its own.
 */

const W = 1030;
const H = 648;
const SLANT_BOTTOM = 717;
const CLIP = `polygon(0 0, 100% 0, ${(SLANT_BOTTOM / W) * 100}% 100%, 0 100%)`;
/** Where the strip starts on the screen (under the 80px nav and its 9px gap). */
const TOP = 89;

/** Right edges (top corner) of the five panels at rest, as in the design. */
const REST: number[] = [543, 1209, 1356, 1524, 1684];
/** Width a closed panel keeps; where the first panel's edge sits when closed. */
const SLICE = 150;
const FIRST_CLOSED = 420;
const LAST = REST[REST.length - 1];

/** Right edges with panel k open: closed slices before and after it, k gets the rest. */
function rightEdges(k: number | null): number[] {
  if (k === null) return REST;
  const n = REST.length;
  const r = new Array<number>(n);
  for (let i = k + 1; i < n; i++) r[i] = LAST - (n - 1 - i) * SLICE;
  if (k === 0) {
    // The first panel can't move right past the screen's left edge, so it opens to its full width.
    r[0] = W;
  } else {
    for (let i = 0; i < k; i++) r[i] = FIRST_CLOSED + i * SLICE;
    r[k] = k < n - 1 ? r[k + 1] - SLICE : LAST;
  }
  return r;
}

type Panel = {
  key: string;
  image: string;
  /** Crop position for the photo (CSS object-position). */
  imagePosition?: string;
  /** Drop shadow cast to the right over the next panel (as on three of the design's panels). */
  shadow?: boolean;
  content: React.ReactNode;
};

const trim: CSSProperties = {
  ["textBoxTrim" as string]: "trim-both",
  ["textBoxEdge" as string]: "cap alphabetic",
};

const NewEpisodes = () => (
  <div
    className="absolute top-[51px] left-[936.74px] -translate-x-full text-right text-[22px] leading-[0.96] font-bold tracking-[-0.33px] whitespace-nowrap text-[#f5f5f5]"
    style={trim}
  >
    <p>
      New
      <br />
      Episodes
    </p>
    <p>
      Sundays
      <br />
      8/7c
    </p>
  </div>
);

const Title = ({
  left,
  lines,
  indent,
}: {
  left: number;
  lines: string[];
  indent?: number;
}) => (
  <div
    className="absolute top-[535px] -translate-y-full text-[70.37px] leading-[0.83] font-bold tracking-[-1.0556px] whitespace-nowrap text-[#f5f5f5]"
    style={{ left, ...trim }}
  >
    {lines.map((line, i) => (
      <p
        key={line}
        style={i === 0 && indent ? { textIndent: indent } : undefined}
      >
        {line}
      </p>
    ))}
  </div>
);

const StreamNow = () => (
  <div className="absolute top-[576px] left-[506px] flex items-center justify-end gap-3">
    <p
      className="w-[157px] text-right text-[20px] leading-[0.96] font-semibold tracking-[-0.3px] text-[#f5f5f5]"
      style={trim}
    >
      Stream Now
    </p>
    <svg
      width="37"
      height="37"
      viewBox="0 0 37 37"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="18.5" cy="18.5" r="18.5" fill="#F5F5F5" />
      <path
        d="M28.9062 18.5L13.2969 27.5121L13.2969 9.48792L28.9062 18.5Z"
        fill="#040404"
      />
    </svg>
  </div>
);

/** Left to right as on screen; the leftmost sits on top. */
const PANELS: Panel[] = [
  {
    key: "bundy",
    // The whole photo, filling the panel: in the design it sits right of a navy strip, which showed when
    // the panel opened all the way.
    image: "/work/mylifetime/carousel/bundy-guard.jpg",
    imagePosition: "70% 50%",
    shadow: true,
    content: (
      <>
        <p
          className="absolute top-[330px] left-[35.74px] w-[711px] text-[100px] leading-[0.83] font-bold tracking-[-1.5px] text-white"
          style={{ fontVariationSettings: '"wdth" 75', ...trim }}
        >
          What It Was Like Growing Up With Ted Bundy
        </p>
        <div className="absolute top-[576px] left-[568px] flex items-center justify-center rounded-[40px] border border-white bg-[rgba(12,12,12,0.2)] p-3 backdrop-blur-[8px]">
          <p
            className="text-[20px] leading-[0.96] font-semibold tracking-[-0.3px] whitespace-nowrap text-white"
            style={trim}
          >
            Read Now
          </p>
        </div>
      </>
    ),
  },
  {
    key: "duck",
    image: "/work/mylifetime/carousel/duck.jpg",
    shadow: true,
    content: (
      <>
        <NewEpisodes />
        <Title
          left={300}
          lines={["”Duck Dynasty:", "The Revival”"]}
          indent={-0.45 * 70.37}
        />
        <StreamNow />
      </>
    ),
  },
  {
    key: "wwe",
    image: "/work/mylifetime/carousel/wwe.jpg",
    content: (
      <>
        <NewEpisodes />
        <Title left={533} lines={["WWE"]} />
        <StreamNow />
      </>
    ),
  },
  {
    key: "stadium",
    image: "/work/mylifetime/carousel/stadium.jpg",
    shadow: true,
    content: (
      <>
        <NewEpisodes />
        <Title left={493} lines={["Stadium", "Lockup"]} />
        <StreamNow />
      </>
    ),
  },
  {
    key: "cam",
    image: "/work/mylifetime/carousel/cam.jpg",
    content: (
      <>
        <NewEpisodes />
        <Title left={533} lines={["/ Cam"]} />
        <StreamNow />
      </>
    ),
  },
];

/** The order the pretend visitor opens the panels in, before letting go and starting over. */
const TOUR = [2, 3, 4, 0, 1];
/** Screen size the layer is laid out in. */
const SCREEN_W = 1440;
const SCREEN_H = 935;
/** Where the cursor waits off the carousel (on the page below it), and the height it travels at. */
const PARKED = { x: 1180, y: 840 };
const CURSOR_Y = 420;
const MOVE_MS = 900;
const HOLD_MS = 2400;

/** A point in the visible slice of panel k with the panels laid out by `rights` (strip coordinates). */
function slicePoint(k: number, rights: number[]): { x: number; y: number } {
  // How far the slanted edges have moved left at the cursor's height.
  const shift = ((W - SLANT_BOTTOM) * CURSOR_Y) / H;
  const from = k === 0 ? 0 : rights[k - 1] - shift;
  const to = Math.min(rights[k] - shift, SCREEN_W);
  return {
    x: Math.min(Math.max((from + to) / 2, 40), SCREEN_W - 40),
    y: CURSOR_Y,
  };
}

const sleep = (ms: number) => new Promise((done) => setTimeout(done, ms));

export function LifetimeCarousel() {
  const [active, setActive] = useState<number | null>(null);
  const [cursor, setCursor] = useState(PARKED);
  const [playing, setPlaying] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);
  const rights = rightEdges(active);

  // Plays on its own, as if someone else were hovering: the cursor glides onto a panel's slice, the
  // panel opens, it moves on to the next, then lets go and the carousel settles back. Starts once the
  // screen is in view; stays still (the design at rest) for reduced motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const strip = stripRef.current;
    if (!strip) return;
    let stopped = false;
    let started = false;
    const tour = async () => {
      setPlaying(true);
      await sleep(800);
      let open: number | null = null;
      while (!stopped) {
        for (const k of TOUR) {
          if (stopped) return;
          const p = slicePoint(k, rightEdges(open));
          setCursor({ x: p.x, y: p.y + TOP });
          await sleep(MOVE_MS);
          if (stopped) return;
          open = k;
          setActive(k);
          await sleep(HOLD_MS);
        }
        setCursor(PARKED);
        open = null;
        setActive(null);
        await sleep(2200);
      }
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          tour();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(strip);
    return () => {
      stopped = true;
      io.disconnect();
    };
  }, []);

  return (
    <>
      <div
        ref={stripRef}
        className={`${instrument.className} absolute left-0 overflow-hidden`}
        style={{ top: TOP, width: SCREEN_W, height: H }}
      >
        {PANELS.map((panel, i) => (
          // Outer layer carries the shadow (a clip-path would cut it off); inner layer is the slanted panel.
          <div
            key={panel.key}
            className="absolute top-0 left-0 transition-transform duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)]"
            style={{
              width: W,
              height: H,
              zIndex: PANELS.length - i,
              transform: `translateX(${rights[i] - W}px)`,
              filter: panel.shadow
                ? "drop-shadow(70px 0 45px rgba(0,0,0,0.6))"
                : undefined,
            }}
          >
            <div
              className="absolute inset-0 overflow-hidden bg-black"
              style={{ clipPath: CLIP }}
            >
              <Image
                src={panel.image}
                alt=""
                fill
                sizes="50vw"
                className="object-cover"
                style={
                  panel.imagePosition
                    ? { objectPosition: panel.imagePosition }
                    : undefined
                }
              />
              {panel.content}
            </div>
          </div>
        ))}
      </div>
      {/* The pretend visitor's cursor: a plain arrow, sized as on a 1440-wide screen. */}
      <svg
        aria-hidden="true"
        width="22"
        height="32"
        viewBox="0 0 22 32"
        className="absolute top-0 left-0 z-10 transition-[transform,opacity] ease-[cubic-bezier(0.45,0,0.2,1)]"
        style={{
          transform: `translate(${cursor.x}px, ${cursor.y}px)`,
          transitionDuration: `${MOVE_MS}ms`,
          opacity: playing ? 1 : 0,
          filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.35))",
          maxHeight: SCREEN_H,
        }}
      >
        <path
          d="M1.5 1.5v24.2l6.1-5.9 3.9 9.4 4.3-1.8-3.9-9.2h8.6L1.5 1.5Z"
          fill="#111"
          stroke="#fff"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </>
  );
}
