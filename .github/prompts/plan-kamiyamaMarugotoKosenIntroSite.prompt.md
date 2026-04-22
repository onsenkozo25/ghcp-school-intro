# Plan: 神山まるごと高専 紹介ページ（GitHub Pages）

手書き風 × Notion 風の1ページ構成で学校紹介サイトを作る。ビルドなし（Vanilla HTML/CSS/JS）で main ブランチ root 配信。画面左下に半円アイコンキャラ「マルコ」が常駐し、スクロールで表情を変え、クリックでセリフ・目の動きが変化するモノトーン（インク風）デザインとする。

## スコープ
- 含む: Hero / 概要・ミッション / 学び（カリキュラム） / キャンパス・神山町 / ニュース / FAQ / お問い合わせ
- 含む: 半円キャラ「マルコ」（SVG、吹き出し、目の動き、セリフ切替）
- 含まない: 多言語、問い合わせフォーム送信処理、CMS連携、ビルドツール

## 方針・決定事項
- 実装: Vanilla HTML/CSS/JS、ES Modules、`.nojekyll` 配置
- 配信: `main` / root、公開想定 URL `https://onsenkozo25.github.io/ghcp-school-intro/`
- デザイン: モノトーン基調（紙色 `#faf8f3`、インク `#1a1a1a`、差し色グレー階調のみ）。フォントは Noto Sans JP + Caveat/Kaisei 等の手書き系
- UIモチーフ: 方眼紙背景、付箋カード、手書きアンダーライン、ラフ枠線（SVG filter `feTurbulence` + `feDisplacementMap` でゆらぎ）、ドロップシャドウは柔らかめ
- Notion 風要素: サイドのトグル見出し、チェックリスト、コールアウトボックス、目次
- データ: 公式サイトを参考にダミー原稿を同梱（差し替え箇所を HTML コメントで明示）

## キャラ「マルコ」仕様
- 形状: 半円（底辺が平らなドーム型）、SVG でパスと目を構成
- 配置: 画面左下に `position: fixed`（モバイルは下部中央に縮小）
- 状態: `idle` / `talking` / `pointing` / `sleepy` をクラスで切替
- アニメ: 目のまばたき（CSS animation）、吹き出しフェードイン、セクション入場でホップ
- セリフ: セクション ID に紐づくセリフ辞書（JS 内オブジェクト）、IntersectionObserver で切替
- クリック反応: 目が視線移動 → ランダムで豆知識セリフ → 連打時はちょっとした"困り顔"

## 情報設計（セクション）
1. **Hero**: 校名、キャッチコピー、マルコ初登場、スクロール誘導
2. **概要・ミッション**: 学校説明、設立背景、3つの柱をコールアウトで
3. **学び**: カリキュラムを Notion 風チェックリスト / トグルで年次別に展開
4. **キャンパス**: 徳島・神山町の立地、OpenStreetMap iframe、写真プレースホルダ
5. **ニュース**: 付箋風カード3件（ダミー）
6. **FAQ**: トグル式 Q&A
7. **お問い合わせ**: メール・住所・SNS リンクのみ（送信機能なし）

## ファイル構成（新規作成）
- `index.html` — セマンティックなセクション構成、目次サイドバー、マルコ SVG 埋め込み
- `.nojekyll` — Jekyll 無効化
- `assets/css/tokens.css` — 色・余白・タイポのカスタムプロパティ
- `assets/css/base.css` — リセット、body、リンク、見出し基礎
- `assets/css/layout.css` — グリッド、目次、ヘッダー、フッター
- `assets/css/components.css` — 付箋、コールアウト、トグル、チェックリスト、ラフ枠
- `assets/css/character.css` — マルコの配置、表情、吹き出し、アニメ
- `assets/css/sections.css` — 各セクション固有装飾
- `assets/css/responsive.css` — ブレークポイント
- `assets/js/main.js` — 目次スクロール、トグル、FAQ 開閉、IntersectionObserver
- `assets/js/character.js` — マルコ状態管理、セリフ辞書、目追従、クリック反応
- `assets/img/logo.svg` — 校名ロゴ（手書き風）
- `assets/img/favicon.svg`
- `assets/img/grid-paper.svg` — 方眼紙背景パターン
- `assets/img/rough-frame.svg` — ラフ枠フィルタ定義
- `README.md` — 既存の構成記述を実装に合わせて更新

## 実装ステップ

### Phase 1: 基盤と土台
1. `.nojekyll`、`index.html` の骨格、`tokens.css`・`base.css` を用意し方眼紙背景と紙色を確立
2. フォント読み込み（Noto Sans JP + 手書き系）とタイポスケール定義

### Phase 2: 共通コンポーネント（Phase 1 後）
3. `components.css` に付箋、コールアウト、トグル、チェックリスト、ラフ枠 SVG フィルタを実装
4. `layout.css` でヘッダー・目次サイドバー・フッター・グリッドを実装

### Phase 3: キャラクター「マルコ」（Phase 1 後、Phase 2 と並行可）
5. `assets/img/` にマルコ SVG を配置し `character.css` で fixed 配置・まばたき・吹き出しを実装
6. `character.js` でセリフ辞書、IntersectionObserver 連携、クリック反応、目の追従を実装

### Phase 4: セクション（Phase 2 後）
7. Hero / 概要 / 学び / キャンパス / ニュース / FAQ / お問い合わせ を `sections.css` とともに順に実装、ダミー原稿を埋める
8. マルコのセクション別セリフ辞書を確定

### Phase 5: 仕上げ（Phase 3・4 後）
9. `responsive.css` でモバイル対応（目次はハンバーガー、マルコは縮小）
10. アクセシビリティ調整（alt、aria-expanded、prefers-reduced-motion でアニメ抑制、コントラスト）
11. `README.md` を実装内容に合わせて更新

## 検証
1. ローカル配信: `python3 -m http.server 8000` でルートから `index.html` が表示されること
2. ブラウザ DevTools でコンソールエラー0、Lighthouse で Accessibility 90 以上を目安に確認
3. 目次クリックで該当セクションへスムーズスクロール、URL ハッシュが更新されること
4. マルコのセリフがセクション切替で変わり、クリックで目線とセリフが変化すること
5. モバイル幅（375px）で目次崩れ・マルコ被りがないこと
6. `prefers-reduced-motion: reduce` 指定時にまばたきとホップが停止すること
7. GitHub Settings → Pages で `main` / root を指定し公開 URL が表示されること

## 今後の検討事項
1. マルコの画像アセットを SVG のみで作るか、将来 Lottie 化する余地を残すか → まずは SVG + CSS のみで開始し、拡張性を残す
2. ニュースを MDX 的に管理したいニーズが出たら Astro 等への移行を検討（現状はハードコード）
