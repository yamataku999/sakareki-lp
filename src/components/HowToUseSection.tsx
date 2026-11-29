import { MessageCircle, Smartphone, NotebookPen, ChevronRight, type LucideIcon } from "lucide-react";
import { howToUse } from "@/lib/content";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";

const icons: Record<string, LucideIcon> = {
  MessageCircle,
  Smartphone,
  NotebookPen,
};

export default function HowToUseSection() {
  return (
    <section id="how-to-use" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading label={howToUse.label} heading={howToUse.heading} sub={howToUse.sub} />

        <div className="mt-16 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
          {howToUse.steps.map((step, i) => {
            const Icon = icons[step.icon];
            return (
              <div key={step.code} className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
                <ScrollReveal delay={i * 100} className="flex flex-col items-center gap-4 text-center">
                  <div className="flex size-36 flex-col items-center justify-center gap-2 rounded-full border-2 border-skylight/60 bg-panel transition-transform duration-300 hover:scale-105 sm:size-40">
                    <Icon className="size-7 text-sky" aria-hidden="true" />
                    <span className="font-display text-xl font-extrabold text-sky sm:text-2xl">
                      {step.code}
                    </span>
                    <span className="font-display text-xs font-bold text-muted">{step.number}</span>
                  </div>
                  <p className="max-w-[9rem] text-sm font-bold text-ink sm:text-base">{step.title}</p>
                </ScrollReveal>
                {i < howToUse.steps.length - 1 ? (
                  <ChevronRight
                    className="size-6 shrink-0 rotate-90 text-skylight sm:size-8 sm:rotate-0"
                    aria-hidden="true"
                  />
                ) : null}
              </div>
            );
          })}
        </div>

        <ScrollReveal delay={320} className="mx-auto mt-14 max-w-2xl rounded-2xl bg-panel p-7 text-center sm:p-9">
          <p className="text-xl font-extrabold text-ink sm:text-2xl">{howToUse.note.title}</p>
          <p className="mt-2 text-sm text-muted sm:text-base">{howToUse.note.body}</p>
        </ScrollReveal>
      </div>
    </section>
  );
}
