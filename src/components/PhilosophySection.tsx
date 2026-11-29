import Image from "next/image";
import { philosophy } from "@/lib/content";
import ScrollReveal from "./ScrollReveal";

export default function PhilosophySection() {
  return (
    <section className="bg-midnight-2">
      <div className="mx-auto w-full max-w-4xl px-5 py-20 text-center sm:px-8 sm:py-28">
        <ScrollReveal className="flex items-center justify-center gap-3">
          <span className="h-4 w-1 rounded-full bg-sky" aria-hidden="true" />
          <span className="font-display text-sm font-bold tracking-[0.2em] text-sky">
            {philosophy.label}
          </span>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <h2 className="mx-auto mt-6 max-w-2xl text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl">
            <span className="block">{philosophy.headline[0]}</span>
            <span className="block text-skylight">{philosophy.headline[1]}</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={160} className="mx-auto mt-8 max-w-md space-y-1 text-base leading-relaxed text-white/70 sm:text-lg">
          {philosophy.body.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </ScrollReveal>
      </div>

      <div className="relative">
        <div className="relative h-[22rem] w-full overflow-hidden sm:h-[26rem]">
          <Image
            src="/images/photos/philosophy-ball.webp"
            alt="ゴールネットの中のサッカーボールと芝生"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-midnight-2/30" />
        </div>

        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto w-full max-w-3xl px-5 pb-10 sm:px-8 sm:pb-14">
            <ScrollReveal className="relative">
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 top-2 h-[2px] origin-left bg-sky motion-safe:animate-draw-line-x"
              />
              <div className="relative flex justify-between">
                {philosophy.timeline.map((point) => (
                  <div key={point.label} className="flex flex-col items-center gap-2 text-center">
                    <span className="size-3 rounded-full bg-sky ring-4 ring-midnight-2" aria-hidden="true" />
                    <span className="text-lg font-extrabold text-white sm:text-xl">{point.label}</span>
                    <span className="text-xs text-white/70 sm:text-sm">{point.note}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-4xl px-5 py-14 text-center sm:px-8">
        <ScrollReveal>
          <p className="font-display text-base font-bold text-white/80 sm:text-lg">
            {philosophy.brandMessage}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
