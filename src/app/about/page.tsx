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

export default function AboutPage() {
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
          <a className="hover:text-black" href="#story">
            Story
          </a>
          <a className="hover:text-black" href="#values">
            Values
          </a>
          <a className="hover:text-black" href="#contact">
            Contact
          </a>
        </nav>
        <a
          className="rounded-full border border-[#1a1a1a] px-5 py-2 text-sm font-medium transition hover:bg-[#1a1a1a] hover:text-[#f6f1ea]"
          href="/"
        >
          Back home
        </a>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-24 pt-20 sm:px-10">
        <section className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
              About the studio
            </p>
            <h1 className="font-[var(--font-playfair)] text-4xl leading-tight sm:text-5xl">
              A small, focused team building high-touch digital experiences.
            </h1>
            <p className="max-w-xl text-base leading-7 text-[#3f3a37] sm:text-lg">
              We partner with founders and teams who want a site that feels
              deliberate, elegant, and built to convert. Our studio blends
              strategy, design, and engineering into one clear process.
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-[#7a5f52]">
              <div>
                <div className="text-2xl font-semibold text-[#1a1a1a]">06</div>
                Years building brands
              </div>
              <div>
                <div className="text-2xl font-semibold text-[#1a1a1a]">40+</div>
                Launches shipped
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#1a1a1a]/10 bg-white/70 p-6 shadow-[0_25px_60px_rgba(26,26,26,0.15)] backdrop-blur">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl border border-dashed border-[#1a1a1a]/30 bg-[#f0e7dd]">
              <div className="flex h-full items-center justify-center text-center text-sm text-[#7a5f52]">
                <div className="space-y-2">
                  <div className="text-xs uppercase tracking-[0.3em]">
                    Your image
                  </div>
                  <p className="max-w-[14rem]">
                    Drop your portrait or studio photo in{" "}
                    <span className="font-semibold">/public/about.jpg</span>
                    and update this block.
                  </p>
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm text-[#3f3a37]">
              We like keeping the team lean and the work tactile. You will work
              directly with the people shaping the ideas.
            </p>
          </div>
        </section>

        <section id="story" className="rounded-3xl bg-white/70 p-8">
          <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
            Story
          </p>
          <h2 className="mt-3 font-[var(--font-playfair)] text-3xl">
            A studio built on clarity, craft, and momentum.
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-[#3f3a37]">
            Yasin Studio started as a one-person practice and grew into a
            boutique agency helping founders launch with confidence. We focus
            on the details that make brands feel premium and on the systems that
            help them scale.
          </p>
        </section>

        <section id="values" className="grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Direct collaboration",
              copy: "You work with senior designers and developers from day one.",
            },
            {
              title: "Thoughtful craft",
              copy: "We sweat the details to make every interaction feel intentional.",
            },
            {
              title: "Launch-ready systems",
              copy: "We deliver scalable foundations, not just pretty pages.",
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

        <section
          id="contact"
          className="rounded-3xl bg-[#f7c9a8] px-8 py-10 text-[#1a1a1a]"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
                Say hello
              </p>
              <h2 className="mt-3 font-[var(--font-playfair)] text-3xl">
                Let's build something memorable together.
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
