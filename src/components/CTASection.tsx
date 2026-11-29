import { finalCta, ctaText } from "@/lib/content";
import { links } from "@/lib/links";
import CtaButton from "./CtaButton";
import ScrollReveal from "./ScrollReveal";

export default function CTASection() {
  return (
    <section className="bg-gradient-to-b from-panel to-skylight/30 py-20 sm:py-24">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-7 px-5 text-center sm:px-8">
        <ScrollReveal>
          <h2 className="text-2xl font-extrabold leading-snug text-ink sm:text-3xl md:text-4xl">
            {finalCta.heading}
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <CtaButton link={links.line}>{ctaText.final}</CtaButton>
        </ScrollReveal>
        <ScrollReveal delay={160}>
          <span className="text-sm font-medium text-muted">{ctaText.noteFinal}</span>
        </ScrollReveal>
      </div>
    </section>
  );
}
