export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  tags: string[];
  desc: string;
  year: string;
  /** Live website. When set, the card opens it instead of a case-study page. */
  url?: string;
  /** Unfinished work, such as "Research". When set, the card shows a badge and does not link anywhere. */
  status?: string;
  /** "flyers": two portrait images (flyers or phone screens) side by side. "devices": desktop screenshot, then phone screenshot. */
  layout: "flyers" | "devices";
  images: { src: string; alt: string; width: number; height: number }[];
};

/** Every project on the site. Home and Projects both read this list. */
export const projects: Project[] = [
  {
    slug: "nuwipost",
    title: "NuwiPost",
    tagline: "A tech news channel that asks me before it posts",
    category: "Automation",
    tags: ["n8n", "Google Gemini", "Discord bot", "JavaScript", "Docker"],
    desc: "Turns daily tech news into ready-to-publish posts. It collects headlines, writes each post with AI, designs a flyer, and publishes to four social networks, but only after I approve it in Discord.",
    year: "2026",
    layout: "flyers",
    images: [
      { src: "/projects/nuwipost/flyer-arc-browser.jpg", alt: "NuwiPost flyer: The Arc web browser is shutting down", width: 720, height: 900 },
      { src: "/projects/nuwipost/flyer-nvidia.jpg", alt: "NuwiPost flyer: Nvidia creates crisis team to handle CEO absence", width: 720, height: 900 },
    ],
  },
  {
    slug: "sakshmina-dinushan",
    title: "Sakshmina Dinushan Photography",
    tagline: "A wedding photographer's website, live since June 2026",
    category: "Web Build",
    tags: ["React", "TypeScript", "Framer Motion", "EmailJS", "Vercel"],
    desc: "A dark, elegant site for a wedding photographer in Kurunegala, Sri Lanka. Couples can browse 16 photo albums by event, compare packages, and send an enquiry by form or WhatsApp.",
    year: "2026",
    url: "https://www.sakshminadinushanphotography.com/",
    layout: "devices",
    images: [
      { src: "/projects/sakshmina-dinushan/home-desktop.jpg", alt: "Home page on a computer: a wedding couple beside a vintage car, with the words Stories told in light", width: 1166, height: 734 },
      { src: "/projects/sakshmina-dinushan/work-mobile.jpg", alt: "Recent Work page on a phone, with album filters and a traditional wedding photo", width: 692, height: 1498 },
    ],
  },
  {
    slug: "horizon",
    title: "Horizon",
    tagline: "A calm habit tracker, with streaks that pause when life does",
    category: "Mobile App",
    tags: ["UX Research", "User Flows", "React Native", "Expo", "TypeScript"],
    desc: "One missed day in a habit app can feel like failing. I'm researching why, and trying out kinder ideas in an early prototype: streaks you can pause, tiny steps that count in full, and a garden that never shrinks.",
    year: "2026",
    status: "Research",
    layout: "flyers",
    images: [
      { src: "/projects/horizon/today.jpg", alt: "Horizon prototype, Today screen: a sunrise over green hills, a 27-day streak with a pause button, and an energy check-in", width: 720, height: 1558 },
      { src: "/projects/horizon/garden.jpg", alt: "Horizon prototype, Progress screen: each habit shown as a growing plant in a garden", width: 720, height: 1558 },
    ],
  },
];
