import type { MetadataRoute } from "next";
import { projectCaseStudies, siteConfig } from "@/data/portfolio";
import { archiveDetailEntries } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const now = new Date();

  const projectRoutes: MetadataRoute.Sitemap = projectCaseStudies.map(
    (project) => ({
      url: `${baseUrl}/projects/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    })
  );

  const archiveRoutes: MetadataRoute.Sitemap = archiveDetailEntries.map(
    (entry) => ({
      url: `${baseUrl}/archive/${entry.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: entry.kind === "manuscript" ? 0.65 : 0.7,
    })
  );

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/resume`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...projectRoutes,
    ...archiveRoutes,
  ];
}
