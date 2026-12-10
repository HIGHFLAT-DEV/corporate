# highflat.jp 切り替えの記録

2026-12-09 に、`highflat.jp` を旧サーバーから GitHub Pages に切り替えた。

## 切り替え前(2026-12-04 に調べた値)

- DNS: ムームーDNS(`dns01/02.muumuu-domain.com`)
- Web: `highflat.jp` と `www` が A `162.43.112.10`(旧サーバー)。`highflat.jp` は `https://www.highflat.jp/` へ転送
- メール: MX `mx01.muumuu-mail.com`・SPF `v=spf1 include:_spf.muumuu-mail.com ~all`・`_dmarc` `v=DMARC1; p=none;` → **触らない**

## やったこと

- 組織 HIGHFLAT-DEV の Settings → Pages → 「Add a domain」で `highflat.jp` を登録し、表示された TXT をムームーDNS に入れた
  - GitHub は名前を `_github-pages-challenge-HIGHFLAT-DEV` と大文字で出すが、ムームーDNS は大文字を受け付けないので小文字で入れた(DNS は大文字小文字を区別しない)
- コードは先に公開しておいた(`base` を `'./'` にして github.io/corporate/ と www.highflat.jp/ のどちらでも動く形・canonical・OGP・構造化データ・sitemap・robots の URL は `https://www.highflat.jp/`)
- ムームーDNS の Web の行を書き換えた: `highflat.jp` の A を `185.199.108〜111.153` の 4 つ、`www` を CNAME `highflat-dev.github.io`
- DNS が変わったのを確かめてから、リポジトリの Settings → Pages の Custom domain に `www.highflat.jp` を入れた(`gh api -X PUT repos/HIGHFLAT-DEV/corporate/pages -f cname=www.highflat.jp`)
  - **DNS より先に入れると、github.io のページが旧サイトへ飛ばされる**
  - GitHub Actions で公開しているので `public/CNAME` は要らない(使われない)
  - Custom domain を入れるまでは、`https://www.highflat.jp/` で証明書の警告が出る(github.io の証明書が返るため)
- 組織の `highflat.jp` を Verify した
- 証明書が出てから「Enforce HTTPS」をオンにした

## 切り替えのあとに確かめたこと

- [x] `dig +short highflat.jp A` で 185.199.108〜111.153 の 4 つ、`dig +short www.highflat.jp` で `highflat-dev.github.io` が返る
- [x] `https://www.highflat.jp/` で新しいページが出る。`https://highflat.jp/`・`http://` の URL・`highflat-dev.github.io/corporate/` は `https://www.highflat.jp/` へ転送される
- [x] 証明書は `highflat.jp` と `www.highflat.jp` の両方入り。GitHub の配信サーバー 4 台とも同じ
- [x] `ogp.jpg`・`logo.png`・`apple-touch-icon.png`・`sitemap.xml`・`robots.txt` が開ける
- [x] DNS に旧サーバーを指す名前が残っていない
- [ ] `dig +short highflat.jp MX` は `mx01.muumuu-mail.com` のまま(確認済み)。`info@highflat.jp` で実際にメールの送受信ができる
- [ ] しばらく問題がなければ、旧サーバーの契約をどうするか決める(先に解約しない)
