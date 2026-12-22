import type { MetadataRoute } from "next";
import { projects } from "./lib/projects";
import { site } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = site.nav.map((item) => ({
    url: `${site.url}${item.href === "/" ? "" : item.href}`,
    priority: item.href === "/" ? 1 : 0.8,
  }));
  const caseStudies = projects.map((project) => ({
    url: `${site.url}/work/${project.id}`,
    priority: 0.6,
  }));
  return [...pages, ...caseStudies];
}
