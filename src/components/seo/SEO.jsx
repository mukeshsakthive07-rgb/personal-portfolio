import { Helmet } from "react-helmet-async";
import { siteConfig } from "../../config/site";

export default function SEO({
  title,
  description,
  path = "/",
  image = siteConfig.image,
  noindex = false
}) {
  const pageTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title;
  const pageDescription = description || siteConfig.description;
  const canonicalUrl = new URL(path, siteConfig.url).href;
  const imageUrl = new URL(image, siteConfig.url).href;

  return (
    <Helmet>
      <html lang={siteConfig.language} />
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="author" content={siteConfig.author} />
      <meta name="theme-color" content={siteConfig.themeColor} />
      <meta name="robots" content={noindex ? "noindex, nofollow" : "index, follow"} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={imageUrl} />
    </Helmet>
  );
}
