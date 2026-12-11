import Image from "next/image";
import { projects, site } from "@/lib/content";
import { ProjectCard } from "./components/ProjectCard";

export default function Home() {
  return (
    <>
      {/* No visible greeting; the page heading is kept for screen readers. */}
      <h1 className="sr-only">{site.name}</h1>

      {/* Intro: grey label on the narrow column; on the wide one, the text (12px) on the left and the portrait on the right. */}
      <section
        id="about"
        aria-label="Intro"
        className="grid scroll-mt-20 gap-6 pt-14 pb-16 sm:grid-cols-[35fr_65fr] sm:gap-5 sm:pt-[255px] sm:pb-32"
      >
        <div className="reveal">
          <h2 className="text-[12px] leading-[16px] text-muted">Intro</h2>
        </div>
        <div className="reveal grid gap-8 sm:grid-cols-2 sm:gap-5">
          <p className="max-w-[34rem] text-[12px] leading-[16px]">
            {site.about}
          </p>
          <div className="relative aspect-[4/5] w-[60%] overflow-hidden rounded-[5px] sm:w-full sm:max-w-[300px] sm:justify-self-end">
            <Image
              src="/portrait.jpg"
              alt={`Portrait of ${site.name}`}
              fill
              priority
              sizes="(min-width: 640px) 30vw, 60vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Services: grey label on the narrow column; two lists on the wide one, lined up with the Intro text and portrait columns. */}
      <section
        aria-label="Services"
        className="grid gap-6 pb-16 sm:grid-cols-[35fr_65fr] sm:gap-5 sm:pb-40"
      >
        <div className="reveal">
          <h2 className="text-[12px] leading-[16px] text-muted">Services</h2>
        </div>
        <div className="reveal grid sm:grid-cols-2 sm:gap-x-5">
          {[
            site.services.slice(0, Math.ceil(site.services.length / 2)),
            site.services.slice(Math.ceil(site.services.length / 2)),
          ].map((col) => (
            <ul key={col[0]}>
              {col.map((s) => (
                <li
                  key={s}
                  className="border-t border-solid border-foreground/15 py-3 text-[12px] leading-[16px]"
                >
                  {s}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      <section
        id="work"
        aria-labelledby="work-heading"
        className="scroll-mt-20"
      >
        <div className="border-t border-solid border-foreground/15 pt-8 pb-6 sm:pt-12 sm:pb-8">
          <h2
            id="work-heading"
            className="text-[12px] leading-[16px] text-muted"
          >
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
