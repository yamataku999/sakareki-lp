import Image from "next/image";
import { hero, ctaText } from "@/lib/content";
import { links } from "@/lib/links";
import CtaButton from "./CtaButton";
import ScrollReveal from "./ScrollReveal";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-canvas pt-14 pb-24 sm:pt-20 sm:pb-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,transparent_46%,rgba(21,157,229,0.08)_47%,rgba(21,157,229,0.08)_48%,transparent_49%)] bg-[length:64px_64px]"
      />
      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8">
        <div className="flex flex-col gap-7">
          <ScrollReveal>
            <span className="inline-flex items-center gap-2 font-display text-sm font-bold text-sky">
              <span className="h-4 w-1 rounded-full bg-sky" aria-hidden="true" />
              {hero.label}
            </span>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <h1 className="text-[2.6rem] font-extrabold leading-[1.15] tracking-tight text-ink sm:text-6xl lg:text-[4rem]">
              <span className="block">{hero.headlineLines[0]}</span>
              <span className="block text-sky">{hero.headlineLines[1]}</span>
              <span className="mt-1 block text-[0.78em]">{hero.headlineLines2[0]}</span>
              <span className="block text-sky">{hero.headlineLines2[1]}</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={160}>
            <p className="max-w-md text-base leading-relaxed text-muted sm:text-lg">
              {hero.sub[0]}
              <br />
              {hero.sub[1]}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={220} className="flex flex-col items-start gap-3">
            <CtaButton link={links.line}>{ctaText.primary}</CtaButton>
            <span className="text-sm font-medium text-muted">{ctaText.note}</span>
          </ScrollReveal>
        </div>

        <div className="relative mx-auto mt-10 w-full max-w-sm pt-10 sm:mt-0 sm:pt-0 lg:max-w-none">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem]">
            <Image
              src="/images/photos/hero-goal.webp"
              alt="ゴールネットとサッカーボール"
              fill
              sizes="(min-width: 1024px) 480px, 90vw"
              className="object-cover opacity-80"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-canvas/10 via-transparent to-canvas/20" />
          </div>

          <div className="motion-safe:animate-float absolute inset-x-0 bottom-[-4%] mx-auto w-[58%] drop-shadow-[0_30px_50px_rgba(32,55,71,0.25)] sm:w-[62%] lg:w-[70%]">
            <Image
              src="/images/app/phone-hero.webp"
              alt="SAKAREKIアプリの分析画面。活動回数や試合数、月別の活動グラフを表示"
              width={410}
              height={870}
              priority
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
