import { Container } from "@/components/site/Container";
import Image from "next/image";

export default function AboutPage() {
  return (
    <Container className="flex flex-col items-start gap-2">
      {/* Profile Image */}
      <div className="w-16 h-16 rounded-xl overflow-hidden border border-separator">
        <Image
          src="/images/Ram.png"
          alt="Ram Katwal"
          width={100}
          height={100}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main Heading */}
      <div className="flex flex-col gap-2">
        <h1 className="text-xl font-medium text-foreground leading-relaxed">
          Hey, I&apos;m Ram, a designer based in Nepal.
        </h1>

        <p className="text-sm text-muted-foreground leading-relaxed">
          Designing thoughtful interfaces. Building polished digital products. Always exploring the tiny details that bring experiences to life.
        </p>
      </div>

      {/* Masonry Grid */}
      <div className="columns-2 md:columns-3 gap-4 space-y-4 w-full py-6">
        {/* Item 1 - Image */}
        <div className="relative rounded-2xl overflow-hidden border border-separator break-inside-avoid">
          <Image
            src="/about/photo-01.jpg"
            alt="TODO(ram): describe photo 1"
            width={500}
            height={500}
            className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Item 2 - Video */}
        <div className="relative rounded-2xl overflow-hidden border border-separator break-inside-avoid">
          <video
            src="/about/video-01.mp4"
            className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
            autoPlay
            loop
            muted
            playsInline
          />
        </div>

        {/* Item 3 - Image */}
        <div className="relative rounded-2xl overflow-hidden border border-separator break-inside-avoid">
          <Image
            src="/about/photo-03.jpg"
            alt="TODO(ram): describe photo 2"
            width={500}
            height={500}
            className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Item 4 - Image */}
        <div className="relative rounded-2xl overflow-hidden border border-separator break-inside-avoid">
          <Image
            src="/about/photo-04.jpg"
            alt="TODO(ram): describe photo 3"
            width={500}
            height={500}
            className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Item 5 - New Image 1 */}
        <div className="relative rounded-2xl overflow-hidden border border-separator break-inside-avoid">
          <Image
            src="/about/photo-02.jpg"
            alt="TODO(ram): describe photo 4"
            width={500}
            height={500}
            className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Item 6 - New Image 2 */}
        {/* <div className="relative rounded-2xl overflow-hidden border border-separator break-inside-avoid">
          <Image
            src="/about/photo-05.jpg"
            alt="TODO(ram): describe photo 5"
            width={500}
            height={500}
            className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
          />
        </div> */}
      </div>
    </Container>
  );
}
