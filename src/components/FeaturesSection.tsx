import Image from "next/image";
import { features } from "@/lib/content";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";
import TimelineCard from "./TimelineCard";

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-panel py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          label={features.label}
          heading={features.heading}
          sub={features.sub}
          headingId="features-heading"
        />

        <div className="mt-16 flex flex-col gap-10">
          {features.items.map((item, index) => {
            const reversed = index % 2 === 1;
            return (
              <ScrollReveal
                key={item.number}
                as="article"
                className="overflow-hidden rounded-[2rem] bg-surface shadow-[0_1px_0_rgba(38,49,61,0.05)]"
              >
                <div
                  className={`grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:gap-16 ${
                    reversed ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="flex flex-col gap-5">
                    <span className="font-display text-sm font-extrabold text-sky">
                      {item.number}
                    </span>
                    <h3 className="text-2xl font-extrabold leading-snug text-ink sm:text-3xl">
                      {item.title.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </h3>
                    <div className="space-y-2 text-base leading-relaxed text-muted sm:text-lg">
                      {item.body.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                    {item.tags ? (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-display rounded-full bg-panel px-4 py-2 text-sm font-bold text-sky"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  <div className="flex justify-center">
                    {item.timeline ? (
                      <TimelineCard items={item.timeline} disclaimer={item.timelineDisclaimer} />
                    ) : item.number === "03" ? (
                      <div className="relative aspect-[4/3] w-full max-w-sm overflow-hidden rounded-3xl">
                        <Image
                          src={item.image.src}
                          alt={item.image.alt}
                          fill
                          sizes="(min-width: 1024px) 420px, 90vw"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-full max-w-[260px]">
                        <Image
                          src={item.image.src}
                          alt={item.image.alt}
                          width={410}
                          height={870}
                          className="h-auto w-full drop-shadow-[0_24px_40px_rgba(32,55,71,0.18)]"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
