export type ExternalLink = {
  href: string;
  isConfigured: true;
} | {
  href: null;
  isConfigured: false;
};

function resolve(value: string | undefined): ExternalLink {
  if (value && value.trim().length > 0) {
    return { href: value.trim(), isConfigured: true };
  }
  return { href: null, isConfigured: false };
}

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || undefined;

export const links = {
  line: resolve(process.env.NEXT_PUBLIC_LINE_URL),
  app: resolve(process.env.NEXT_PUBLIC_APP_URL),
  instagram: resolve(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
  terms: resolve(process.env.NEXT_PUBLIC_TERMS_URL),
  privacy: resolve(process.env.NEXT_PUBLIC_PRIVACY_URL),
  contact: resolve(process.env.NEXT_PUBLIC_CONTACT_URL),
};
