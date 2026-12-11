import type { Metadata } from "next";
import { Figtree, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { contact, site } from "@/lib/content";
import { Cursor } from "./components/Cursor";
import "./globals.css";

// Fallback for TWK Lausanne where it is not installed (no web font files added yet).
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

// Trying Geist Mono (open source, OFL) as the site font.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: { default: site.name, template: `%s — ${site.name}` },
  description: `${site.name} — ${site.disciplines}`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Cursor />
        {/* Same columns and gap as the first project row, so the tagline sits on the wide card's left edge. */}
        <header className="sticky top-0 z-40 grid grid-cols-[35fr_65fr] items-baseline gap-3 bg-background/80 px-4 py-4 text-[12px] leading-[16px] font-light backdrop-blur-sm sm:gap-5 sm:px-6">
          <Link href="/" className="whitespace-nowrap">
            {site.name}
          </Link>
          <div className="flex items-baseline justify-end gap-6 sm:justify-between">
            <span className="hidden sm:block">{site.disciplines}</span>
            {/* Plain text social links: 24px apart, fade to grey on hover. */}
            <nav className="flex gap-6">
              {["LinkedIn", "Instagram"]
                .map((label) => contact.links.find((c) => c.label === label))
                .filter((c) => c !== undefined)
                .map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    className="transition-colors duration-200 ease-linear hover:text-muted"
                    {...(c.href !== "#" && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                  >
                    {c.label}
                  </a>
                ))}
            </nav>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6">{children}</main>

        <footer
          id="contact"
          className="mt-32 grid gap-6 px-4 pt-12 pb-6 text-[12px] leading-[16px] sm:px-6 lg:grid-cols-4 lg:items-end"
        >
          <div>
            <a
              href={`mailto:${contact.email}`}
              className="text-2xl hover:text-muted"
            >
              {contact.email}
            </a>
            <p className="mt-1 flex items-center gap-2 text-muted">
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              {site.availability}
            </p>
          </div>
          <p className="uppercase tracking-wide text-muted lg:col-span-2">
            {site.location}
          </p>
          <div className="flex items-end justify-between gap-6">
            <ul className="flex gap-5 uppercase tracking-wide">
              {contact.links.map((c) => (
                <li key={c.label}>
                  <a href={c.href} className="hover:text-muted">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
            <span className="text-muted">©{site.year}</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
