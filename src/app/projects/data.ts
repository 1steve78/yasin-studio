export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  image: string;
  overview: string;
  challenge: string;
  solution: string;
  results: string;
};

export const projects: Project[] = [
  {
    slug: "trustlens-ai",
    name: "Trustlens AI",
    category: "Verification + Insights",
    description:
      "An AI platform that turns user signals into trust scores for modern businesses.",
    image: "/projects/trustlens-ai.svg",
    overview:
      "Trustlens AI helps teams quantify trust signals across onboarding, transactions, and user engagement.",
    challenge:
      "The product handled complex scoring models, but the UX needed to feel simple and credible for non-technical teams.",
    solution:
      "We designed a calm, data-forward UI that explains scores with plain language and visual confidence cues.",
    results:
      "Stakeholders reported faster onboarding and stronger alignment between risk and growth teams.",
  },
  {
    slug: "wanderlust",
    name: "Wanderlust",
    category: "Travel + Community",
    description:
      "A community-first travel hub with curated itineraries and local guides.",
    image: "/projects/wanderlust.svg",
    overview:
      "Wanderlust connects explorers with local creators through curated travel paths.",
    challenge:
      "The team needed to balance editorial storytelling with high-intent booking flows.",
    solution:
      "We built a layered layout that highlights community voices while keeping itinerary actions close at hand.",
    results:
      "The new experience increased itinerary saves and improved return visits.",
  },
  {
    slug: "ai-captcha-generator",
    name: "AI Captcha Generator",
    category: "Security + Automation",
    description:
      "Dynamic captcha tooling that adapts to threats without hurting user experience.",
    image: "/projects/ai-captcha-generator.svg",
    overview:
      "A security toolkit that evolves captcha challenges based on live threat signals.",
    challenge:
      "The product needed to feel trustworthy for enterprise buyers without overwhelming them with technical detail.",
    solution:
      "We translated the tech into simple narratives and built a dashboard that surfaces outcomes first.",
    results:
      "Sales teams used the new site to shorten demo cycles and increase pilot requests.",
  },
  {
    slug: "rozgaar-ai",
    name: "Rozgaar AI",
    category: "Jobs + Talent",
    description:
      "A talent-matching engine that pairs candidates with role-fit intelligence.",
    image: "/projects/rozgaar-ai.svg",
    overview:
      "Rozgaar AI accelerates matching with candidate scoring and role-fit insights.",
    challenge:
      "The platform served recruiters and applicants, so the interface needed to satisfy both audiences.",
    solution:
      "We created dual pathways with tailored messaging while keeping a unified visual system.",
    results:
      "The onboarding flow reduced drop-off and improved qualified applicant submissions.",
  },
  {
    slug: "heritage-lens",
    name: "Heritage Lens",
    category: "Culture + Archives",
    description:
      "A digital archive that preserves cultural stories with immersive storytelling.",
    image: "/projects/heritage-lens.svg",
    overview:
      "Heritage Lens preserves cultural histories through rich narrative and archival visuals.",
    challenge:
      "The content was vast, and the team needed a structure that felt modern but respectful.",
    solution:
      "We designed a gallery system with elegant typography and deliberate pacing.",
    results:
      "Archivists highlighted improved discoverability and deeper time-on-page.",
  },
];
