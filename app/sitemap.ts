import type { MetadataRoute } from "next";
import { ALL_ROADMAPS } from "@/lib/roadmapsData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://parallelskills.vercel.app";
  const now = new Date();

  const staticRoutes = [
    "",
    "/roadmaps",
    "/comeback",
    "/diagnostic",
    "/portfolio",
    "/certifications",
    "/projects",
    "/courses",
    "/guides",
    "/tutor",
    "/tracker",
    "/community",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.85,
  }));

  const roadmapRoutes = ALL_ROADMAPS.map((rm) => ({
    url: `${baseUrl}/roadmaps/${rm.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: rm.badge === "5–10 Yr Core" ? 0.9 : 0.75,
  }));

  return [...staticRoutes, ...roadmapRoutes];
}
