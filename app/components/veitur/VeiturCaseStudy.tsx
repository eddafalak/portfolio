import {
  AddressSearch,
  CardSwipe,
  ColourCycle,
  GRADIENT,
  MonitorOnGradient,
  PhoneFlow,
  ServiceTags,
} from "./animated";
import { PHONE_SCREEN, StatusBar, UI_FONT, VeiturPhone } from "./phone";
import { ScaleToWidth } from "./ScaleToWidth";

/*
 * The Veitur case study, rebuilt from gangverk.com/work/veitur (designed by Edda at Gangverk).
 * Full-width blocks with the same small gaps, text rows in the site's 50/50 layout.
 */

const BASE = "/work/veitur";

/** Rounded block wrapper used for every visual. */
const block = "reveal overflow-hidden rounded-[5px]";

/* ───────────── Tablet on a gradient ───────────── */

function TabletOnGradient({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="relative w-full overflow-hidden"
      style={{ aspectRatio: "2992 / 1995", background: GRADIENT }}
    >
      {/* biome-ignore lint/performance/noImgElement: positioned mock layer */}
      <img
        alt=""
        src={`${BASE}/tablet-mock.webp`}
        className="absolute block h-auto max-w-none"
        style={{ left: "29.2112%", top: "6.2657%", width: "41.377%" }}
      />
      <div
        className="absolute overflow-hidden bg-black"
        style={{
          left: "31.2166%",
          top: "9.3734%",
          width: "37.2995%",
          height: "81.1529%",
          borderRadius: `${(36 / 1116) * 100}% / ${(36 / 1619) * 100}%`,
        }}
      >
        {/* biome-ignore lint/performance/noImgElement: positioned mock layer */}
        <img
          alt=""
          src={`${BASE}/tablet-screen.webp`}
          className="block w-full max-w-none"
        />
      </div>
    </div>
  );
}

/* ───────────── Interface pieces ───────────── */

function AccordionRow({ title, first }: { title: string; first?: boolean }) {
  return (
    <div
      className="flex h-[62px] w-full items-center justify-between"
      style={first ? undefined : { borderTop: "1px solid #e8efef" }}
    >
      <p className="font-bold text-[16px] leading-[20px]">{title}</p>
      {/* biome-ignore lint/performance/noImgElement: small static icon */}
      <img
        alt=""
        src={`${BASE}/components-v2/caret-up.svg`}
        className="block size-[16px]"
      />
    </div>
  );
}

function StepDot({ n, done }: { n: number; done?: boolean }) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full font-medium ${
        done ? "bg-[#364c4e] text-white" : "text-[#364c4e]"
      }`}
      style={{
        width: 24,
        height: 24,
        fontSize: 14,
        lineHeight: "16px",
        border: done ? undefined : "2px solid #364c4e",
      }}
    >
      {n}
    </span>
  );
}

const SECTIONS = [
  "Staðsetning",
  "Umsækjandi",
  "Greiðandi",
  "Pípulagningameistari",
  "Rafverktaki",
  "Heimtaug",
  "Fylgigögn",
];

function ComponentsGrid() {
  return (
    <div className="relative aspect-[1504/1003] w-full overflow-hidden bg-[#f4f4f4]">
      {/* biome-ignore lint/performance/noImgElement: background layer under live pieces */}
      <img
        alt="Veitur's interface pieces: Mínar umsóknir, a Hafnað tag, tabs, a switch, a two-step stepper, the application's details, the Stofna umsókn button, Nýtenging húsnæðis, Heitt vatn and people at work in the office"
        src={`${BASE}/components-grid-swap.webp`}
        className="absolute inset-0 block size-full"
      />
      <ScaleToWidth designWidth={1504}>
        <div className="relative" style={{ height: 1003, fontFamily: UI_FONT }}>
          <div className="absolute" style={{ left: 527, top: 48 }}>
            <div
              role="img"
              aria-label={`An application's sections, closed: ${SECTIONS.join(", ")}`}
              className="flex flex-col justify-center overflow-hidden rounded-[8px] bg-white px-[48px] py-[32px]"
              style={{ width: 447, height: 599, color: "#323232" }}
            >
              {SECTIONS.map((title, i) => (
                <AccordionRow key={title} title={title} first={i === 0} />
              ))}
            </div>
          </div>
          <div
            className="absolute flex items-center justify-center"
            style={{ left: 47, top: 452, width: 447, height: 196 }}
          >
            <span
              className="flex items-center bg-white font-medium text-[#404040] uppercase"
              style={{
                height: 24,
                gap: 12,
                paddingInline: 18,
                borderRadius: 18,
                border: "1.5px solid #eef3f1",
                fontSize: 16.5,
                letterSpacing: 0.3,
              }}
            >
              <span
                className="rounded-full bg-[#ca2924]"
                style={{ width: 15, height: 15 }}
              />
              Hafnað
            </span>
          </div>
          <div
            className="absolute flex flex-col items-center justify-center"
            style={{ left: 294, top: 683, width: 203, height: 280 }}
          >
            <StepDot n={1} done />
            {/* biome-ignore lint/performance/noImgElement: small static line */}
            <img
              alt=""
              src={`${BASE}/components-v2/stepper-line.svg`}
              className="block max-w-none"
              style={{ width: 24, height: 69 }}
            />
            <StepDot n={2} />
          </div>
          <div
            className="absolute flex items-center justify-center"
            style={{ left: 528, top: 683, width: 445, height: 280 }}
          >
            <span
              className="flex items-center bg-[#364c4e] font-normal text-white"
              style={{
                height: 55,
                paddingInline: 52,
                borderRadius: 7.5,
                fontSize: 20,
              }}
            >
              Stofna umsókn
            </span>
          </div>
        </div>
      </ScaleToWidth>
    </div>
  );
}

/* ───────────── Plumber's page on a phone ───────────── */

function PlumberPhone() {
  return (
    <VeiturPhone label="A plumber's approval page for Bræðraborgarstígur 16, with Kalt vatn's meters, on a phone">
      <ScaleToWidth designWidth={PHONE_SCREEN.width}>
        <div
          className="relative overflow-hidden bg-white"
          style={{ height: PHONE_SCREEN.height }}
        >
          <div
            className="absolute inset-x-0 overflow-hidden"
            style={{ top: PHONE_SCREEN.status, bottom: 0 }}
          >
            {/* biome-ignore lint/performance/noImgElement: scaled design layer */}
            <img
              alt=""
              src={`${BASE}/mobile-trio/plumber-page.webp`}
              className="block max-w-none"
              style={{ width: PHONE_SCREEN.width }}
            />
          </div>
          <StatusBar />
        </div>
      </ScaleToWidth>
    </VeiturPhone>
  );
}

/* ───────────── Text rows ───────────── */

function TextRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="reveal grid gap-3 sm:grid-cols-2 sm:gap-5">
      <h2 className="text-[12px] leading-[16px] font-medium text-muted">
        {label}
      </h2>
      <div className="space-y-4 text-base leading-[1.6]">{children}</div>
    </section>
  );
}

/* ───────────── Page ───────────── */

export function VeiturCaseStudy() {
  const gap = "mt-3 sm:mt-5";
  return (
    <>
      <div className={`${block} mt-12`}>
        <MonitorOnGradient label="Veitur's Mínar síður being tapped through on a monitor, on a dark-to-light gradient" />
      </div>
      <div className={`${block} ${gap}`}>
        <ColourCycle />
      </div>

      <div className="mt-16 space-y-12 sm:mt-24">
        <TextRow label="Background">
          <p>
            One of the things Veitur's customers need to do is apply for home
            utilities — getting a building hooked up to hot water, electricity,
            cold water, or sewage. It's a process that can involve several
            parties (contractors, homeowners, electricians, plumbers), various
            documents, and steps that differ depending on the desired utility
            connection.
          </p>
          <p>
            The process was complicated for customers. They weren't sure what
            documents to attach, what step they were on or what would happen
            next. Missing or incorrect information caused delays, both for them
            and for Veitur.
          </p>
        </TextRow>
        <TextRow label="Outcome">
          <p>
            We designed and built a new application portal for Veitur, a single
            platform that will eventually include all their applications. The
            first to launch is the redesigned home utilities application, which
            walks users through the process step by step, makes the requirements
            clear up front, and lets people see where they are at any point,
            simplifying a complex process.
          </p>
        </TextRow>
      </div>

      {/* Search + service tags stacked on the left, the payer flow on a phone on the right. */}
      <div className="mt-16 grid grid-cols-1 gap-3 sm:mt-24 sm:gap-5 md:grid-cols-2">
        <div className="grid aspect-[10/11] w-full grid-rows-2 gap-3 sm:gap-5">
          <div className={block}>
            <AddressSearch label="Veitur's address search, typing one address after another: Reynimelur 32, Bræðraborgarstígur 16, Ármúli 2, Laugavegur 77 and Hverfisgata 105" />
          </div>
          <div className={block}>
            <ServiceTags label="Veitur's service tags, Rafmagn, Heitt vatn, Kalt vatn and Fráveita, selected one at a time" />
          </div>
        </div>
        <div
          className={`${block} relative flex aspect-[10/11] w-full items-center justify-center bg-[#f4f4f4]`}
        >
          <div className="h-[80%]">
            <VeiturPhone label="Registering a payer in Veitur's app: tapping Skrá greiðanda, filling in the payer's details and switching on Einn greiðandi">
              <PhoneFlow />
            </VeiturPhone>
          </div>
        </div>
      </div>

      <div className={`${block} ${gap}`}>
        <TabletOnGradient label="Veitur's “Stofna umsókn” page on a tablet standing on a dark-to-light gradient: Nýtenging húsnæðis, Breyta tengingum og búnaði, Smávirkjun and Aftenging" />
      </div>
      <div className={`${block} ${gap}`}>
        <ComponentsGrid />
      </div>
      <div className={`${gap} grid grid-cols-1 gap-3 sm:gap-5 md:grid-cols-2`}>
        <div className={block}>
          <CardSwipe label="Veitur's cards swiping up one at a time: an application's status, Umsóknir, Reynimelur 23, Kalt vatn and an approval request for Ármúli 1" />
        </div>
        <div
          className={`${block} flex aspect-[5/6] w-full items-center justify-center bg-[#f4f4f4]`}
        >
          <div className="h-[80%]">
            <PlumberPhone />
          </div>
        </div>
      </div>
    </>
  );
}

/* ───────────── Home page card ───────────── */

/** Narrow slot: the payer flow on a phone, on light grey. */
export function VeiturCardDetail({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center overflow-hidden rounded-[5px] bg-[#f4f4f4] ${className}`}
    >
      <div className="h-[80%]">
        <VeiturPhone label="Registering a payer in Veitur's app">
          <PhoneFlow />
        </VeiturPhone>
      </div>
    </div>
  );
}

/** Wide slot: Mínar síður on the monitor over the gradient, filling the slot. */
export function VeiturCardMain() {
  return (
    <div
      className="flex h-full items-center overflow-hidden rounded-[5px]"
      style={{ background: GRADIENT }}
    >
      <MonitorOnGradient label="Veitur's Mínar síður on a monitor" />
    </div>
  );
}
