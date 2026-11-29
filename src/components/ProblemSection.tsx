import Image from "next/image";
import { problem } from "@/lib/content";
import ScrollReveal from "./ScrollReveal";

export default function ProblemSection() {
  return (
    <section className="relative bg-canvas">
      <div className="relative mx-auto flex w-full max-w-5xl justify-center px-5 pt-16 sm:px-8">
        <ScrollReveal>
          <span className="font-display inline-flex items-center rounded-full border border-ink/10 bg-white px-6 py-3 text-xs font-bold tracking-[0.15em] text-ink shadow-sm sm:text-sm">
            {problem.badge}
          </span>
        </ScrollReveal>
      </div>

      <div className="relative mt-12 bg-midnight-2">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="flex items-center gap-3">
            <span className="h-4 w-1 rounded-full bg-sky" aria-hidden="true" />
            <span className="font-display text-sm font-bold tracking-[0.2em] text-sky">
              {problem.label}
            </span>
          </div>

          <ScrollReveal delay={80}>
            <h2 className="mt-6 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
              <span className="block">{problem.headline[0]}</span>
              <span className="block text-skylight">{problem.headline[1]}</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={160}>
            <div className="mt-8 max-w-xl space-y-1 text-base leading-relaxed text-white/75 sm:text-lg">
              {problem.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={220}>
            <div className="mt-6 max-w-xl space-y-1 text-base leading-relaxed text-white/60 sm:text-lg">
              {problem.body2.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={280} className="mt-10 flex flex-wrap gap-3">
            {problem.tags.map((tag) => (
              <span
                key={tag}
                className="font-display rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white"
              >
                {tag}
              </span>
            ))}
          </ScrollReveal>
        </div>

        <div className="relative h-56 w-full overflow-hidden sm:h-72">
          <Image
            src="/images/photos/team-huddle.webp"
            alt="試合前に円陣を組むサッカーチームの仲間たち"
            fill
            sizes="100vw"
            className="object-cover grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight-2 via-midnight-2/40 to-midnight-2/10" />
          <div className="absolute inset-x-5 bottom-6 sm:inset-x-8">
            <ScrollReveal>
              <p className="max-w-lg text-xl font-bold leading-snug text-white sm:text-2xl">
                {problem.pullQuote}
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
