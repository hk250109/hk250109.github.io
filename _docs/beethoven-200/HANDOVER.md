# ベートーヴェン特集の開発メモ

このブランチは作業の受け渡し用です。main へのマージ、Pages への配信、公開日時の変更は行いません。執筆資料と記事案は公開リポジトリの外で管理します。編集作業の続きは、依頼者から直接渡された非公開版 HANDOVER.md と PLAN.md を参照してください。

## 差分

- 基点は `cb59fea5977f894aa142beb81fb29dffbfa5b4c1`。既存の投稿・定期実行には変更を加えていません。
- `_includes/nb-three-notes.html` は記事から呼び出すまで表示されません。単独で試すにはテスト用コピーの Markdown 本文に空行で囲んだ `{% include nb-three-notes.html %}` を一度だけ記入します。音源ファイルや外部ライブラリへの依存はありません。
- `_docs/beethoven-200/test_audio.py` はローカルで生成した HTML に対するブラウザーテストです。

## 動作確認

Jekyll 3.10.0、jekyll-theme-minimal 0.2.0、jekyll-sitemap 1.4.0、kramdown-parser-gfm で確認。テスト用コピーで `jekyll build --future --destination /tmp/nb-preview` を実行します。校正用ディレクトリは公開しません。Python 3 と Playwright、Chromium のある環境で次を実行します。第2引数には音例を含むテストページのパスを渡してください。

```sh
python _docs/beethoven-200/test_audio.py /tmp/nb-preview /beethoven/letters/05/
```

音声は自動再生せず、操作時に Web Audio で短い単音を合成します。3通りの開始時刻と周波数、停止、連続再生の終了、画面幅を検査します。テスト中の外部リクエストは遮断します。オーディオ機器から出る音や実機の聴感は別途確認してください。
