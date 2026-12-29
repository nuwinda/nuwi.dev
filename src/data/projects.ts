export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  tags: string[];
  desc: string;
  year: string;
  images: { src: string; alt: string }[];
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
    images: [
      { src: "/projects/nuwipost/flyer-arc-browser.jpg", alt: "NuwiPost flyer: The Arc web browser is shutting down" },
      { src: "/projects/nuwipost/flyer-nvidia.jpg", alt: "NuwiPost flyer: Nvidia creates crisis team to handle CEO absence" },
    ],
  },
];
