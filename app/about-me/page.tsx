import type { Metadata } from "next";
import Image from "next/image";
import { Section } from "@/components/site/Section";
import { AboutVideo } from "./AboutVideo";

export const metadata: Metadata = {
  title: "About",
  description: "About Ram Katwal, a designer based in Nepal, with photos.",
  alternates: { canonical: "/about-me" },
};

const SIZES = "(min-width:1024px) 22ch, 45vw";

const photos = [
  {
    src: "/about/photo-01.jpg",
    alt: "Photo of Ram Katwal" /* TODO(ram): describe photo 1 */,
  },
  {
    video: "/about/video-01.mp4",
    poster:
      "/about/photo-01.jpg" /* TODO: replace with the first frame once the video is re-encoded */,
    alt: "Short video of Ram Katwal" /* TODO(ram): describe the video */,
  },
  {
    src: "/about/photo-03.jpg",
    alt: "Photo of Ram Katwal" /* TODO(ram): describe photo 2 */,
  },
  {
    src: "/about/photo-04.jpg",
    alt: "Photo of Ram Katwal" /* TODO(ram): describe photo 3 */,
  },
  {
    src: "/about/photo-02.jpg",
    alt: "Photo of Ram Katwal" /* TODO(ram): describe photo 4 */,
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <div className="mt-40 px-4">
        <div className="prose mx-auto max-w-prose">
          <h2 className="text-foreground">
            Hey, I&apos;m Ram, a designer based in Nepal.
          </h2>
          <p>
            Designing thoughtful interfaces. Building polished digital products.
            Always exploring the tiny details that bring experiences to life.
          </p>
          {/* TODO(ram): 1–3 more short paragraphs about your background, how you work and what you care about. */}
        </div>
      </div>

      <Section title="Photos" id="photos">
        <div className="columns-2 gap-5 md:columns-3">
          {photos.map((p) => (
            <div
              key={"video" in p ? p.video : p.src}
              className="mb-5 break-inside-avoid"
            >
              {"video" in p ? (
                <AboutVideo src={p.video} poster={p.poster} label={p.alt} />
              ) : (
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={500}
                  height={500}
                  sizes={SIZES}
                  className="h-auto w-full rounded-sm"
                />
              )}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
