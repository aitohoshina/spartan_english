# Spartan English

英会話の記録・AIによる分析・復習を一つにつなげる、Mac向けローカル英会話学習アプリ。

## ブラウザ体験版

[体験ページ（GitHub Pages 有効化後）](https://aitohoshina.github.io/spartan_english/)

体験ページは `docs/index.html` です。架空の会話を使って会話力改善と復習の流れを確認できます。録音・Whisper・ChatGPTによる実際の会話分析はMac版で利用します。GitHub PagesはPythonを実行できないため、体験版とMac版は分けています。

## 主な機能

- 自分と相手の音声を別々に取り込み、Whisperでリアルタイム字幕を生成
- 会話の記録・録画（任意）と、ChatGPT分析用テキストのコピー
- ChatGPTが生成した分析JSONの取り込み、文法・自然な表現・会話力の改善
- 発話正確率の推移、選択した英文の復習、音声回答による練習

本体はOpenAI APIキー不要です。AI分析は利用者自身のChatGPTで行います。ChatGPTの利用制限や料金は利用者のプランに依存します。

## Mac版の準備と起動

1. Python 3.11、PortAudio、BlackHole 2chを用意する（Homebrew利用例: `brew install python@3.11 portaudio ffmpeg`、`brew install --cask blackhole-2ch`）。
2. ソースのルートで `./setup.sh` を実行する。初回のWhisperモデル取得にはネット接続が必要。
3. `./start.sh` で起動し、`http://127.0.0.1:8765/` を開く。
4. MacのAudio MIDI設定でヘッドホンとBlackHole 2chの複数出力装置を作成し、PC出力に設定する。アプリの「設定」で自分の実マイクと相手の音声（BlackHole 2ch）を選択する。英会話サービスのマイクには実マイクを選ぶ。

## 使い方

実践ページの「使い方」に従い、別タブの英会話サービスで話す。会話開始から終了・保存までの字幕が記録される。終了後「ChatGPT分析用コピー」で分析依頼を取得し、ChatGPTに貼り付けて生成されたJSONを本体に取り込む。講評で改善点を確認し、覚えたい英文を✓で訓練に登録する。

## データとプライバシー

本体は `127.0.0.1` でのみ動作する設計。データは `data/`（または `SPARTAN_DATA`）にローカル保存する。録音・録画・AIへの送信には相手の同意を得る。公開リポジトリには会話履歴、録画、DB、APIキー、環境設定を含めない。サンプル体験版は入力を外部に送信しない。

## 技術

Python / HTML / CSS / JavaScript / SQLite / Whisper（Apple SiliconではMLX Whisper、その他ではfaster-whisper）。

テスト: `python -m unittest discover -s tests`。現行ZIPには旧機能のテストも含まれるため、結果を確認してから更新する。
