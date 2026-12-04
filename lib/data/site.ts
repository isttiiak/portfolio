export const site = {
  name: "Istiak Islam",
  handle: "isttiiak",
  roles: ["Software Engineer", "Data Engineer", "Full-Stack Developer", "ML Practitioner"],
  tagline:
    "I build full-stack products and end-to-end data pipelines, from React apps with AI features to ML models served over FastAPI.",
  description:
    "Portfolio of Istiak Islam, software engineer and data engineer from Dhaka, Bangladesh. Full-stack products, machine learning pipelines, and data-driven systems.",
  url: "https://istiak.is-a.dev",
  altUrl: "https://isttiiak.vercel.app",
  location: "Dhaka, Bangladesh",
  email: "isttiiak@gmail.com",
  github: "https://github.com/isttiiak",
  linkedin: "https://www.linkedin.com/in/isttiiak",
  telegram: "https://t.me/iscoffey",
  telegramHandle: "@iscoffey",
  // CV menu in the navbar: each PDF opens in a new tab (built from cv/; see docs/EDITING.md)
  cv: [
    {
      id: "professional",
      label: "Professional",
      detail: "Industry CV · ATS-friendly",
      href: "/istiak-islam-cv-professional.pdf",
    },
    {
      id: "academic",
      label: "Academic",
      detail: "For study & research",
      href: "/istiak-islam-cv-academic.pdf",
    },
    {
      id: "europass",
      label: "Europass",
      detail: "Official EU CV format",
      href: "/istiak-islam-cv-europass.pdf",
    },
  ],
  // Fallback only: the live count is fetched from GitHub daily (lib/github.ts)
  publicRepos: 83,
} as const;
