import Image from "next/image";
import { projects, site } from "@/lib/content";
import { ProjectCard } from "./components/ProjectCard";

export default function Home() {
  return (
    <>
      {/* Portrait on the narrow (left) column, greeting on the wide one, just above the line. */}
      <div className="grid gap-3 pt-14 sm:pt-24 pb-8 sm:grid-cols-[35fr_65fr] sm:gap-5 sm:pt-40">
        <div className="reveal relative aspect-[4/5] w-[45%] overflow-hidden rounded-[5px] sm:w-1/2">
          <Image
            src="/portrait.jpg"
            alt={`Portrait of ${site.name}`}
            fill
            priority
            sizes="(min-width: 640px) 18vw, 45vw"
            className="object-cover"
          />
        </div>
        {/* Greeting on the wide column (under "Creator/UI/UX/developer"), level with the portrait's bottom.
            Steps like juliarunolfs.com, about 15% larger: up to 64px on phones (scales with the screen), 80px from 810px wide, 115px from 1200px. */}
        <h1 className="reveal self-end text-[clamp(40px,13vw,64px)] leading-[1.2] font-semibold tracking-[-0.03em] min-[810px]:text-[80px] min-[1200px]:text-[115px]">
          Hi! I&rsquo;m Edda.
        </h1>
      </div>

      {/* About: label on the narrow column, text on the wide one (same 35/65 columns as the header and project rows). */}
      <section
        id="about"
        aria-label="About"
        className="grid scroll-mt-20 gap-6 border-t border-solid border-foreground/15 pt-12 pb-16 sm:grid-cols-[35fr_65fr] sm:gap-5 sm:pt-20 sm:pb-40"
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
        <div className="border-t border-solid border-foreground/15 pt-8 pb-6 sm:pt-12 sm:pb-8">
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
