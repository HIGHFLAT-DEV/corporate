# highflat.jp 切り替え ― 担当(ホームページ側)の作業

社長(ムームードメインの管理者)に渡す指示書は [highflat-jp-dns-switch.html](highflat-jp-dns-switch.html)(PDF にして渡す)。こちらは社内用。

**2026-12-09 に切り替え済み。** 下のチェックは、メールの送受信の確認と旧サーバーの契約の 2 つを除いて完了。

## 切り替え前の状態(2026-12-04 に調べた値)

- DNS: ムームーDNS(`dns01/02.muumuu-domain.com`)
- Web: `highflat.jp` と `www` が A `162.43.112.10`(ミニバード `sv9.minibird.netowl.jp`)。`highflat.jp` は `https://www.highflat.jp/` へ転送
- メール: MX `mx01.muumuu-mail.com`・SPF `v=spf1 include:_spf.muumuu-mail.com ~all`・`_dmarc` `v=DMARC1; p=none;` → **触らない**

## 指示書を送る前

- [x] GitHub の組織 HIGHFLAT-DEV の Settings → Pages → 「Add a domain」で `highflat.jp` を入れ、表示された TXT の **名前と値** をコピーする(手で作らない)
  - 2026-12-04 に登録、2026-12-09 に Verify 済み。GitHub は名前を `_github-pages-challenge-HIGHFLAT-DEV` と大文字で出すが、ムームーDNS は大文字を受け付けないので小文字で入れる(DNS は大文字小文字を区別しない)
- [x] その値を入れて PDF を作る: `TXT_NAME='…' TXT_VALUE='…' node scripts/dns-doc-pdf.mjs`(名前は `.highflat.jp` を除いた部分だけ)。「★ 担当が記入」が残っていないことを確かめてから送る
- [x] 切り替えの日時を社長と決める

## 切り替えの当日(社長の作業と同じ時間に)

コード側の準備は 2026-12-04 に入れ済み(`base` を `'./'` にして github.io/corporate/ と www.highflat.jp/ のどちらでも動く形・canonical・OGP・構造化データ・sitemap・robots の URL は `https://www.highflat.jp/`)。当日やるのは 1 つだけ。**社長の DNS の変更より前にやると、github.io のページが旧サイトへ飛ばされる。**

- [x] 社長の作業が終わって `dig +short www.highflat.jp` が `highflat-dev.github.io` を返したら、リポジトリの Settings → Pages の Custom domain に `www.highflat.jp` を入れて Save(または `gh api -X PUT repos/HIGHFLAT-DEV/corporate/pages -f cname=www.highflat.jp`)
  - GitHub Actions で公開しているので `public/CNAME` は要らない(使われない)

## 切り替えのあと

- [x] `dig +short highflat.jp A` で 185.199.108〜111.153 の 4 つ、`dig +short www.highflat.jp` で `highflat-dev.github.io` が返る
- [x] `https://www.highflat.jp/` と `https://highflat.jp/` の両方で新しいページが出る(`highflat.jp` は `www` へ転送される)
- [x] 組織の Settings → Pages → `highflat.jp` の「Verify」を押す(`dig +short TXT _github-pages-challenge-highflat-dev.highflat.jp` で値が見えてから)
- [x] 証明書が出たら Settings → Pages で「Enforce HTTPS」をオンにする
- [x] `ogp.jpg`・`logo.png`・`apple-touch-icon.png` が開ける
- [ ] `dig +short highflat.jp MX` が `mx01.muumuu-mail.com` のまま。`info@highflat.jp` でメールの送受信ができる
- [ ] 数週間たって問題がなければ、旧サーバー(ミニバード)の契約をどうするか決める(先に解約しない)
