"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { nav, ctaText } from "@/lib/content";
import { links } from "@/lib/links";
import CtaButton from "./CtaButton";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/90 shadow-[0_2px_20px_rgba(38,49,61,0.08)] backdrop-blur-md"
          : "bg-white/70 backdrop-blur-sm"
      }`}
    >
      <div
        className={`mx-auto flex w-full max-w-6xl items-center justify-between px-5 transition-all duration-300 sm:px-8 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <a href="#top" className="flex items-center gap-2" aria-label="SAKAREKI トップへ戻る">
          <Image
            src="/images/logo-horizontal.webp"
            alt="SAKAREKI FOOTBALL LIFE LOG"
            width={220}
            height={44}
            priority
            className={`w-auto transition-all duration-300 ${scrolled ? "h-7" : "h-9"}`}
          />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="ページ内ナビゲーション">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-display text-sm font-semibold text-ink/80 transition-colors hover:text-sky"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <CtaButton link={links.line} className="!px-6 !py-3 !text-sm">
            {ctaText.primary}
          </CtaButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-panel lg:hidden"
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <div
        id="mobile-nav"
        className={`grid overflow-hidden bg-white transition-[grid-template-rows] duration-300 ease-out lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <nav
            className="flex flex-col gap-1 px-5 pb-6 pt-2"
            aria-label="モバイルナビゲーション"
          >
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 font-display text-base font-semibold text-ink/80 transition-colors hover:bg-panel hover:text-sky"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3">
              <CtaButton link={links.line} className="w-full">
                {ctaText.primary}
              </CtaButton>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
