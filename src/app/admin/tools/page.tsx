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

const tools = [
  {
    title: "Client Finder",
    route: "/admin/tools/client-finder",
    tag: "Agentic lead discovery",
    copy: "Search, enrich, score, and queue leads for review and outreach.",
    color: "bg-[#f7c9a8]",
  },
  {
    title: "Client Manager",
    route: "/admin/tools/client-manager",
    tag: "Pipeline oversight",
    copy: "Track status changes, owners, and renewal signals across accounts.",
    color: "bg-[#b8d5ff]",
  },
  {
    title: "Meeting Assistant",
    route: "/admin/tools/meeting-assistant",
    tag: "Follow-through automation",
    copy: "Turn meetings into action items, drafts, and CRM updates.",
    color: "bg-[#d7f2c7]",
  },
];

export default function AdminToolsPage() {
  return (
    <div
      className={`${dmSans.variable} ${playfair.variable} min-h-screen bg-[#f1ece5] font-[var(--font-dm)] text-[#1b1b1b]`}
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-16 top-10 h-72 w-72 rounded-full bg-[#f3b68c]/50 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#a6c7ff]/40 blur-3xl" />

        <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-8 sm:px-10">
          <div className="text-sm uppercase tracking-[0.4em] text-[#7a5f52]">
            Internal Tools
          </div>
          <a
            className="rounded-full border border-[#1a1a1a] px-5 py-2 text-sm font-medium transition hover:bg-[#1a1a1a] hover:text-[#f6f1ea]"
            href="/"
          >
            Back to site
          </a>
        </header>

        <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 pb-24 pt-16 sm:px-10">
          <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
                Admin workspace
              </p>
              <h1 className="font-[var(--font-playfair)] text-4xl leading-tight sm:text-5xl">
                Agentic tools to run the client pipeline end-to-end.
              </h1>
              <p className="max-w-xl text-base leading-7 text-[#3f3a37] sm:text-lg">
                This is a private operational layer for lead discovery,
                qualification, and follow-through. Keep it internal and
                protected.
              </p>
            </div>
            <div className="rounded-3xl border border-[#1a1a1a]/10 bg-white/80 p-6 shadow-[0_24px_50px_rgba(26,26,26,0.12)] backdrop-blur">
              <div className="rounded-2xl bg-[#1a1a1a] p-6 text-[#f6f1ea]">
                <div className="text-xs uppercase tracking-[0.3em] text-[#f3b68c]">
                  Security note
                </div>
                <h2 className="mt-4 font-[var(--font-playfair)] text-2xl">
                  Admin-only access, always.
                </h2>
                <p className="mt-3 text-sm text-[#f6f1ea]/80">
                  Restrict by role, IP, or VPN before enabling any automation.
                </p>
              </div>
              <div className="mt-6 space-y-4 text-sm text-[#3f3a37]">
                <div className="rounded-2xl border border-[#1a1a1a]/10 bg-white px-4 py-3">
                  Private routes under /admin
                </div>
                <div className="rounded-2xl border border-[#1a1a1a]/10 bg-white px-4 py-3">
                  API keys stored in env or vault
                </div>
                <div className="rounded-2xl border border-[#1a1a1a]/10 bg-white px-4 py-3">
                  Rate limits on enrichment + outreach
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
                Tools
              </p>
              <h2 className="mt-3 font-[var(--font-playfair)] text-3xl">
                Choose a module to manage.
              </h2>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {tools.map((item) => (
                <a
                  key={item.title}
                  href={item.route}
                  className="group rounded-3xl border border-[#1a1a1a]/10 bg-white/80 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className={`h-28 rounded-2xl ${item.color}`} />
                  <div className="mt-4 text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
                    {item.tag}
                  </div>
                  <h3 className="mt-3 font-[var(--font-playfair)] text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#3f3a37]">
                    {item.copy}
                  </p>
                  <div className="mt-4 text-sm font-semibold text-[#1a1a1a]">
                    Open tool →
                  </div>
                </a>
              ))}
            </div>
          </section>
        </main>
      </div>

      <footer className="border-t border-[#1a1a1a]/10 bg-[#ede5db] py-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-[#7a5f52] sm:flex-row sm:px-10">
          <span>2026 Yasin Studio. Internal tools suite.</span>
          <a className="text-xs font-semibold text-[#1a1a1a]" href="/admin">
            Admin home
          </a>
        </div>
      </footer>
    </div>
  );
}
