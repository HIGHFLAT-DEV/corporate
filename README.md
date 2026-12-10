# 株式会社HIGHFLAT コーポレートサイト

1 ページの会社ホームページです。React + TypeScript + Vite で作り、GitHub Pages で公開しています。

- **公開中: https://www.highflat.jp/**(2026-12-09 に旧サーバーから切り替え)
  - `highflat.jp` と、以前の URL `highflat-dev.github.io/corporate/` は `https://www.highflat.jp/` へ転送されます
  - `main` に入れた変更は、数分で本番に出ます

> [!WARNING]
> **このリポジトリは public です。** コードも `docs/` の資料も、誰でも読めます。
> パスワード・トークン・個人の連絡先・契約や社内だけの情報は、コミットしないでください(コミットした後に消しても履歴に残ります)。

## 手元で動かす

```bash
pnpm install
pnpm dev      # 開発サーバー
pnpm build    # 本番用にビルド(型チェック込み)
pnpm lint
```

## 公開のしかた

`main` に push すると、GitHub Actions([deploy.yml](.github/workflows/deploy.yml))がビルドして GitHub Pages に出します。
作業はブランチで行い、プルリクエストで `develop` に入れてから、`develop` → `main` のプルリクエストで公開します。

## ドメインと DNS

| 項目           | 設定                                                                                                      |
| -------------- | --------------------------------------------------------------------------------------------------------- |
| 独自ドメイン   | リポジトリの Settings → Pages の Custom domain に `www.highflat.jp`(Enforce HTTPS オン・証明書は自動更新) |
| ドメインの確認 | 組織 HIGHFLAT-DEV の Settings → Pages で `highflat.jp` を Verified(ほかのアカウントに使われないように)    |
| DNS            | ムームーDNS。変更できるのはムームードメインの管理者だけ                                                   |
| Web の行       | `highflat.jp` の A × 4(`185.199.108〜111.153`)と `www` の CNAME `highflat-dev.github.io`                  |
| **メールの行** | MX・SPF(`v=spf1 …`)・`_dmarc`。`info@highflat.jp` で毎日使っているので**触らない**                        |

- `vite.config.ts` の `base` は `'./'`(相対パス)です。`'/corporate/'` などに戻すと、画像や CSS が読めなくなります
- 切り替えのときの手順と記録: [docs/highflat-jp-switch-internal.md](docs/highflat-jp-switch-internal.md)、DNS の管理者向けの指示書: [docs/highflat-jp-dns-switch.html](docs/highflat-jp-dns-switch.html)(PDF は `node scripts/dns-doc-pdf.mjs` で作る)

## 中身の場所

| 直したいもの                        | ファイル                                                                          |
| ----------------------------------- | --------------------------------------------------------------------------------- |
| ページの並び                        | `src/App.tsx`                                                                     |
| 各セクション                        | `src/components/`(Hero・Vision・Projects・Culture・Recruitment・CompanyInfo)      |
| 色とフォント                        | `src/index.css` の `@theme`                                                       |
| タイトル・説明文・OGP・構造化データ | `index.html`(URL は `https://www.highflat.jp/`)                                   |
| OGP 画像・ロゴ・アイコン            | `public/`(`ogp.jpg` 1200×630・`logo.png`・`apple-touch-icon.png`・`favicon.svg`)  |
| サイトマップ・robots                | `public/sitemap.xml`・`public/robots.txt`(中身を変えたら sitemap の `lastmod` も) |

## 画像

写真やイラストは WebP にしてから入れます(`cwebp -q 78 元.jpg -o 先.webp`)。
