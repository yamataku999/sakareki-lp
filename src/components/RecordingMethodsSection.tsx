import { CalendarPlus, CalendarCheck2, RefreshCcw, History, type LucideIcon } from "lucide-react";
import { recordingMethods } from "@/lib/content";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";

const icons: Record<string, LucideIcon> = {
  CalendarPlus,
  CalendarCheck2,
  RefreshCcw,
  History,
};

export default function RecordingMethodsSection() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          label={recordingMethods.label}
          heading={recordingMethods.heading}
          sub={
            <>
              {recordingMethods.sub[0]}
              <br />
              {recordingMethods.sub[1]}
            </>
          }
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {recordingMethods.cards.map((card, i) => {
            const Icon = icons[card.icon];
            return (
              <ScrollReveal
                key={card.title}
                as="div"
                delay={i * 60}
                className="rounded-2xl bg-panel p-7 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-white text-sky">
                  <Icon className="size-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-ink sm:text-xl">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{card.body}</p>
                <p className="font-display mt-5 text-xs font-bold tracking-wide text-sky/70">
                  SAKAREKI
                </p>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal delay={240} className="mt-8 rounded-2xl border-l-4 border-sky bg-panel/70 p-6">
          <p className="text-base font-bold text-ink sm:text-lg">{recordingMethods.note.title}</p>
          <p className="mt-1 text-sm text-muted sm:text-base">{recordingMethods.note.body}</p>
        </ScrollReveal>
      </div>
    </section>
  );
}
