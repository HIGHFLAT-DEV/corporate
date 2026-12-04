# 株式会社HIGHFLAT コーポレートサイト

1 ページの会社ホームページです。React + TypeScript + Vite で作り、GitHub Pages で公開しています。

- 公開中: https://highflat-dev.github.io/corporate/(`highflat.jp` への切り替え後は https://www.highflat.jp/。`base` は相対パスなのでどちらでも動く)
- 独自ドメイン `highflat.jp` への切り替え: 社内の手順は [docs/highflat-jp-switch-internal.md](docs/highflat-jp-switch-internal.md)、ムームードメインを管理している社長に渡す指示書は [docs/highflat-jp-dns-switch.html](docs/highflat-jp-dns-switch.html)(PDF は `node scripts/dns-doc-pdf.mjs` で作る)

## 手元で動かす

```bash
pnpm install
pnpm dev      # 開発サーバー
pnpm build    # 本番用にビルド(型チェック込み)
pnpm lint
```

## 公開のしかた

`main` に push すると、GitHub Actions([deploy.yml](.github/workflows/deploy.yml))がビルドして GitHub Pages に出します。
作業は `develop` かブランチで行い、プルリクエストで `main` に入れます。

## 中身の場所

| 直したいもの                        | ファイル                                                                         |
| ----------------------------------- | -------------------------------------------------------------------------------- |
| ページの並び                        | `src/App.tsx`                                                                    |
| 各セクション                        | `src/components/`(Hero・Vision・Projects・Culture・Recruitment・CompanyInfo)     |
| 色とフォント                        | `src/index.css` の `@theme`                                                      |
| タイトル・説明文・OGP・構造化データ | `index.html`                                                                     |
| OGP 画像・ロゴ・アイコン            | `public/`(`ogp.jpg` 1200×630・`logo.png`・`apple-touch-icon.png`・`favicon.svg`) |

## 画像

写真やイラストは WebP にしてから入れます(`cwebp -q 78 元.jpg -o 先.webp`)。
