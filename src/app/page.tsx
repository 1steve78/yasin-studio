import { DM_Sans, Playfair_Display } from "next/font/google";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["500", "600", "700"],
});

export default function Home() {
  return (
    <div
      className={`${dmSans.variable} ${playfair.variable} min-h-screen bg-[#f6f1ea] font-[var(--font-dm)] text-[#1a1a1a]`}
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#f7c9a8]/60 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#b8d5ff]/40 blur-3xl" />

        <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-8 sm:px-10">
          <div className="text-sm uppercase tracking-[0.4em] text-[#7a5f52]">
            Yasin Studio
          </div>
          <nav className="hidden items-center gap-8 text-sm text-[#3f3a37] md:flex">
            <a className="hover:text-black" href="/projects">
              Projects
            </a>
            <a className="hover:text-black" href="/about">
              About
            </a>
            <a className="hover:text-black" href="#services">
              Services
            </a>
            <a className="hover:text-black" href="#work">
              Work
            </a>
            <a className="hover:text-black" href="#process">
              Process
            </a>
            <a className="hover:text-black" href="#contact">
              Contact
            </a>
          </nav>
          <a
            className="rounded-full border border-[#1a1a1a] px-5 py-2 text-sm font-medium transition hover:bg-[#1a1a1a] hover:text-[#f6f1ea]"
            href="#contact"
          >
            Book a call
          </a>
        </header>

        <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-24 pt-20 sm:px-10">
          <section className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-8">
              <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
                Creative + Development
              </p>
              <h1 className="font-[var(--font-playfair)] text-4xl leading-tight sm:text-5xl lg:text-6xl">
                We craft magnetic digital experiences for bold brands.
              </h1>
              <p className="max-w-xl text-base leading-7 text-[#3f3a37] sm:text-lg">
                Yasin Studio is a boutique agency focused on strategy, design,
                and build. We turn your vision into a website that converts and
                feels unmistakably yours.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  className="rounded-full bg-[#1a1a1a] px-6 py-3 text-sm font-semibold text-[#f6f1ea] transition hover:-translate-y-0.5"
                  href="#contact"
                >
                  Start a project
                </a>
                <a
                  className="rounded-full border border-[#1a1a1a]/30 px-6 py-3 text-sm font-semibold text-[#1a1a1a] transition hover:-translate-y-0.5 hover:border-[#1a1a1a]"
                  href="#work"
                >
                  View case studies
                </a>
              </div>
              <div className="flex flex-wrap gap-8 text-sm text-[#7a5f52]">
                <div>
                  <div className="text-2xl font-semibold text-[#1a1a1a]">
                    38+
                  </div>
                  Launches delivered
                </div>
                <div>
                  <div className="text-2xl font-semibold text-[#1a1a1a]">
                    6 yrs
                  </div>
                  Studio experience
                </div>
                <div>
                  <div className="text-2xl font-semibold text-[#1a1a1a]">
                    4.9/5
                  </div>
                  Client satisfaction
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#1a1a1a]/10 bg-white/70 p-6 shadow-[0_25px_60px_rgba(26,26,26,0.15)] backdrop-blur">
              <div className="rounded-2xl bg-[#1a1a1a] p-6 text-[#f6f1ea]">
                <div className="text-xs uppercase tracking-[0.3em] text-[#f7c9a8]">
                  Current focus
                </div>
                <h2 className="mt-4 font-[var(--font-playfair)] text-2xl">
                  Brand systems + Next.js builds
                </h2>
                <p className="mt-3 text-sm text-[#f6f1ea]/80">
                  We pair expressive visual identities with clean, fast,
                  conversion-ready sites.
                </p>
              </div>
              <div className="mt-6 space-y-4 text-sm text-[#3f3a37]">
                <div className="flex items-center justify-between rounded-2xl border border-[#1a1a1a]/10 bg-white px-4 py-3">
                  <span>Strategy + Positioning</span>
                  <span className="text-[#7a5f52]">2 wks</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-[#1a1a1a]/10 bg-white px-4 py-3">
                  <span>Design + Prototyping</span>
                  <span className="text-[#7a5f52]">3 wks</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-[#1a1a1a]/10 bg-white px-4 py-3">
                  <span>Development + Launch</span>
                  <span className="text-[#7a5f52]">3 wks</span>
                </div>
              </div>
            </div>
          </section>

          <section id="services" className="grid gap-8 lg:grid-cols-3">
            {[
              {
                title: "Brand + Visual Identity",
                copy: "Logo systems, tone, and visual language that feel intentional from day one.",
              },
              {
                title: "Web Design + UX",
                copy: "Conversion-first layouts with expressive storytelling and modern motion.",
              },
              {
                title: "Next.js Development",
                copy: "Fast, scalable sites built with performance, SEO, and growth in mind.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-[#1a1a1a]/10 bg-white/70 p-6 shadow-sm"
              >
                <h3 className="font-[var(--font-playfair)] text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#3f3a37]">
                  {item.copy}
                </p>
              </div>
            ))}
          </section>

          <section id="process" className="rounded-3xl bg-[#1a1a1a] px-8 py-10 text-[#f6f1ea]">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#f7c9a8]">
                  Process
                </p>
                <h2 className="mt-3 font-[var(--font-playfair)] text-3xl">
                  A calm, clear path from idea to launch.
                </h2>
              </div>
              <p className="max-w-xl text-sm text-[#f6f1ea]/75">
                We keep the process transparent, fast, and collaborative. You
                always know what is next and why it matters.
              </p>
            </div>
            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Discover",
                  copy: "We align on goals, users, and narrative to set the creative direction.",
                },
                {
                  step: "02",
                  title: "Design",
                  copy: "We craft a cohesive system and prototype key moments before building.",
                },
                {
                  step: "03",
                  title: "Deliver",
                  copy: "We launch a polished site and hand off a kit that scales with you.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6"
                >
                  <div className="text-xs uppercase tracking-[0.3em] text-[#f7c9a8]">
                    {item.step}
                  </div>
                  <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#f6f1ea]/75">{item.copy}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="work" className="space-y-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
                  Selected work
                </p>
                <h2 className="mt-3 font-[var(--font-playfair)] text-3xl">
                  Launches with personality and performance.
                </h2>
              </div>
              <a className="text-sm font-semibold text-[#1a1a1a]" href="#contact">
                See full portfolio
              </a>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {[
                {
                  title: "Northwind Gallery",
                  tag: "Culture + Commerce",
                  color: "bg-[#f7c9a8]",
                },
                {
                  title: "Pulse Wellness",
                  tag: "Health + Community",
                  color: "bg-[#b8d5ff]",
                },
                {
                  title: "Karma Labs",
                  tag: "SaaS + Systems",
                  color: "bg-[#d7f2c7]",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="group rounded-3xl border border-[#1a1a1a]/10 bg-white/70 p-6 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className={`h-32 rounded-2xl ${item.color}`} />
                  <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#7a5f52]">{item.tag}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#1a1a1a]/10 bg-white/70 p-8">
              <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
                Client notes
              </p>
              <h3 className="mt-4 font-[var(--font-playfair)] text-2xl">
                “Yasin Studio translated our story into a site that doubled our
                inquiries in a month.”
              </h3>
              <p className="mt-3 text-sm text-[#3f3a37]">
                Mariam El-Amin, Founder, Northwind Gallery
              </p>
            </div>
            <div className="rounded-3xl border border-[#1a1a1a]/10 bg-white/70 p-8">
              <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
                Partnership
              </p>
              <ul className="mt-4 space-y-3 text-sm text-[#3f3a37]">
                <li>Weekly check-ins and async updates</li>
                <li>Strategic copy guidance included</li>
                <li>Launch support + 30-day care</li>
              </ul>
            </div>
          </section>

          <section
            id="contact"
            className="rounded-3xl bg-[#f7c9a8] px-8 py-10 text-[#1a1a1a]"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
                  Ready to build
                </p>
                <h2 className="mt-3 font-[var(--font-playfair)] text-3xl">
                  Let’s design a site that feels unmistakably yours.
                </h2>
              </div>
              <div className="flex flex-wrap gap-4">
                <a
                  className="rounded-full bg-[#1a1a1a] px-6 py-3 text-sm font-semibold text-[#f6f1ea] transition hover:-translate-y-0.5"
                  href="mailto:hello@yasin.studio"
                >
                  hello@yasin.studio
                </a>
                <a
                  className="rounded-full border border-[#1a1a1a]/40 px-6 py-3 text-sm font-semibold text-[#1a1a1a] transition hover:-translate-y-0.5"
                  href="tel:+10000000000"
                >
                  +1 (000) 000-0000
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>

      <footer className="border-t border-[#1a1a1a]/10 bg-[#f0e7dd] py-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-[#7a5f52] sm:flex-row sm:px-10">
          <span>© 2026 Yasin Studio. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#1a1a1a]">
              Instagram
            </a>
            <a href="#" className="hover:text-[#1a1a1a]">
              Behance
            </a>
            <a href="#" className="hover:text-[#1a1a1a]">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
