import type { ExternalLink } from "@/lib/links";
import { ArrowRight } from "lucide-react";

type Props = {
  link: ExternalLink;
  children: React.ReactNode;
  variant?: "primary" | "dark";
  className?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-bold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-leaf/30";

const variants = {
  primary:
    "bg-leaf text-white shadow-[0_8px_24px_rgba(24,166,107,0.35)] hover:bg-leaf-dark hover:shadow-[0_10px_28px_rgba(24,166,107,0.45)] hover:-translate-y-0.5",
  dark: "bg-leaf text-white shadow-[0_8px_24px_rgba(24,166,107,0.3)] hover:bg-leaf-dark hover:-translate-y-0.5",
};

export default function CtaButton({ link, children, variant = "primary", className = "" }: Props) {
  if (!link.isConfigured) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        title="LINE友だち追加URLが未設定です（NEXT_PUBLIC_LINE_URL）"
        className={`${base} ${variants[variant]} cursor-not-allowed opacity-50 hover:translate-y-0 hover:shadow-none ${className}`}
      >
        {children}
        <ArrowRight className="size-5" aria-hidden="true" />
      </button>
    );
  }

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
      <ArrowRight className="size-5" aria-hidden="true" />
    </a>
  );
}
