import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-url";
import { getCaseStudySlugs } from "@/lib/case-studies";
import { getPitch, getPitchSlugs } from "@/lib/pitches";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    "",
    "/about-me",
    "/guestbook",
    "/github",
    "/case-studies",
    ...getCaseStudySlugs().map((s) => `/case-studies/${s}`),
    ...getPitchSlugs()
      .filter((s) => !getPitch(s)?.meta.draft)
      .map((s) => `/pitches/${s}`),
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
  }));
}
