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

const capabilities = [
  {
    title: "Smart summaries",
    copy: "Turn live notes into polished summaries that capture outcomes and intent.",
  },
  {
    title: "Action tracking",
    copy: "Auto-create follow-ups, owners, and due dates for every commitment.",
  },
  {
    title: "CRM sync",
    copy: "Push meeting notes, decisions, and next steps to your CRM instantly.",
  },
];

const integrations = [
  "Calendar capture and attendee context",
  "Transcript ingestion with speaker labels",
  "Follow-up drafts for email and LinkedIn",
];

export default function MeetingAssistantPage() {
  return (
    <div
      className={`${dmSans.variable} ${playfair.variable} min-h-screen bg-[#f3efe9] font-[var(--font-dm)] text-[#1b1b1b]`}
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-16 top-12 h-72 w-72 rounded-full bg-[#f3b68c]/50 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#a6c7ff]/40 blur-3xl" />

        <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-8 sm:px-10">
          <div className="text-sm uppercase tracking-[0.4em] text-[#7a5f52]">
            Meeting Assistant
          </div>
          <a
            className="rounded-full border border-[#1a1a1a] px-5 py-2 text-sm font-medium transition hover:bg-[#1a1a1a] hover:text-[#f6f1ea]"
            href="/tools"
          >
            Back to tools
          </a>
        </header>

        <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 pb-24 pt-16 sm:px-10">
          <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
                Meeting intelligence
              </p>
              <h1 className="font-[var(--font-playfair)] text-4xl leading-tight sm:text-5xl">
                Turn every meeting into momentum, not admin work.
              </h1>
              <p className="max-w-xl text-base leading-7 text-[#3f3a37] sm:text-lg">
                Meeting Assistant captures insights and tasks so the team can
                act fast and stay aligned after every call.
              </p>
            </div>
            <div className="rounded-3xl border border-[#1a1a1a]/10 bg-white/80 p-6 shadow-[0_24px_50px_rgba(26,26,26,0.12)] backdrop-blur">
              <div className="rounded-2xl bg-[#1a1a1a] p-6 text-[#f6f1ea]">
                <div className="text-xs uppercase tracking-[0.3em] text-[#f3b68c]">
                  Automation
                </div>
                <h2 className="mt-4 font-[var(--font-playfair)] text-2xl">
                  Close the loop on outcomes instantly.
                </h2>
                <p className="mt-3 text-sm text-[#f6f1ea]/80">
                  Minutes, decisions, and tasks flow directly into your
                  pipeline.
                </p>
              </div>
              <div className="mt-6 space-y-4 text-sm text-[#3f3a37]">
                {integrations.map((item) => (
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

          <section className="space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
                Capabilities
              </p>
              <h2 className="mt-3 font-[var(--font-playfair)] text-3xl">
                The meeting follow-through stack.
              </h2>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {capabilities.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-[#1a1a1a]/10 bg-white/80 p-6 shadow-sm"
                >
                  <h3 className="font-[var(--font-playfair)] text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#3f3a37]">
                    {item.copy}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>

      <footer className="border-t border-[#1a1a1a]/10 bg-[#ede5db] py-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-[#7a5f52] sm:flex-row sm:px-10">
          <span>2026 Yasin Studio. Meeting intelligence.</span>
          <a className="text-xs font-semibold text-[#1a1a1a]" href="/contact">
            Request access
          </a>
        </div>
      </footer>
    </div>
  );
}
