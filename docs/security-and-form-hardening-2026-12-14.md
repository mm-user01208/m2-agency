# M2 Agency サイト HTTPS・問い合わせフォーム調査（2026-12-14）

## 調査範囲

・公開URL: `http://www.m2-agency.net/` / `https://www.m2-agency.net/` / `https://m2-agency.net/`
・ホスティング: GitHub Pages（`mm-user01208/m2-agency`、`main` ブランチ直下）
・フォーム: FormSubmit
・メールDNS: MX / SPF / DMARC

## 確認できたこと

・TLS証明書は有効。対象は `m2-agency.net` と `www.m2-agency.net`、有効期限は2027-02-10。
・GitHub Pages API上で `https_enforced: false`。HTTPアクセスが200でそのまま表示されるため、HTTPで開いた場合にブラウザが「保護されていない通信」と表示する。
・公開HTMLに `info@m2-agency.net` がフッターとFormSubmit送信先の2箇所で平文掲載されていた。自動収集の対象になり得る。
・フォームはAJAXでFormSubmitへ直接送信しており、ページ側にhoneypot、時間判定、入力長制限はなかった。FormSubmit公式は迷惑送信対策としてreCAPTCHAとhoneypotを案内している。
・SPFはGoogle Workspace向けに設定済み。
・DMARCは `p=none`（監視のみ）。なりすまし拒否は行わない設定だが、受信スパムの直接原因とは限らない。
・GitHub Pagesの最終レスポンスにはHSTS、CSP、X-Content-Type-Options等のセキュリティヘッダーはなかった。静的HTML側ではmeta CSPを追加したが、HSTS等はGitHub Pages側の制約で任意設定できない。

## 実施した改修

・GitHub PagesのHTTPS強制を有効化する。
・サイト全体を独自ヒーロービジュアルを使ったレスポンシブデザインへ刷新。
・公開フッターからメールアドレスと`mailto:`を削除。
・FormSubmit送信先をHTML上の平文から除去し、送信時にJavaScriptで設定（単純な収集botへの露出低減）。
・AJAX送信をやめ、FormSubmit標準の迷惑送信判定・reCAPTCHAが働く通常POSTへ変更。
・honeypot、3秒未満の機械的送信拒否、必須項目、文字数上限、相談カテゴリを追加。
・不要だった電話番号・住所の入力欄を削除し、取得する個人情報を最小化。
・CSP、referrer policy、`upgrade-insecure-requests`をHTMLに追加。

## 判断上の注意

メールアドレスはすでに公開されていたため、過去に収集済みの送信元からの直接メールはフォーム改修だけでは止まらない。改修後も迷惑メールが続く場合は、メールヘッダーで次を切り分ける。

・FormSubmit経由: フォーム対策の対象。件名・送信元・本文テンプレートにFormSubmitの特徴が出る。
・FormSubmitを経由しない直接メール: Google Workspace側の迷惑メールフィルタ、管理ルール、必要に応じた公開窓口アドレス変更の対象。

## 次の強化候補

・FormSubmitの「Invisible email」でランダム文字列の送信先IDを発行し、メールアドレスをFormSubmit側にも渡さない構成へ変更する。
・DMARCレポートを確認したうえで `p=quarantine`、最終的に `p=reject` へ段階的に移行する。
・フォームの迷惑送信が残る場合は、Cloudflare Turnstileとサーバー側レート制限を備えた専用エンドポイントへ移行する。

## レビュー限界

公開ページ、GitHub Pages設定、公開DNS、リポジトリ内コードを対象とした限定的な確認であり、セキュリティ保証ではない。Google Workspace受信トレイと実際の迷惑メールヘッダーは未確認のため、フォーム経由と直接送信の比率は確定していない。
