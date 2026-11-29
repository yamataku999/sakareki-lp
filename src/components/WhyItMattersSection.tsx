import Image from "next/image";
import { whyItMatters } from "@/lib/content";
import ScrollReveal from "./ScrollReveal";

export default function WhyItMattersSection() {
  return (
    <section className="bg-midnight-2 py-20 sm:py-28">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <ScrollReveal className="flex items-center gap-3">
            <span className="h-4 w-1 rounded-full bg-sky" aria-hidden="true" />
            <span className="font-display text-sm font-bold tracking-[0.2em] text-sky">
              {whyItMatters.label}
            </span>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <h2 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
              <span className="block">{whyItMatters.heading[0]}</span>
              <span className="block text-skylight">{whyItMatters.heading[1]}</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={160} className="mt-8 space-y-2 text-base leading-relaxed text-white/70 sm:text-lg">
            {whyItMatters.body.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </ScrollReveal>

          <ScrollReveal delay={220}>
            <p className="mt-8 text-xl font-extrabold text-white sm:text-2xl">
              {whyItMatters.emphasis}
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={120} className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem]">
          <Image
            src="/images/photos/ball-net.webp"
            alt="ゴールネットの中のサッカーボール"
            fill
            sizes="(min-width: 1024px) 420px, 90vw"
            className="object-cover"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
