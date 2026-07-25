import { MetadataRoute } from "next";
import { BLOG_POSTS, SERVICES } from "@/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://viganautomotive.com";

  const staticPages = [
    "",
    "/services",
    "/about",
    "/gallery",
    "/booking",
    "/contact",
    "/testimonials",
    "/blog",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const blogPages = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...blogPages];
}
