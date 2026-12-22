import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/fix", "/film"].map((path) => ({ url: `https://berthmaritime.com${path}` }));
}
