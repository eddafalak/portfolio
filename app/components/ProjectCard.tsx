import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/content";
import { Palette } from "./Palette";
import { ScreenMock } from "./ScreenMock";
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
          quality={95}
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
  // Phones: the two images become a swipeable carousel (main image first, the next one peeking in).
  // From sm up: the side-by-side row. The detail slot moves right on flipped rows.
  const detailPos = flip ? "order-2" : "order-2 sm:order-none";
  // Each slide keeps the shape it has on desktop (main ≈ 3:2, detail 4:5) so the mocks frame the same,
  // just smaller. Both are the same height: detail width = 85% × 2/3 × 4/5.
  const slide = "shrink-0 snap-start sm:w-auto";
  const mainSlide = `${slide} w-[85%] aspect-[3/2] sm:aspect-auto`;
  const detailSlide = `${slide} w-[45.33%] aspect-[4/5]`;
  const slideLink = (
    <Link
      href={`/work/${project.slug}`}
      tabIndex={-1}
      aria-hidden
      className="absolute inset-0 z-10 sm:hidden"
    />
  );
  return (
    // A box with a full-size link laid over it (an iframe can't sit inside a link).
    <div className="group relative">
      <div
        className={`relative z-20 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 sm:z-auto sm:mx-0 sm:grid sm:gap-5 sm:overflow-visible sm:px-0 ${
          flip ? "sm:grid-cols-[65fr_35fr]" : "sm:grid-cols-[35fr_65fr]"
        }`}
      >
        {project.caseStudy === "veitur" ? (
          <div className={`relative ${detailSlide} ${detailPos}`}>
            <VeiturCardDetail className="h-full" />
            {slideLink}
          </div>
        ) : project.cardDetailScreen && !project.images?.detail ? (
          // A device mock with a design on its screen, cropped to fill the narrow slot.
          <div
            className={`relative overflow-hidden rounded-[5px] ${detailSlide} ${detailPos}`}
            style={{ backgroundColor: detailTone }}
          >
            <ScreenMock
              {...project.cardDetailScreen}
              fit="cover"
              sizes="(min-width: 640px) 35vw, 45vw"
              alt=""
            />
            {slideLink}
          </div>
        ) : project.palette && !project.images?.detail ? (
          <div className={`relative ${detailSlide} ${detailPos}`}>
            <Palette colors={project.palette} className="h-full" />
            {slideLink}
          </div>
        ) : (
          <div className={`relative ${detailSlide} ${detailPos}`}>
            <Tile
              src={project.images?.detail}
              color={detailTone}
              alt=""
              sizes="(min-width: 640px) 35vw, 45vw"
              className="h-full"
            />
            {slideLink}
          </div>
        )}
        {project.caseStudy === "veitur" ? (
          <div className={`relative ${mainSlide}`}>
            <VeiturCardMain />
            {slideLink}
          </div>
        ) : project.heroScreen && !project.images?.main ? (
          // Same live device mock as the case-study hero, cropped to fill the slot.
          <div
            className={`relative overflow-hidden rounded-[5px] sm:h-full ${mainSlide}`}
            style={{ backgroundColor: mainTone }}
          >
            <ScreenMock
              {...project.heroScreen}
              fit="cover"
              sizes="(min-width: 640px) 65vw, 85vw"
              alt={project.title}
            />
            {slideLink}
          </div>
        ) : (
          <div className={`relative ${mainSlide}`}>
            <Tile
              src={project.images?.main}
              color={mainTone}
              alt={project.title}
              sizes="(min-width: 640px) 65vw, 85vw"
              className="h-full"
            />
            {slideLink}
          </div>
        )}
      </div>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <p className="text-[15px] leading-snug">
          <span className="font-semibold">{project.title}</span>
        </p>
        <ul className="flex shrink-0 flex-wrap gap-1">
          {project.tags.map((t) => (
            <li
              key={t}
              className="rounded-[2px] bg-foreground/[0.07] px-2.5 pt-0.5 pb-[3px] text-[12px] leading-[16px]"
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
