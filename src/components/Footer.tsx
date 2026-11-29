import Image from "next/image";
import { footer } from "@/lib/content";
import { links, type ExternalLink } from "@/lib/links";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FooterLink({ link, label }: { link: ExternalLink; label: string }) {
  if (!link.isConfigured) {
    return (
      <span className="cursor-not-allowed text-sm text-ink/40" title={`${label}のURLが未設定です`}>
        {label}
      </span>
    );
  }
  return (
    <a
      href={link.href}
      target={link.href.startsWith("mailto:") ? undefined : "_blank"}
      rel="noopener noreferrer"
      className="text-sm text-ink/70 transition-colors hover:text-sky"
    >
      {label}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-skylight/30 to-panel">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-3">
            <Image
              src="/images/logo-horizontal.webp"
              alt="SAKAREKI"
              width={200}
              height={40}
              className="h-9 w-auto"
            />
            <p className="font-display text-xs font-bold tracking-[0.15em] text-muted">
              {footer.tagline}
            </p>
            <p className="font-display text-xs tracking-wide text-muted">{footer.product}</p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-3" aria-label="フッターナビゲーション">
            <FooterLink link={links.terms} label="利用規約" />
            <FooterLink link={links.privacy} label="プライバシーポリシー" />
            <FooterLink link={links.contact} label="お問い合わせ" />
            {links.instagram.isConfigured ? (
              <a
                href={links.instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SAKAREKI Instagram"
                className="inline-flex items-center gap-1.5 text-sm text-ink/70 transition-colors hover:text-sky"
              >
                <InstagramIcon className="size-4" />
                Instagram
              </a>
            ) : (
              <span
                className="inline-flex cursor-not-allowed items-center gap-1.5 text-sm text-ink/40"
                title="InstagramのURLが未設定です"
              >
                <InstagramIcon className="size-4" />
                Instagram
              </span>
            )}
          </nav>
        </div>

        <div className="mt-10 border-t border-ink/10 pt-6">
          <p className="text-xs text-muted">&copy; 2026 SAKAREKI</p>
        </div>
      </div>
    </footer>
  );
}
