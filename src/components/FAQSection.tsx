"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { faq } from "@/lib/content";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const idBase = useId();

  return (
    <section id="faq" className="bg-panel py-20 sm:py-28">
      <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
        <SectionHeading label={faq.label} heading={faq.heading} />

        <div className="mt-10 flex flex-col gap-4">
          {faq.items.map((item, i) => {
            const isOpen = openIndex === i;
            const buttonId = `${idBase}-button-${i}`;
            const panelId = `${idBase}-panel-${i}`;
            return (
              <ScrollReveal key={item.q} delay={i * 40} className="rounded-2xl bg-surface shadow-[0_1px_0_rgba(38,49,61,0.05)]">
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-7 sm:py-6"
                  >
                    <span className="text-base font-bold text-ink sm:text-lg">
                      <span className="mr-2 text-sky">Q.</span>
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`size-5 shrink-0 text-muted transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-sky" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm leading-relaxed text-muted sm:px-7 sm:pb-7 sm:text-base">
                      <span className="mr-2 font-bold text-ink">A.</span>
                      {item.a}
                    </p>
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
