import { targetUsers } from "@/lib/content";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";

export default function TargetUsersSection() {
  return (
    <section className="bg-panel py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading label={targetUsers.label} heading={targetUsers.heading} sub={targetUsers.sub} />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {targetUsers.items.map((item, i) => (
            <ScrollReveal
              key={item.title}
              delay={i * 50}
              className="rounded-2xl bg-surface p-6 shadow-[0_1px_0_rgba(38,49,61,0.05)]"
            >
              <div className="flex items-start gap-3">
                <span className="mt-2 size-2.5 shrink-0 rounded-full bg-sky" aria-hidden="true" />
                <div>
                  <p className="text-base font-bold text-ink sm:text-lg">{item.title}</p>
                  <p className="mt-1 text-sm text-muted sm:text-base">{item.body}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={320} className="mt-10 text-center">
          <p className="font-display text-xl font-bold text-sky sm:text-2xl">
            {targetUsers.tagline}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
