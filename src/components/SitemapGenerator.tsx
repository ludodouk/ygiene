import { useEffect } from "react";
import { departments, citiesData } from "@/data/cities-data";

/**
 * Generates a sitemap.xml and writes it to /public at build time.
 * This component doesn't render anything — it's used as a build helper.
 * For production, use the pre-generated public/sitemap.xml instead.
 */
export function generateSitemapXml(): string {
  const baseUrl = "https://hygiene2000.com";
  const today = new Date().toISOString().split("T")[0];

  const staticPages = [
    { url: "/", priority: "1.0", changefreq: "weekly" },
    { url: "/services/deratisation", priority: "0.9", changefreq: "monthly" },
    { url: "/services/desinsectisation", priority: "0.9", changefreq: "monthly" },
    { url: "/pro", priority: "0.8", changefreq: "monthly" },
    { url: "/contact", priority: "0.8", changefreq: "monthly" },
    { url: "/blog", priority: "0.7", changefreq: "weekly" },
    { url: "/zone-intervention", priority: "0.9", changefreq: "monthly" },
  ];

  const deptPages = departments.map((dept) => ({
    url: `/zone-intervention/${dept.slug}`,
    priority: "0.8",
    changefreq: "monthly",
  }));

  const cityPages = Object.values(citiesData).map((city) => ({
    url: `/zone-intervention/${city.departmentSlug}/${city.slug}`,
    priority: "0.7",
    changefreq: "monthly",
  }));

  const allPages = [...staticPages, ...deptPages, ...cityPages];

  const urls = allPages
    .map(
      (p) => `  <url>
    <loc>${baseUrl}${p.url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
}

export default generateSitemapXml;
