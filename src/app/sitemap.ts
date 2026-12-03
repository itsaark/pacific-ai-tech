import type { MetadataRoute } from "next";

import { blogPosts } from "@/lib/blog-posts";
import { caseStudies } from "@/lib/case-studies";
import { siteUrl } from "@/lib/site";

const staticRoutes: Array<{
  path: string;
  lastModified: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
}> = [
  // Update these dates when the page content changes significantly.
  { path: "/", lastModified: "2026-12-03", changeFrequency: "weekly", priority: 1.0 },
  { path: "/services", lastModified: "2026-12-03", changeFrequency: "weekly", priority: 0.9 },
  { path: "/portland-ai-consultant", lastModified: "2026-12-03", changeFrequency: "weekly", priority: 0.9 },
  {
    path: "/oregon-washington-ai-consulting",
    lastModified: "2026-12-03",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  { path: "/idaho-ai-consulting", lastModified: "2026-11-23", changeFrequency: "weekly", priority: 0.85 },
  { path: "/case-studies", lastModified: "2026-12-03", changeFrequency: "weekly", priority: 0.8 },
  { path: "/blog", lastModified: "2026-09-24", changeFrequency: "weekly", priority: 0.8 },
  { path: "/contact", lastModified: "2026-08-12", changeFrequency: "monthly", priority: 0.7 },
  { path: "/about", lastModified: "2026-10-25", changeFrequency: "monthly", priority: 0.7 },
  { path: "/book", lastModified: "2026-10-25", changeFrequency: "monthly", priority: 0.7 },
  { path: "/privacy", lastModified: "2026-08-07", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", lastModified: "2026-08-06", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticRoutes.map(({ path, ...entry }) => ({
      url: `${siteUrl}${path}`,
      ...entry,
    })),
    ...caseStudies.map((study) => ({
      url: `${siteUrl}/case-studies/${study.slug}`,
      lastModified: study.modifiedDate ?? study.publishedDate,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...blogPosts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: post.modifiedDate,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
