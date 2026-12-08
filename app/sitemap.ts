import type { MetadataRoute } from "next";

const routes = ["/"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://127.0.0.1:3000";
  return routes.map((path) => ({
    url: new URL(path, base).toString(),
    lastModified: new Date(),
  }));
}
