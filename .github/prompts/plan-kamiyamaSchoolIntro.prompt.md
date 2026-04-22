# Plan: 神山まるごと高専 紹介ページ

素の HTML/CSS/JS（ビルドレス）でマリメッコ風ビビッド北欧デザインの 1 ページ学校紹介サイトを構築し、`main` ブランチのルートから GitHub Pages で公開する。ダミーコンテンツで構造を作り、後から差し替え可能にする。

## 技術選定（確定）
- 素の HTML5 / CSS3（CSS カスタムプロパティ）/ Vanilla JS（ES Modules）
- ビルドツールなし → `index.html` を main ルートに置くだけで公開可能
- 地図: OpenStreetMap iframe 埋め込み（API キー不要）
- ロゴ: 自作 SVG（プレースホルダ）
- スクロールアニメーション: IntersectionObserver
- フォント: Google Fonts（Noto Sans JP / Fraunces）

## デザイン方針
- プライマリ: ディープレッド `#E63946`
- アクセント: ホットピンク `#F4458A` / オレンジ `#F6A020` / マスタード `#F4C430`
- ベース: オフホワイト `#FAF6F0` / 文字: ダークネイビー `#1D2B3A`
- 大きな幾何学／花柄モチーフの SVG 装飾、太見出し、大胆な余白、角丸 24px

## ページ構成（1 ページ縦スクロール）
ヘッダー（固定・アンカーナビ）
→ ヒーロー → お知らせ → 特徴・教育理念 → カリキュラム → キャンパスライフ/神山 → 入試情報 → アクセス/お問い合わせ
→ フッター

## Steps

### Phase 1: 骨格
1. `index.html` を作成：meta、Google Fonts 読み込み、セクション骨格、ヘッダー・フッター
2. `assets/css/tokens.css`：カラー・スペーシング・タイポ変数
3. `assets/css/base.css`：リセット・タイポグラフィ・ユーティリティ
4. `assets/css/layout.css`：ヘッダー/フッター/ナビ/グリッド
5. `assets/css/components.css`：ボタン・カード・タグ・セクション装飾
6. `assets/css/sections.css`：各セクション固有スタイル
7. `assets/css/responsive.css`：メディアクエリ（スマホ/タブレット）

### Phase 2: アセット
8. `assets/img/logo.svg`：自作ロゴ（校名の幾何学的なワードマーク）
9. `assets/img/pattern-*.svg`：背景用パターン（花・円・波など 2–3 種）
10. `assets/img/favicon.svg`

### Phase 3: コンテンツ（ダミー）
11. 各セクションのマークアップを `index.html` に記述（ダミーテキスト集中管理のため HTML 直書き。コメントで「▼差し替え箇所」マーカーを入れる）
    - Hero: キャッチコピー・校名・CTA
    - News: カード 3 件
    - Features: 教育理念カード（テクノロジー×デザイン×起業家精神）
    - Curriculum: 5 年一貫の学年別説明
    - CampusLife: 神山町紹介、寮、写真ギャラリー（Unsplash プレースホルダ URL）
    - Admission: スケジュール表・募集要項要約
    - Contact: OpenStreetMap iframe、住所・メール

### Phase 4: インタラクション
12. `assets/js/main.js`：
    - ハンバーガーメニュー開閉
    - スムーススクロール（アンカークリック）
    - IntersectionObserver によるフェードインアニメーション（`.reveal` クラス）
    - ヘッダーのスクロール時スタイル変更

### Phase 5: 公開設定
13. `.nojekyll` を作成（Jekyll 無効化、`_` 始まりファイル対策）
14. `README.md`：プロジェクト概要、ローカル確認方法（`python3 -m http.server` 等）、Pages 設定手順（Settings → Pages → Source: Deploy from a branch → main / root）

## Relevant files（新規作成）
- `index.html` — メインページ（全セクション含む）
- `assets/css/{tokens,base,layout,components,sections,responsive}.css`
- `assets/js/main.js` — インタラクション
- `assets/img/logo.svg`, `favicon.svg`, `pattern-*.svg` — 自作 SVG
- `.nojekyll` — Pages ビルド回避
- `README.md` — 概要・デプロイ手順

## Verification
1. ローカルで `python3 -m http.server 8000` 起動後、`http://localhost:8000` で全セクション表示
2. DevTools で 375 / 768 / 1280px の表示崩れ確認
3. スクロール時のフェードイン動作確認
4. ハンバーガーメニュー・スムーススクロール動作確認
5. OpenStreetMap 埋め込みが表示される
6. Lighthouse: アクセシビリティ 90+ / パフォーマンス 90+
7. push 後、`https://onsenkozo25.github.io/ghcp-school-intro/` で表示確認

## Decisions
- ビルドレス構成で main ルート公開
- 地図: OpenStreetMap iframe（`https://www.openstreetmap.org/export/embed.html?...`）
- ロゴは自作 SVG プレースホルダ（商用利用は不可の旨 README に明記）
- 問い合わせフォームなし、メール/住所表記のみ
- 日本語のみ、ダークモード非対応
- 画像は Unsplash プレースホルダ URL（差し替え前提）

## Scope outside
- CMS 連携 / ビルドパイプライン
- 多言語対応
- ダークモード
- 問い合わせフォーム送信機能
