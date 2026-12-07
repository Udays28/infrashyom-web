import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { products } from "@/content/products";
import { projects } from "@/content/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${site.url}${path}/`,
    priority,
    changeFrequency,
  });
  return [
    u("", 1, "weekly"),
    u("/services", 0.9),
    ...services.map((s) => u(`/services/${s.slug}`, 0.8)),
    u("/products", 0.9),
    ...products.map((p) => u(`/products/${p.slug}`, 0.8)),
    u("/work", 0.9, "weekly"),
    ...projects.map((p) => u(`/work/${p.slug}`, 0.7)),
    u("/industries", 0.7),
    u("/process", 0.6),
    u("/about", 0.7),
    u("/contact", 0.8),
    u("/privacy", 0.2, "yearly"),
    u("/terms", 0.2, "yearly"),
  ];
}
