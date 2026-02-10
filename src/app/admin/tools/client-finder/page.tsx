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

const quickActions = [
  {
    title: "Run ICP search",
    copy: "Trigger lead discovery across configured sources.",
    status: "POST /api/internal/leads/search",
  },
  {
    title: "Enrich queue",
    copy: "Fill missing emails, roles, and firmographics.",
    status: "POST /api/internal/leads/{id}/enrich",
  },
  {
    title: "Create campaign",
    copy: "Build an outreach sequence for approved leads.",
    status: "POST /api/internal/campaigns/create",
  },
];

const pipelineStages = [
  {
    title: "Discovery",
    detail: "Scrape sources and API feeds daily.",
  },
  {
    title: "Enrichment",
    detail: "Verify emails and append company data.",
  },
  {
    title: "Qualification",
    detail: "Score by ICP fit and intent signals.",
  },
  {
    title: "Review",
    detail: "Manual approval before outreach.",
  },
  {
    title: "Outreach",
    detail: "Send sequences and track replies.",
  },
];

const leads = [
  {
    company: "Northwind Health",
    industry: "Healthcare",
    size: "120",
    score: "92",
    status: "Ready for outreach",
  },
  {
    company: "Karma Labs",
    industry: "SaaS",
    size: "45",
    score: "87",
    status: "Needs enrichment",
  },
  {
    company: "Pulse Wellness",
    industry: "Wellness",
    size: "78",
    score: "81",
    status: "Review queue",
  },
];

const automations = [
  "09:00 Daily ICP search and lead scoring",
  "Hourly enrichment for missing contacts",
  "Every 5 minutes: send queued outreach emails",
];

const integrations = [
  {
    title: "Lead Discovery",
    keys: ["APOLLO_API_KEY", "HUNTER_API_KEY"],
  },
  {
    title: "Enrichment",
    keys: ["CLEARBIT_API_KEY", "PEOPLEDATALABS_API_KEY"],
  },
  {
    title: "Email Sending",
    keys: ["SENDGRID_API_KEY"],
  },
  {
    title: "AI Personalization",
    keys: ["ANTHROPIC_API_KEY"],
  },
];

export default function ClientFinderAdminPage() {
  return (
    <div
      className={`${dmSans.variable} ${playfair.variable} min-h-screen bg-[#f1ece5] font-[var(--font-dm)] text-[#1b1b1b]`}
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-16 top-12 h-72 w-72 rounded-full bg-[#f3b68c]/50 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#a6c7ff]/40 blur-3xl" />

        <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-8 sm:px-10">
          <div className="text-sm uppercase tracking-[0.4em] text-[#7a5f52]">
            Client Finder AI
          </div>
          <a
            className="rounded-full border border-[#1a1a1a] px-5 py-2 text-sm font-medium transition hover:bg-[#1a1a1a] hover:text-[#f6f1ea]"
            href="/admin/tools"
          >
            Back to tools
          </a>
        </header>

        <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 pb-24 pt-16 sm:px-10">
          <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
                Internal agent
              </p>
              <h1 className="font-[var(--font-playfair)] text-4xl leading-tight sm:text-5xl">
                Agentic client finder with enrichment and outreach controls.
              </h1>
              <p className="max-w-xl text-base leading-7 text-[#3f3a37] sm:text-lg">
                This tool orchestrates lead discovery, scoring, and sequencing
                while keeping humans in the review loop.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="rounded-full border border-[#1a1a1a]/15 bg-white/70 px-4 py-2 text-xs font-semibold text-[#1a1a1a]">
                  Status: Private admin only
                </span>
                <span className="rounded-full border border-[#1a1a1a]/15 bg-white/70 px-4 py-2 text-xs font-semibold text-[#1a1a1a]">
                  Mode: Manual review required
                </span>
              </div>
            </div>
            <div className="rounded-3xl border border-[#1a1a1a]/10 bg-white/80 p-6 shadow-[0_24px_50px_rgba(26,26,26,0.12)] backdrop-blur">
              <div className="rounded-2xl bg-[#1a1a1a] p-6 text-[#f6f1ea]">
                <div className="text-xs uppercase tracking-[0.3em] text-[#f3b68c]">
                  Quick actions
                </div>
                <h2 className="mt-4 font-[var(--font-playfair)] text-2xl">
                  Run a search or enrichment pass.
                </h2>
                <p className="mt-3 text-sm text-[#f6f1ea]/80">
                  Use these actions to trigger the internal APIs.
                </p>
              </div>
              <div className="mt-6 space-y-4 text-sm text-[#3f3a37]">
                {quickActions.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#1a1a1a]/10 bg-white px-4 py-3"
                  >
                    <div className="font-semibold text-[#1a1a1a]">
                      {item.title}
                    </div>
                    <div className="text-xs text-[#7a5f52]">{item.status}</div>
                    <p className="mt-1 text-xs text-[#3f3a37]">{item.copy}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
                Workflow
              </p>
              <h2 className="mt-3 font-[var(--font-playfair)] text-3xl">
                Automated pipeline with clear checkpoints.
              </h2>
            </div>
            <div className="grid gap-4 lg:grid-cols-5">
              {pipelineStages.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#1a1a1a]/10 bg-white/80 p-4 text-sm"
                >
                  <div className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
                    {item.title}
                  </div>
                  <p className="mt-2 text-sm text-[#3f3a37]">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
            <div className="rounded-3xl border border-[#1a1a1a]/10 bg-white/80 p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
                    Review queue
                  </p>
                  <h3 className="mt-2 font-[var(--font-playfair)] text-2xl">
                    Recent leads to approve.
                  </h3>
                </div>
                <div className="rounded-full border border-[#1a1a1a]/15 px-4 py-2 text-xs font-semibold text-[#1a1a1a]">
                  12 leads pending
                </div>
              </div>
              <div className="mt-6 space-y-4 text-sm text-[#3f3a37]">
                {leads.map((lead) => (
                  <div
                    key={lead.company}
                    className="flex flex-col gap-2 rounded-2xl border border-[#1a1a1a]/10 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <div className="font-semibold text-[#1a1a1a]">
                        {lead.company}
                      </div>
                      <div className="text-xs text-[#7a5f52]">
                        {lead.industry} · {lead.size} employees
                      </div>
                    </div>
                    <div className="text-xs font-semibold text-[#1a1a1a]">
                      ICP Score {lead.score}
                    </div>
                    <div className="text-xs text-[#7a5f52]">{lead.status}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-[#1a1a1a]/10 bg-white/80 p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
                Automations
              </p>
              <h3 className="mt-3 font-[var(--font-playfair)] text-2xl">
                Scheduled jobs
              </h3>
              <div className="mt-4 space-y-3 text-sm text-[#3f3a37]">
                {automations.map((item) => (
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

          <section className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#1a1a1a]/10 bg-white/80 p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
                Data schema
              </p>
              <h3 className="mt-3 font-[var(--font-playfair)] text-2xl">
                Lead + campaign records
              </h3>
              <div className="mt-4 space-y-3 text-xs text-[#3f3a37]">
                <div className="rounded-2xl border border-[#1a1a1a]/10 bg-white px-4 py-3">
                  leads: company_name, website, industry, size, contact_name,
                  email, title, linkedin_url, icp_score, status, source,
                  created_at
                </div>
                <div className="rounded-2xl border border-[#1a1a1a]/10 bg-white px-4 py-3">
                  campaigns: name, status, sequence_steps, created_at
                </div>
                <div className="rounded-2xl border border-[#1a1a1a]/10 bg-white px-4 py-3">
                  activities: lead_id, campaign_id, type, sent_at, opened_at,
                  replied_at, outcome
                </div>
              </div>
            </div>
            <div className="rounded-3xl border border-[#1a1a1a]/10 bg-white/80 p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
                Integrations
              </p>
              <h3 className="mt-3 font-[var(--font-playfair)] text-2xl">
                Required API keys
              </h3>
              <div className="mt-4 space-y-3 text-sm text-[#3f3a37]">
                {integrations.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#1a1a1a]/10 bg-white px-4 py-3"
                  >
                    <div className="font-semibold text-[#1a1a1a]">
                      {item.title}
                    </div>
                    <div className="text-xs text-[#7a5f52]">
                      {item.keys.join(" · ")}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>

      <footer className="border-t border-[#1a1a1a]/10 bg-[#ede5db] py-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-[#7a5f52] sm:flex-row sm:px-10">
          <span>2026 Yasin Studio. Client Finder AI.</span>
          <a className="text-xs font-semibold text-[#1a1a1a]" href="/admin">
            Admin home
          </a>
        </div>
      </footer>
    </div>
  );
}
