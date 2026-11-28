import Image from "next/image";
import { projects, site } from "@/lib/content";
import { ProjectCard } from "./components/ProjectCard";

export default function Home() {
  return (
    <>
      {/* Portrait in the open space under the header, on the wide column (under the tagline), just above the line.
          26.9% of the wide column = the same size as half the narrow column. */}
      <div className="grid gap-3 pt-24 pb-8 sm:grid-cols-[35fr_65fr] sm:gap-5 sm:pt-40">
        <div className="reveal relative aspect-square w-[45%] overflow-hidden rounded-[5px] sm:col-start-2 sm:w-[26.9%]">
          <Image
            src="/portrait.jpg"
            alt={`Portrait of ${site.name}`}
            fill
            priority
            sizes="(min-width: 640px) 18vw, 45vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* About: label on the narrow column, text on the wide one (same 35/65 columns as the header and project rows). */}
      <section
        id="about"
        aria-label="About"
        className="grid scroll-mt-20 gap-12 border-t border-solid border-foreground/15 pt-20 pb-28 sm:grid-cols-[35fr_65fr] sm:gap-5 sm:pb-40"
      >
        <div className="reveal">
          <h2 className="text-[12px] font-medium">About</h2>
        </div>
        <div className="reveal">
          <p className="max-w-[44rem] text-[22px] leading-[1.3] sm:text-[28px] sm:leading-[1.28]">
            {site.about}
          </p>
        </div>
      </section>

      <section
        id="work"
        aria-labelledby="work-heading"
        className="scroll-mt-20"
      >
        <div className="border-t border-solid border-foreground/15 pt-12 pb-8">
          <h2 id="work-heading" className="text-[12px] font-medium">
            Selected work
          </h2>
        </div>
        <ul className="flex flex-col gap-16 sm:gap-28">
          {projects.map((p, i) => (
            <li key={p.slug} className="reveal">
              <ProjectCard project={p} flip={i % 2 === 1} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
