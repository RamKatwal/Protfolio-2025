import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ["", "/about-me", "/guestbook", "/github"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
  }));
}
