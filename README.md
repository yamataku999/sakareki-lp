# SAKAREKI（サカレキ）公式LP

サッカー・フットサルの活動記録アプリ「SAKAREKI」の公式ランディングページです。
Next.js（App Router）/ React / TypeScript / Tailwind CSS / lucide-react で構築しています。

## セットアップ

```bash
npm install
```

### 環境変数

LINE友だち追加URLなど、未確定の外部リンクは環境変数で管理しています。
`.env.example` を `.env.local` にコピーし、確定したURLを設定してください。

```bash
cp .env.example .env.local
```

| 変数名 | 用途 |
| --- | --- |
| `NEXT_PUBLIC_LINE_URL` | SAKAREKI専用公式LINEの友だち追加URL（必須・メインCTA） |
| `NEXT_PUBLIC_APP_URL` | SAKAREKI Webアプリのログイン/トップURL |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Instagramアカウント |
| `NEXT_PUBLIC_TERMS_URL` | 利用規約ページURL |
| `NEXT_PUBLIC_PRIVACY_URL` | プライバシーポリシーページURL |
| `NEXT_PUBLIC_CONTACT_URL` | お問い合わせ先（mailto: またはフォームURL） |
| `NEXT_PUBLIC_SITE_URL` | 本番公開URL（canonical / OGP / sitemap に使用） |

未設定の間、該当のCTA・リンクは `#` 等でそれらしく見せることはせず、無効化された状態（クリック不可）で表示されます。

## 開発

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000) を開いて確認できます。

## ビルド

```bash
npm run build
```

## ディレクトリ構成

- `src/app` — ルーティング、メタデータ、グローバルスタイル
- `src/components` — セクション単位のコンポーネント（Header, Hero, FAQSection など）
- `src/lib/content.ts` — ページ全文のコピー・FAQ・定数データ（文言修正はここを編集）
- `src/lib/links.ts` — 環境変数から外部リンクを解決するユーティリティ
- `public/images` — ロゴ・アプリ実画面スクリーンショット・写真素材（WebP）
- `design-reference/` — 元デザインカンプ（1080×17000px）

## 注意事項

このLPは既存のSAKAREKI Webアプリとは別プロジェクトです。認証・データベース・活動記録機能はここには実装していません。
