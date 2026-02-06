import { DM_Sans, Playfair_Display } from "next/font/google";
import { notFound } from "next/navigation";
import { projects } from "../data";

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

type PageProps = {
  params: { slug: string };
};

export default function ProjectDetailPage({ params }: PageProps) {
  const project = projects.find((item) => item.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div
      className={`${dmSans.variable} ${playfair.variable} min-h-screen bg-[#f6f1ea] font-[var(--font-dm)] text-[#1a1a1a]`}
    >
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-8 sm:px-10">
        <div className="text-sm uppercase tracking-[0.4em] text-[#7a5f52]">
          Yasin Studio
        </div>
        <nav className="hidden items-center gap-8 text-sm text-[#3f3a37] md:flex">
          <a className="hover:text-black" href="/">
            Home
          </a>
          <a className="hover:text-black" href="/about">
            About
          </a>
          <a className="hover:text-black" href="/projects">
            Projects
          </a>
          <a className="hover:text-black" href="#contact">
            Contact
          </a>
        </nav>
        <a
          className="rounded-full border border-[#1a1a1a] px-5 py-2 text-sm font-medium transition hover:bg-[#1a1a1a] hover:text-[#f6f1ea]"
          href="/projects"
        >
          Back to projects
        </a>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 pb-24 pt-20 sm:px-10">
        <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
              {project.category}
            </p>
            <h1 className="font-[var(--font-playfair)] text-4xl leading-tight sm:text-5xl">
              {project.name}
            </h1>
            <p className="max-w-xl text-base leading-7 text-[#3f3a37] sm:text-lg">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-[#7a5f52]">
              <div>
                <div className="text-2xl font-semibold text-[#1a1a1a]">
                  6 wks
                </div>
                Delivery window
              </div>
              <div>
                <div className="text-2xl font-semibold text-[#1a1a1a]">
                  3 streams
                </div>
                Strategy, design, build
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-[#1a1a1a]/10 bg-white/70 p-6 shadow-[0_25px_60px_rgba(26,26,26,0.15)] backdrop-blur">
            <div className="h-72 overflow-hidden rounded-2xl border border-[#1a1a1a]/10 bg-[#f0e7dd]">
              <img
                className="h-full w-full object-cover"
                src={project.image}
                alt={`${project.name} demo`}
              />
            </div>
            <p className="mt-4 text-sm text-[#3f3a37]">
              Built to help teams move from first impression to confident
              adoption with clarity and trust.
            </p>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          {[
            { title: "Overview", copy: project.overview },
            { title: "Challenge", copy: project.challenge },
            { title: "Solution", copy: project.solution },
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

        <section className="rounded-3xl bg-[#1a1a1a] px-8 py-10 text-[#f6f1ea]">
          <p className="text-xs uppercase tracking-[0.3em] text-[#f7c9a8]">
            Results
          </p>
          <h2 className="mt-3 font-[var(--font-playfair)] text-3xl">
            Clear outcomes with measurable momentum.
          </h2>
          <p className="mt-4 max-w-3xl text-sm text-[#f6f1ea]/75">
            {project.results}
          </p>
        </section>

        <section
          id="contact"
          className="rounded-3xl bg-[#f7c9a8] px-8 py-10 text-[#1a1a1a]"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
                Start a project
              </p>
              <h2 className="mt-3 font-[var(--font-playfair)] text-3xl">
                Ready to build something memorable?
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
  );
}
