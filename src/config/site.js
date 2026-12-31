export const siteConfig = {
  name: "MUKESH Digital Portfolio",
  title: "Mukesh | ECE Student & Developer",
  description:
    "Explore Mukesh's portfolio featuring electronics, AI, machine learning, computer vision, software development and innovative engineering projects.",
  url: (
    import.meta.env.VITE_SITE_URL || "https://your-domain.vercel.app"
  ).replace(/\/$/, ""),
  author: "Mukesh",
  image: "/og-image.webp",
  keywords: [
    "Mukesh",
    "ECE Student",
    "Portfolio",
    "Machine Learning",
    "Artificial Intelligence",
    "Computer Vision",
    "Electronics",
    "Software Development"
  ],
  language: "en",
  themeColor: "#09090B"
};
