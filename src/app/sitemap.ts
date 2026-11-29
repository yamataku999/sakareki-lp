import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/links";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) {
    // 公開URL（NEXT_PUBLIC_SITE_URL）が未設定の間は架空のドメインを生成しない。
    return [];
  }
  const base = siteUrl.replace(/\/$/, "");
  return [
    {
      url: base,
      lastModified: "2026-01-01",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
