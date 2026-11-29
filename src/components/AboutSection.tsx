import Image from "next/image";
import { about } from "@/lib/content";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";

export default function AboutSection() {
  return (
    <section id="about" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          label={about.label}
          heading={about.heading}
          headingId="about-heading"
        />

        <ScrollReveal delay={160} className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-muted sm:text-lg">
          {about.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </ScrollReveal>

        <ScrollReveal delay={220}>
          <p className="mt-8 font-display text-xl font-bold text-sky sm:text-2xl">
            {about.subcopy}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={280} className="relative mt-12 overflow-hidden rounded-3xl">
          <div className="relative aspect-[16/9] w-full sm:aspect-[21/9]">
            <Image
              src="/images/photos/team-huddle.webp"
              alt="グラウンドで笑い合うサッカー仲間たち"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
            <span className="font-display inline-block rounded-2xl bg-white px-5 py-3 text-base font-bold text-ink shadow-lg sm:text-lg">
              {about.caption}
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
