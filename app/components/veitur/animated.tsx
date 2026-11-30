"use client";

import { useEffect, useState } from "react";
import { PHONE_SCREEN, StatusBar, UI_FONT } from "./phone";
import { ScaleToWidth } from "./ScaleToWidth";

/*
 * The animated pieces of the Veitur case study (from gangverk.com/work/veitur).
 * Each one holds still when the viewer prefers reduced motion.
 */

const BASE = "/work/veitur";
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const GRADIENT =
  "linear-gradient(180deg, #141e1f 0%, #1a2729 34%, #8fa9af 66%, #c9d6d9 84%, #e8efef 100%)";

/* ───────────── Monitor: Mínar síður tapped through on a gradient ───────────── */

const TABLET_PAGES = [
  `${BASE}/tablet/1-umsoknir.webp`,
  `${BASE}/tablet/2-application.webp`,
];
// Each step: scroll to these offsets (1.85s apart), then tap to switch to the other page.
const TABLET_STEPS: {
  page: number;
  scrolls: number[];
  tap: [number, number];
}[] = [
  { page: 0, scrolls: [640, 1280, 900], tap: [170, 158] },
  { page: 1, scrolls: [380, 720, 0], tap: [160, 152] },
];
const FLOW_WIDTH = 1440;

function TabletFlow({ height }: { height: number }) {
  const [step, setStep] = useState(0);
  const [offset, setOffset] = useState(0);
  const [animate, setAnimate] = useState(false);
  const [tap, setTap] = useState<[number, number] | null>(null);

  useEffect(() => {
    if (reducedMotion()) return;
    let stopped = false;
    (async () => {
      let i = 0;
      while (!stopped) {
        const current = TABLET_STEPS[i];
        await wait(1500);
        for (const y of current.scrolls) {
          if (stopped) return;
          setAnimate(true);
          setOffset(y);
          await wait(1850);
        }
        if (stopped) return;
        i = (i + 1) % TABLET_STEPS.length;
        const next = i;
        setTap(current.tap);
        await wait(80);
        setTap(null);
        setAnimate(false);
        setOffset(0);
        setStep(next);
      }
    })();
    return () => {
      stopped = true;
    };
  }, []);

  const shown = TABLET_PAGES[TABLET_STEPS[step].page];
  return (
    <div
      className="relative overflow-hidden bg-white"
      style={{ width: FLOW_WIDTH, height }}
    >
      {TABLET_PAGES.map((src) => (
        <div
          key={src}
          className="absolute inset-0"
          style={{ visibility: src === shown ? "visible" : "hidden" }}
        >
          <div
            className="relative"
            style={{
              width: FLOW_WIDTH,
              transform: `translateY(${src === shown ? -offset : 0}px)`,
              transition:
                animate && src === shown
                  ? "transform 1200ms cubic-bezier(0.65, 0, 0.35, 1)"
                  : "none",
            }}
          >
            {/* biome-ignore lint/performance/noImgElement: scaled design layer */}
            <img
              alt=""
              src={src}
              className="block max-w-none"
              style={{ width: FLOW_WIDTH }}
            />
          </div>
          {/* The header stays put while the page scrolls under it. */}
          <div
            className="absolute inset-x-0 top-0 overflow-hidden"
            style={{ height: 80 }}
          >
            {/* biome-ignore lint/performance/noImgElement: scaled design layer */}
            <img
              alt=""
              src={src}
              className="block max-w-none"
              style={{ width: FLOW_WIDTH }}
            />
          </div>
        </div>
      ))}
      <span
        aria-hidden
        className="pointer-events-none absolute size-[32px] rounded-full bg-black/25"
        style={{
          left: tap?.[0] ?? -200,
          top: tap?.[1] ?? -200,
          translate: "-50% -50%",
          opacity: tap ? 1 : 0,
        }}
      />
    </div>
  );
}

export function MonitorOnGradient({ label }: { label: string }) {
  const screenH = Math.round(708.75);
  const screen = {
    left: 122,
    top: Math.round((1003 - screenH) / 2),
    width: 1260,
  };
  const scale = screen.width / FLOW_WIDTH;
  return (
    <div
      role="img"
      aria-label={label}
      className="relative w-full overflow-hidden"
      style={{ aspectRatio: "1504 / 1003", background: GRADIENT }}
    >
      <ScaleToWidth designWidth={1504}>
        <div className="relative" style={{ height: 1003 }}>
          <div
            className="absolute bg-[#0d0f11] shadow-[0_24px_60px_rgba(0,0,0,0.35),inset_0_0_0_1.5px_#4a5157]"
            style={{
              left: screen.left - 9,
              top: screen.top - 9,
              width: screen.width + 18,
              height: screenH + 18,
              borderRadius: 18,
            }}
          >
            <div
              className="absolute overflow-hidden bg-white"
              style={{
                left: 9,
                top: 9,
                width: screen.width,
                height: screenH,
                borderRadius: 10,
              }}
            >
              <div
                className="origin-top-left"
                style={{ transform: `scale(${scale})` }}
              >
                <TabletFlow height={Math.round(screenH / scale)} />
              </div>
            </div>
          </div>
        </div>
      </ScaleToWidth>
    </div>
  );
}

/* ───────────── Colours: groups slide up every 2.2s ───────────── */

const COLOURS = [
  [
    { name: "Berg", hex: "#323232" },
    { name: "Hvítur", hex: "#ffffff", light: true },
    { name: "Dökkgrár", hex: "#364c4e" },
  ],
  [
    { name: "Kvika", hex: "#b42828" },
    { name: "Gróður", hex: "#96d23c", light: true },
    { name: "Vatn", hex: "#4cd0dc", light: true },
    { name: "Haf", hex: "#0e8ca6" },
    { name: "Gulur", hex: "#f6d51c", light: true },
  ],
  [
    { name: "Grængrár", hex: "#5a8c96" },
    { name: "Grár", hex: "#8fa9af" },
    { name: "Ljósgrár", hex: "#c9d6d9", light: true },
    { name: "Gráslikja", hex: "#e8efef", light: true },
  ],
];
const R = "0.8cqw";

export function ColourCycle() {
  const [index, setIndex] = useState(0);
  const [running, setRunning] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setRunning(!reducedMotion());
  }, []);

  useEffect(() => {
    if (!running) return;
    // The last group repeats the first: jump back to it unseen.
    if (index === COLOURS.length) {
      const t = setTimeout(() => {
        setAnimate(false);
        setIndex(0);
      }, 900);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setAnimate(true);
      setIndex((i) => i + 1);
    }, 2200);
    return () => clearTimeout(t);
  }, [running, index]);

  return (
    <div
      role="img"
      aria-label={`Veitur's colours: ${COLOURS.flat()
        .map((c) => `${c.name} ${c.hex.toUpperCase()}`)
        .join(", ")}`}
      className="relative w-full overflow-hidden bg-white [container-type:inline-size]"
      style={{ aspectRatio: "1504 / 784" }}
    >
      <div
        className="absolute inset-0"
        style={{
          transform: `translateY(${-100 * index}%)`,
          transition: animate
            ? "transform 900ms cubic-bezier(0.65, 0, 0.35, 1)"
            : "none",
        }}
      >
        {[...COLOURS, COLOURS[0]].map((group, g) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: the first group appears twice
            key={g}
            className="absolute inset-x-0 flex h-full flex-col"
            style={{ top: `${100 * g}%` }}
          >
            {group.map((c, i) => (
              <div
                key={c.name}
                className="relative flex flex-1 leading-none"
                style={{
                  backgroundColor: c.hex,
                  color: "light" in c ? "#323232" : "#ffffff",
                  borderRadius: R,
                  marginTop: i === 0 ? 0 : `-${R}`,
                  zIndex: i,
                  boxShadow:
                    c.hex === "#ffffff" ? "inset 0 0 0 1px #e8efef" : undefined,
                  fontSize: "max(10px, 1.1cqw)",
                  padding: `calc(${R} + 0.9cqw) 1.1cqw`,
                }}
              >
                <span className="w-1/2">{c.name}</span>
                <span>{c.hex.toUpperCase()}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────────── Address search: types one address after another ───────────── */

const ADDRESSES = [
  "Reynimelur 32",
  "Bræðraborgarstígur 16",
  "Ármúli 2",
  "Laugavegur 77",
  "Hverfisgata 105",
];
const cq640 = (px: number) => `${(px / 640) * 100}cqw`;

export function AddressSearch({ label }: { label: string }) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (reducedMotion()) return;
    let stopped = false;
    (async () => {
      await wait(450);
      for (let a = 0; !stopped; a = (a + 1) % ADDRESSES.length) {
        const address = ADDRESSES[a];
        for (let n = 1; n <= address.length && !stopped; n++) {
          setText(address.slice(0, n));
          await wait(75);
        }
        await wait(1300);
        for (let n = address.length - 1; n >= 0 && !stopped; n--) {
          setText(address.slice(0, n));
          await wait(28);
        }
        await wait(450);
      }
    })();
    return () => {
      stopped = true;
    };
  }, []);

  return (
    <div
      role="img"
      aria-label={label}
      className="flex size-full items-center justify-center bg-[#323232]"
      style={{ containerType: "inline-size" }}
    >
      <div
        className="flex items-center justify-between rounded-[4px] border border-[#e8efef] bg-white"
        style={{
          width: cq640(380),
          height: cq640(48),
          paddingInline: cq640(16),
          fontFamily: UI_FONT,
        }}
      >
        <p
          className="flex items-center whitespace-pre"
          style={{ fontSize: cq640(18), lineHeight: cq640(24) }}
        >
          {text ? (
            <span className="text-[#323232]">{text}</span>
          ) : (
            <span className="text-[#666]">leita eftir heimilisfangi</span>
          )}
          {text ? (
            <span
              className="inline-block bg-[#323232]"
              style={{ width: 1, height: cq640(20), marginLeft: 1 }}
            />
          ) : null}
        </p>
        {/* biome-ignore lint/performance/noImgElement: small static icon */}
        <img
          alt=""
          src={`${BASE}/search-icon.svg`}
          className="block"
          style={{ width: cq640(24), height: cq640(24) }}
        />
      </div>
    </div>
  );
}

/* ───────────── Service tags: selected one at a time ───────────── */

const SERVICES = [
  { icon: `${BASE}/services/rafmagn.svg`, color: "#96d23c" },
  { icon: `${BASE}/services/heitt-vatn.svg`, color: "#b42828" },
  { icon: `${BASE}/services/kalt-vatn.svg`, color: "#4cd0dc" },
  { icon: `${BASE}/services/fraveita.svg`, color: "#0e8ca6" },
];

export function ServiceTags({ label }: { label: string }) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (reducedMotion()) return;
    let i = 0;
    setActive(0);
    const t = setInterval(() => {
      i = (i + 1) % SERVICES.length;
      setActive(i);
    }, 900);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      role="img"
      aria-label={label}
      className="flex size-full items-center justify-center bg-[#f4f4f4]"
      style={{ containerType: "inline-size" }}
    >
      <div className="flex items-center" style={{ gap: cq640(24) }}>
        {SERVICES.map((s, i) => {
          const on = i === active;
          return (
            <span
              key={s.icon}
              className="flex items-center justify-center rounded-full border"
              style={{
                width: cq640(64),
                height: cq640(64),
                backgroundColor: on ? s.color : "#ffffff",
                borderColor: on ? s.color : "#e8efef",
                transition:
                  "background-color 140ms ease-out, border-color 140ms ease-out",
              }}
            >
              {/* biome-ignore lint/performance/noImgElement: small static icon */}
              <img
                alt=""
                src={s.icon}
                className="block"
                style={{
                  width: cq640(32),
                  height: cq640(32),
                  filter: on ? "brightness(0) invert(1)" : "none",
                }}
              />
            </span>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────── Phone: registering a payer ───────────── */

const FLOW = `${BASE}/phone-flow`;
const PAGE_SCROLL = Math.round(961 - 494.65);
// Text typed into the drawer's fields; box = [left, right, top, bottom] in drawer px.
const FIELDS = [
  { text: "1312913299", box: [45, 136, 185, 200] },
  { text: "Edda Krisjánsdóttir", box: [45, 189, 281, 299] },
  { text: "7904608", box: [44, 109, 377, 392] },
];
const FIELD_TAPS = [
  [200, 192],
  [200, 290],
  [200, 385],
];
type FlowState = {
  scrolled: boolean;
  drawer: boolean;
  typed: number[];
  switchOn: boolean;
  done: boolean;
  tap: number[] | null;
};
const START: FlowState = {
  scrolled: false,
  drawer: false,
  typed: [0, 0, 0],
  switchOn: false,
  done: false,
  tap: null,
};
const END: FlowState = {
  ...START,
  scrolled: true,
  drawer: true,
  typed: FIELDS.map((f) => f.text.length),
  switchOn: true,
  done: true,
};

export function PhoneFlow() {
  const [state, setState] = useState<FlowState>(START);

  useEffect(() => {
    if (reducedMotion()) {
      setState(END);
      return;
    }
    let stopped = false;
    const set = (patch: Partial<FlowState>) =>
      !stopped && setState((s) => ({ ...s, ...patch }));
    const tapAt = async (tap: number[], patch?: Partial<FlowState>) => {
      set({ tap });
      await wait(110);
      if (patch) set(patch);
      await wait(90);
      set({ tap: null });
    };
    (async () => {
      while (!stopped) {
        setState(START);
        await wait(800);
        set({ scrolled: true });
        await wait(1800);
        await tapAt([298, 961 - PAGE_SCROLL + 47], { drawer: true });
        await wait(600);
        for (let f = 0; f < FIELDS.length && !stopped; f++) {
          const [x, y] = FIELD_TAPS[f];
          await tapAt([x, 143 + y]);
          const length = FIELDS[f].text.length;
          for (let n = 1; n <= length && !stopped; n++) {
            setState((s) => ({
              ...s,
              typed: s.typed.map((t, i) => (i === f ? n : t)),
            }));
            await wait(30);
          }
          await wait(160);
        }
        await tapAt([335, 603], { switchOn: true });
        await wait(150);
        set({ done: true });
        await wait(1300);
      }
    })();
    return () => {
      stopped = true;
    };
  }, []);

  const { scrolled, drawer, typed, switchOn, done, tap } = state;
  return (
    <ScaleToWidth designWidth={PHONE_SCREEN.width}>
      <div
        className="relative overflow-hidden bg-white"
        style={{ height: PHONE_SCREEN.height }}
      >
        <div>
          <div
            className="absolute inset-x-0 overflow-hidden"
            style={{ top: 47, height: 761 }}
          >
            {/* biome-ignore lint/performance/noImgElement: scaled design layer */}
            <img
              alt=""
              src={`${FLOW}/1-page.webp`}
              className="block max-w-none"
              style={{
                width: 390,
                transform: `translateY(${scrolled ? -PAGE_SCROLL : 0}px)`,
                transition: scrolled
                  ? "transform 1300ms cubic-bezier(0.45,0,0.2,1)"
                  : "none",
              }}
            />
            <div className="absolute inset-x-0 top-0 h-[80px] overflow-hidden">
              {/* biome-ignore lint/performance/noImgElement: scaled design layer */}
              <img
                alt=""
                src={`${FLOW}/1-page.webp`}
                className="block max-w-none"
                style={{ width: 390 }}
              />
            </div>
          </div>
          <div
            className="absolute inset-0 bg-black"
            style={{ opacity: drawer ? 0.45 : 0 }}
          />
          <div
            className="absolute inset-x-0"
            style={{
              top: 143,
              transform: `translateY(${drawer ? 0 : 665}px)`,
              transition: drawer
                ? "transform 450ms cubic-bezier(0.32,0.72,0,1)"
                : "none",
            }}
          >
            <div className="relative overflow-hidden" style={{ height: 84 }}>
              {/* biome-ignore lint/performance/noImgElement: scaled design layer */}
              <img
                alt=""
                src={`${FLOW}/2-drawer.webp`}
                className="block max-w-none"
                style={{ width: 390 }}
              />
            </div>
            <div
              className="overflow-hidden bg-white"
              style={{ height: done ? 108 : 0 }}
            >
              {/* biome-ignore lint/performance/noImgElement: scaled design layer */}
              <img
                alt=""
                src={`${FLOW}/3-banner.webp`}
                className="block max-w-none"
                style={{ width: 390, opacity: done ? 1 : 0 }}
              />
            </div>
            <div className="relative overflow-hidden" style={{ height: 581 }}>
              {/* biome-ignore lint/performance/noImgElement: scaled design layer */}
              <img
                alt=""
                src={`${FLOW}/2-drawer.webp`}
                className="block max-w-none"
                style={{ width: 390, marginTop: -84 }}
              />
              {/* White covers that shrink as each field's text is "typed". */}
              {FIELDS.map((f, i) => {
                const [left, right, top, bottom] = f.box;
                const shown =
                  (right - left) * ((typed[i] ?? 0) / f.text.length);
                return (
                  <span
                    key={f.text}
                    className="absolute bg-white"
                    style={{
                      left: left + shown,
                      top: top - 84,
                      width: Math.max(0, right - left - shown + 2),
                      height: bottom - top,
                    }}
                  />
                );
              })}
              <span
                className="absolute rounded-full"
                style={{
                  left: 312,
                  top: 363,
                  width: 46,
                  height: 26,
                  backgroundColor: switchOn ? "#364c4e" : "#c9d6d9",
                  transition: switchOn
                    ? "background-color 150ms ease-out"
                    : "none",
                }}
              >
                <span
                  className="absolute top-[3px] left-[3px] size-[20px] rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.2)]"
                  style={{
                    transform: `translateX(${switchOn ? 20 : 0}px)`,
                    transition: switchOn
                      ? "transform 150ms cubic-bezier(0.25, 1, 0.5, 1)"
                      : "none",
                  }}
                />
              </span>
            </div>
          </div>
          <StatusBar />
        </div>
        <span
          aria-hidden
          className="pointer-events-none absolute size-[44px] rounded-full bg-black/25"
          style={{
            left: tap?.[0] ?? -100,
            top: tap?.[1] ?? -100,
            translate: "-50% -50%",
            opacity: tap ? 1 : 0,
          }}
        />
      </div>
    </ScaleToWidth>
  );
}

/* ───────────── Cards: swipe up one at a time ───────────── */

const CARDS: {
  src: string;
  height: number;
  text?: {
    left: number;
    top: number;
    width: number;
    height: number;
    lines: string;
    ground: string;
    ink: string;
  };
}[] = [
  { src: `${BASE}/cards/status-white.webp`, height: 316 },
  {
    src: `${BASE}/cards/umsoknir.webp`,
    height: 479,
    text: {
      left: 24,
      top: 347,
      width: 326,
      height: 48,
      lines:
        "Hér getur þú stofnað nýja umsókn eða fylgst með stöðu þeirra sem eru í vinnslu.",
      ground: "#fbfbfb",
      ink: "#323232",
    },
  },
  { src: `${BASE}/cards/reynimelur.webp`, height: 160 },
  { src: `${BASE}/cards/kalt-vatn.webp`, height: 245 },
  { src: `${BASE}/cards/samthykkt-request.webp`, height: 176 },
];

export function CardSwipe({ label }: { label: string }) {
  const [index, setIndex] = useState(0);
  const [sliding, setSliding] = useState(false);

  useEffect(() => {
    if (reducedMotion()) return;
    let t: ReturnType<typeof setTimeout>;
    const next = () => {
      setSliding(true);
      t = setTimeout(() => {
        setIndex((i) => i + 1);
        setSliding(false);
        t = setTimeout(next, 1400);
      }, 650);
    };
    t = setTimeout(next, 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      role="img"
      aria-label={label}
      className="relative aspect-[5/6] w-full overflow-hidden bg-[#323232]"
    >
      <ScaleToWidth designWidth={680}>
        <div className="relative overflow-hidden" style={{ height: 816 }}>
          <div
            className="absolute inset-x-0 top-0"
            style={{
              transform: `translateY(${sliding ? -816 : 0}px)`,
              transition: sliding
                ? "transform 650ms cubic-bezier(0.65, 0, 0.35, 1)"
                : "none",
            }}
          >
            {[0, 1].map((slot) => {
              const card = CARDS[(slot + index) % CARDS.length];
              return (
                <div
                  key={slot + index}
                  className="flex items-center justify-center"
                  style={{ height: 816 }}
                >
                  <div className="relative">
                    {/* biome-ignore lint/performance/noImgElement: scaled design layer */}
                    <img
                      alt=""
                      src={card.src}
                      className="block max-w-none rounded-[8px] shadow-[0_2px_16px_rgba(0,0,0,0.06)]"
                      style={{ width: 374, height: card.height }}
                    />
                    {card.text ? (
                      <p
                        className="absolute text-[16px] leading-[24px]"
                        style={{
                          left: card.text.left - 4,
                          top: card.text.top - 2,
                          width: card.text.width + 8,
                          height: card.text.height + 4,
                          padding: "2px 4px",
                          backgroundColor: card.text.ground,
                          color: card.text.ink,
                          fontFamily: UI_FONT,
                        }}
                      >
                        {card.text.lines}
                      </p>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </ScaleToWidth>
    </div>
  );
}
