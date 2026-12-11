import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LifetimeCarousel } from "@/app/components/LifetimeCarousel";
import { Palette } from "@/app/components/Palette";
import { PhoneScreens } from "@/app/components/PhoneScreens";
import { ScreenMock } from "@/app/components/ScreenMock";
import { VeiturCaseStudy } from "@/app/components/veitur/VeiturCaseStudy";
import { projects } from "@/lib/content";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/work/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project?.title };
}

export default function ProjectPage(props: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <ProjectContent params={props.params} />
    </Suspense>
  );
}

/**
 * A full page design in a square-cornered 16:10 window on a coloured panel (default light blue #E3E4EA).
 * The page scrolls down to two stops, then back to the top (paused on hover, still for reduced motion).
 */
function PageShowcase({
  image,
  imageSize,
  stops,
  alt,
  color = "#e3e4ea",
  frames,
  className,
}: {
  image: string;
  imageSize: [number, number];
  /** Two scroll stops: the image y (px) that should sit at the top of the window. */
  stops?: [number, number];
  alt: string;
  /** Panel colour behind the window. */
  color?: string;
  /** Two window-sized frames that switch back and forth instead of a scrolling page. */
  frames?: [string, string];
  className: string;
}) {
  const WINDOW_ASPECT = 16 / 10;
  // Furthest the page can travel (its bottom at the window's bottom), as a fraction of the image height.
  const visible = 1 / WINDOW_ASPECT / (imageSize[1] / imageSize[0]);
  const maxTravel = 1 - visible;
  // Default stops: halfway, then the bottom.
  const [s1, s2] = (
    stops ?? [(maxTravel / 2) * imageSize[1], maxTravel * imageSize[1]]
  ).map((y) => `${-Math.min(y / imageSize[1], maxTravel) * 100}%`);
  return (
    <div
      className={`reveal group relative aspect-[3/2] overflow-hidden rounded-[5px] ${className}`}
      style={{ backgroundColor: color }}
    >
      <div className="absolute top-[12.2%] right-[7.4%] left-[7.4%]">
        <div
          className="overflow-hidden bg-white"
          style={{ aspectRatio: "16 / 10" }}
        >
          {frames ? (
            // The second frame fades in over the first and back out: a slider switching between two slides.
            <div className="relative size-full">
              <Image
                src={frames[0]}
                alt={alt}
                fill
                sizes="(min-width: 640px) 86vw, 100vw"
                quality={95}
                className="object-cover"
              />
              <Image
                src={frames[1]}
                alt=""
                fill
                sizes="(min-width: 640px) 86vw, 100vw"
                quality={95}
                className="slide-swap object-cover group-hover:[animation-play-state:paused]"
              />
            </div>
          ) : (
            <Image
              src={image}
              alt={alt}
              width={imageSize[0]}
              height={imageSize[1]}
              sizes="(min-width: 640px) 86vw, 100vw"
              quality={95}
              className="page-scroll block h-auto w-full group-hover:[animation-play-state:paused]"
              style={{
                ["--page-stop-1" as string]: s1,
                ["--page-stop-2" as string]: s2,
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

/** Image slot: shows the image when given, otherwise a colour tile. */
function Shot({
  src,
  color,
  alt,
  className,
  sizes,
  aspect,
  position,
  quality,
}: {
  src?: string;
  color: string;
  alt: string;
  className: string;
  sizes: string;
  /** Optional [width, height] to size the slot to an image's own proportions. */
  aspect?: [number, number];
  /** Optional object-position for the crop, e.g. "50% 35%". */
  position?: string;
  /** Image quality (75 default; 95 for screens with small text). */
  quality?: 75 | 95;
}) {
  return (
    <div
      className={`reveal relative overflow-hidden rounded-[5px] ${className}`}
      style={{
        backgroundColor: color,
        ...(aspect && { aspectRatio: `${aspect[0]} / ${aspect[1]}` }),
      }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          quality={quality}
          className="object-cover"
          style={position ? { objectPosition: position } : undefined}
        />
      ) : null}
    </div>
  );
}

async function ProjectContent({
  params,
}: {
  params: PageProps<"/work/[slug]">["params"];
}) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const [light, dark] = project.tone;
  const imgs = project.caseImages;

  const meta = [
    { label: "Client", value: project.client },
    { label: "Role", value: project.role },
    { label: "Year", value: project.year },
    { label: "Industry", value: project.industry },
  ].filter((m) => m.value);

  return (
    <article className="pt-10 pb-8 sm:pt-14">
      <Link
        href="/#work"
        className="inline-flex items-center gap-2 rounded-full border border-foreground/10 px-3.5 py-1.5 text-[15px] transition-colors duration-200 hover:border-foreground/30"
      >
        <span aria-hidden>←</span> Back
      </Link>

      {/* Header: big title on the left half; intro, dashed rule and meta on the right half.
          Both trim the space above their capitals (text-box), so the title's top lines up with the intro's first line. */}
      <header className="reveal mt-24 grid items-start gap-8 sm:mt-32 sm:grid-cols-2 sm:gap-5">
        <h1 className="text-[clamp(3rem,8vw,6rem)] leading-[1.05] font-normal tracking-[-0.035em] [text-box:trim-both_cap_alphabetic]">
          {project.title}
        </h1>
        <div>
          {project.intro ? (
            <p className="text-[18px] leading-[1.35] [text-box:trim-start_cap_alphabetic] sm:text-[24px] sm:leading-[1.3]">
              {project.intro}
            </p>
          ) : null}
          <dl className="mt-10 grid grid-cols-2 gap-x-3 gap-y-6 border-t border-dashed border-foreground/15 pt-6 text-[14px] leading-[20px] sm:flex sm:justify-between sm:gap-x-5">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="text-muted">{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block text-[14px] underline decoration-foreground/30 underline-offset-4 transition-colors duration-200 hover:decoration-foreground"
            >
              Visit site ↗
            </a>
          ) : null}
        </div>
      </header>

      {project.caseStudy === "veitur" ? (
        <VeiturCaseStudy />
      ) : (
        <>
          {/* Hero: device mock with a live page on screen, or a plain image slot */}
          {project.heroScreen ? (
            <ScreenMock
              {...project.heroScreen}
              priority
              alt={project.title}
              className="reveal mt-12 rounded-[5px]"
            >
              {project.heroLive === "lifetime-carousel" ? (
                <LifetimeCarousel />
              ) : null}
            </ScreenMock>
          ) : (
            <Shot
              src={imgs?.hero}
              color={dark}
              alt={project.title}
              sizes="100vw"
              aspect={imgs?.heroSize}
              quality={95}
              className={`mt-12 ${imgs?.heroSize ? "" : "aspect-[16/10]"}`}
            />
          )}

          {/* Page splits into two equal halves: small labels on the left, text on the right. */}
          <section className="mt-16 grid gap-3 sm:grid-cols-2 sm:gap-5">
            <h2 className="text-[12px] leading-[16px] font-medium text-muted">
              Overview
            </h2>
            <div className="space-y-4 text-base leading-[1.6]">
              {project.body.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </section>

          {/* Image sequence */}
          {imgs?.noPair ? null : (
            <div className="mt-16 grid gap-3 sm:grid-cols-2 sm:gap-5">
              {[0, 1].map((i) => {
                const screen = imgs?.pairScreens?.[i];
                if (screen) {
                  return (
                    <div
                      key={i}
                      className="reveal relative aspect-[1/1] overflow-hidden rounded-[5px]"
                      style={
                        imgs?.pairAspect
                          ? {
                              aspectRatio: `${imgs.pairAspect[0]} / ${imgs.pairAspect[1]}`,
                            }
                          : undefined
                      }
                    >
                      <ScreenMock
                        {...screen}
                        fit="cover"
                        sizes="(min-width: 640px) 50vw, 100vw"
                        alt=""
                      />
                    </div>
                  );
                }
                if (i === 0 && project.palette) {
                  return (
                    <Palette
                      key={i}
                      colors={project.palette}
                      layout={project.paletteLayout}
                      className="aspect-[1/1]"
                    />
                  );
                }
                return (
                  <Shot
                    key={i}
                    src={imgs?.pair?.[i]}
                    color={imgs?.pairColors?.[i] ?? (i === 0 ? light : dark)}
                    position={imgs?.pairPositions?.[i]}
                    aspect={imgs?.pairAspect}
                    quality={95}
                    alt=""
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="aspect-[1/1]"
                  />
                );
              })}
            </div>
          )}
          {/* Optional full-width banner under the pair. */}
          {imgs?.bannerScreen ? (
            <ScreenMock
              {...imgs.bannerScreen}
              sizes="100vw"
              alt=""
              className="reveal mt-3 overflow-hidden rounded-[5px] sm:mt-5"
            />
          ) : imgs?.banner?.phones ? (
            <PhoneScreens
              screens={imgs.banner.phones}
              screenSize={imgs.banner.phoneSize}
              radius={imgs.banner.phoneRadius}
              background={imgs.banner.color ?? light}
              className="mt-3 sm:mt-5"
            />
          ) : imgs?.banner ? (
            <Shot
              src={imgs.banner.image}
              color={imgs.banner.color ?? dark}
              alt=""
              sizes="100vw"
              aspect={imgs.banner.size}
              className={`${imgs.noPair ? "mt-16" : "mt-3 sm:mt-5"} ${imgs.banner.size ? "" : "aspect-[16/9]"}`}
            />
          ) : null}
          {project.pageShowcase ? (
            <PageShowcase {...project.pageShowcase} className="mt-3 sm:mt-5" />
          ) : imgs?.fullScreen ? (
            <ScreenMock
              {...imgs.fullScreen}
              sizes="100vw"
              alt=""
              className="reveal mt-3 overflow-hidden rounded-[5px] sm:mt-5"
            />
          ) : imgs?.noFull ? null : (
            <Shot
              src={imgs?.full}
              color={light}
              alt=""
              sizes="100vw"
              className="mt-3 aspect-[6/5] sm:mt-5"
            />
          )}
        </>
      )}

      {/* Next project */}
      <section className="mt-24 grid gap-3 border-t border-dashed border-foreground/15 pt-12 sm:grid-cols-2 sm:gap-5">
        <div className="sm:col-start-2">
          <h2 className="text-[12px] leading-[16px] font-medium text-muted">
            Next project
          </h2>
          <Link
            href={`/work/${next.slug}`}
            data-cursor="view"
            className="mt-2 inline-block text-[24px] transition-colors duration-200 hover:text-muted"
          >
            {next.title} →
          </Link>
        </div>
      </section>
    </article>
  );
}
