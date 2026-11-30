import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/content";
import { Palette } from "./Palette";
import { ScreenMock } from "./ScreenMock";
import { PHONE_SCREEN, StatusBar, VeiturPhone } from "./veitur/phone";
import { ScaleToWidth } from "./veitur/ScaleToWidth";
import { VeiturCardDetail, VeiturCardMain } from "./veitur/VeiturCaseStudy";

function Tile({
  src,
  color,
  alt,
  sizes,
  className = "",
}: {
  src?: string;
  color: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[5px] ${className}`}
      style={{ backgroundColor: color }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : null}
    </div>
  );
}

/**
 * One project as a full-width row: narrow detail (image, or the project palette) + wide main image,
 * then a caption line.
 */
export function ProjectCard({
  project,
  flip = false,
}: {
  project: Project;
  flip?: boolean;
}) {
  const [detailTone, mainTone] = project.tone;
  return (
    // A box with a full-size link laid over it (an iframe can't sit inside a link).
    <div className="group relative">
      <div
        className={`grid gap-3 sm:gap-5 ${
          flip ? "grid-cols-[65fr_35fr]" : "grid-cols-[35fr_65fr]"
        }`}
      >
        {project.caseStudy === "veitur" ? (
          <VeiturCardDetail
            className={`aspect-[4/5] ${flip ? "order-2" : ""}`}
          />
        ) : project.cardPhone && !project.images?.detail ? (
          // A phone mock (body, status bar, Dynamic Island) with a page screenshot, centred on a colour.
          <div
            className={`flex aspect-[4/5] items-center justify-center overflow-hidden rounded-[5px] ${flip ? "order-2" : ""}`}
            style={{ backgroundColor: project.cardPhone.background }}
          >
            <div className="h-[80%]">
              <VeiturPhone label={project.cardPhone.label}>
                <ScaleToWidth designWidth={PHONE_SCREEN.width}>
                  <div
                    className="relative overflow-hidden bg-white"
                    style={{ height: PHONE_SCREEN.height }}
                  >
                    <div
                      className="absolute inset-x-0 bottom-0"
                      style={{ top: PHONE_SCREEN.status }}
                    >
                      <Image
                        src={project.cardPhone.image}
                        alt=""
                        fill
                        sizes="20vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <StatusBar />
                  </div>
                </ScaleToWidth>
              </VeiturPhone>
            </div>
          </div>
        ) : project.palette && !project.images?.detail ? (
          <Palette
            colors={project.palette}
            className={`aspect-[4/5] ${flip ? "order-2" : ""}`}
          />
        ) : (
          <Tile
            src={project.images?.detail}
            color={detailTone}
            alt=""
            sizes="35vw"
            className={`aspect-[4/5] ${flip ? "order-2" : ""}`}
          />
        )}
        {project.caseStudy === "veitur" ? (
          <VeiturCardMain />
        ) : project.heroScreen && !project.images?.main ? (
          // Same live device mock as the case-study hero, cropped to fill the slot.
          <div
            className="relative h-full overflow-hidden rounded-[5px]"
            style={{ backgroundColor: mainTone }}
          >
            <ScreenMock
              {...project.heroScreen}
              fit="cover"
              sizes="65vw"
              alt={project.title}
            />
          </div>
        ) : (
          <Tile
            src={project.images?.main}
            color={mainTone}
            alt={project.title}
            sizes="65vw"
            className="h-full"
          />
        )}
      </div>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <p className="text-[15px] leading-snug">
          <span className="font-semibold">{project.title}</span>{" "}
          <span className="text-muted">{project.summary}</span>
        </p>
        <ul className="flex shrink-0 flex-wrap gap-1">
          {project.tags.map((t) => (
            <li
              key={t}
              className="rounded-[2px] bg-foreground/[0.07] px-2.5 pt-0.5 pb-[3px] text-[12px]"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
      <Link
        href={`/work/${project.slug}`}
        data-cursor="view"
        aria-label={project.title}
        className="absolute inset-0 z-10"
      />
    </div>
  );
}
