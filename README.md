# 神山まるごと高専 紹介ページ（サンプル）

素の HTML/CSS/JavaScript（ビルドレス）で構築した、1ページ縦スクロールの学校紹介サイトです。
GitHub Pages の `main` ブランチ / ルート配信を前提としています。

## 使用技術

- HTML5
- CSS3（CSS カスタムプロパティ）
- Vanilla JS（ES Modules）
- OpenStreetMap iframe 埋め込み
- Google Fonts: Noto Sans JP / Fraunces

## ファイル構成

- `index.html`
- `assets/css/tokens.css`
- `assets/css/base.css`
- `assets/css/layout.css`
- `assets/css/components.css`
- `assets/css/sections.css`
- `assets/css/responsive.css`
- `assets/js/main.js`
- `assets/img/logo.svg`
- `assets/img/favicon.svg`
- `assets/img/pattern-flower.svg`
- `assets/img/pattern-circles.svg`
- `assets/img/pattern-waves.svg`
- `.nojekyll`

## ローカル確認

プロジェクトルートで以下を実行します。

```bash
python3 -m http.server 8000
```

ブラウザで `http://localhost:8000` を開いて表示を確認してください。

## GitHub Pages 設定手順

1. GitHub のリポジトリページを開く
2. `Settings` -> `Pages` を開く
3. `Source` を `Deploy from a branch` に設定
4. Branch を `main`、フォルダを `/ (root)` に設定
5. 保存後、公開 URL にアクセスして表示を確認

公開 URL（想定）:

- `https://onsenkozo25.github.io/ghcp-school-intro/`

## 差し替え前提のダミー要素

- `index.html` 内の `<!-- ▼差し替え箇所 -->` コメント部分
- ギャラリー画像（Unsplash プレースホルダ URL）
- 住所・連絡先などのダミーテキスト

## 注意事項

- `assets/img/logo.svg` はこのリポジトリ用に作成したプレースホルダです。商用利用しないでください。
- 本サイトは問い合わせフォーム送信機能を実装していません（メール/住所表記のみ）。
