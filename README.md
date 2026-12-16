# M2 Agency

株式会社M2 Agencyの公式サイトです。

## 公開先

・<https://www.m2-agency.net/>
・GitHub Pages: `main` ブランチ直下

## 構成

・`index.html`: ページ本体
・`assets/style.css`: レスポンシブデザイン
・`assets/site.js`: ナビゲーション、表示演出、フォーム制御
・`assets/hero-m2-agency.webp`: M2 Agency専用ヒーロービジュアル
・`docs/`: 移行・運用・セキュリティ記録

## 問い合わせフォーム

2026-12-16：フォームの見出しはキャッチコピーではなく「お問い合わせ」とする。

FormSubmitを通常POSTで使用し、標準の迷惑送信判定・reCAPTCHA、honeypot、最低入力時間、入力制限を組み合わせています。送信先アドレスは公開画面に表示せず、送信時にJavaScriptで設定します。

## 運用上の注意

・フォーム送信先を変更した場合はFormSubmit側の再認証が必要です。
・HTTPS強制はGitHub Pages設定で常時有効にします。
・詳細は `docs/security-and-form-hardening-2026-12-14.md` を参照してください。
