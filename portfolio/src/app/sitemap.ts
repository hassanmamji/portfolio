import type { MetadataRoute } from "next";
import { projects } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return [{ url: site }, ...projects.map((p) => ({ url: `${site}/projects/${p.slug}` }))];
}
