import fs from "node:fs";

const baseUrl = (
  process.env.VITE_SITE_URL || "https://your-domain.vercel.app"
).replace(/\/$/, "");

const routes = [
  "/",
  "/about",
  "/education",
  "/skills",
  "/projects",
  "/experience",
  "/certifications",
  "/achievements",
  "/resume",
  "/contact"
];

const urls = routes
  .map(
    (route) => `  <url>\n    <loc>${baseUrl}${route}</loc>\n  </url>`
  )
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

fs.mkdirSync("public", { recursive: true });
fs.writeFileSync("public/sitemap.xml", sitemap);
fs.writeFileSync(
  "public/robots.txt",
  `User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`
);

console.log("Sitemap and robots.txt generated.");
