import { MetadataRoute } from "next";
import { programsData } from "@/data/programs";
import { eventsData } from "@/data/events";
import { productsData } from "@/data/products";
import { blogPosts } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://krishnayanam.org";

  const staticRoutes = [
    "",
    "/about",
    "/programs",
    "/events",
    "/panchamahayagam",
    "/vaarshikam",
    "/quest",
    "/store",
    "/cart",
    "/checkout",
    "/donate",
    "/gallery",
    "/blog",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/refund-policy",
    "/shipping-policy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const programRoutes = programsData.map((p) => ({
    url: `${baseUrl}/programs/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const eventRoutes = eventsData.map((e) => ({
    url: `${baseUrl}/events/${e.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const productRoutes = productsData.map((p) => ({
    url: `${baseUrl}/store/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const blogRoutes = blogPosts.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...programRoutes,
    ...eventRoutes,
    ...productRoutes,
    ...blogRoutes,
  ];
}
