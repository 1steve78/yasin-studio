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

const modules = [
  "Pipeline stages and deal ownership",
  "Renewal tracking with health scores",
  "Relationship notes and escalation flags",
];

export default function ClientManagerAdminPage() {
  return (
    <div
      className={`${dmSans.variable} ${playfair.variable} min-h-screen bg-[#f1ece5] font-[var(--font-dm)] text-[#1b1b1b]`}
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-16 top-12 h-72 w-72 rounded-full bg-[#f3b68c]/50 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#a6c7ff]/40 blur-3xl" />

        <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-8 sm:px-10">
          <div className="text-sm uppercase tracking-[0.4em] text-[#7a5f52]">
            Client Manager
          </div>
          <a
            className="rounded-full border border-[#1a1a1a] px-5 py-2 text-sm font-medium transition hover:bg-[#1a1a1a] hover:text-[#f6f1ea]"
            href="/admin/tools"
          >
            Back to tools
          </a>
        </header>

        <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 pb-24 pt-16 sm:px-10">
          <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
                Admin module
              </p>
              <h1 className="font-[var(--font-playfair)] text-4xl leading-tight sm:text-5xl">
                Client Manager is next in line.
              </h1>
              <p className="max-w-xl text-base leading-7 text-[#3f3a37] sm:text-lg">
                This admin tool will consolidate account health, renewal
                readiness, and stakeholder history in one view.
              </p>
            </div>
            <div className="rounded-3xl border border-[#1a1a1a]/10 bg-white/80 p-6 shadow-[0_24px_50px_rgba(26,26,26,0.12)] backdrop-blur">
              <div className="rounded-2xl bg-[#1a1a1a] p-6 text-[#f6f1ea]">
                <div className="text-xs uppercase tracking-[0.3em] text-[#f3b68c]">
                  Coming up
                </div>
                <h2 className="mt-4 font-[var(--font-playfair)] text-2xl">
                  Operational command center for account growth.
                </h2>
                <p className="mt-3 text-sm text-[#f6f1ea]/80">
                  We can wire this after the Client Finder MVP is validated.
                </p>
              </div>
              <div className="mt-6 space-y-4 text-sm text-[#3f3a37]">
                {modules.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-[#1a1a1a]/10 bg-white px-4 py-3"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
