# かむが回せるCoCシナリオ一覧（PL向け）

公開URL（予定）: https://calm1d100.github.io/coc-scenario-list/

## 運用

- シナリオの追加・修正は、概要とトレーラー画像をかむに投げてください。整えて反映します。
- データは `scenarios.js` の1ファイルにまとまっています。画像は `images/` に置きます。
- 反映後、GitHub Pages へは1〜2分ほどで公開されます。
- 公開リポジトリのため、載せるのはPL向けの概要のみとし、ネタバレや露骨な表現は含めません。

## ファイル

- `index.html` … ページ本体
- `style.css` … 見た目（白・グレー・薄ピンク、ゴシック体）
- `script.js` … 検索・絞り込み・詳細ポップアップ
- `scenarios.js` … シナリオデータ（編集はここだけ）
- `images/` … トレーラー画像

## GitHub Pages の有効化（初回のみ）

リポジトリの Settings → Pages → Build and deployment で
「Deploy from a branch」、Branch は `main` / `(root)` を選んで Save します。
