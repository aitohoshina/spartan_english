# Spartan English

英会話の記録・AIによる分析・復習を一つにつなげる、Mac向けローカル英会話学習アプリ。

## ブラウザ体験版

[体験ページ（GitHub Pages 有効化後）](https://aitohoshina.github.io/spartan_english/)

体験ページは架空の会話を使って会話力改善と復習の流れを確認できます。録音・Whisper・ChatGPTによる実際の会話分析はMac版で利用します。

## 主な機能

- 自分と相手の音声を別々に取り込み、Whisperでリアルタイム字幕を生成
- 会話の記録・録画（任意）とChatGPT分析用テキストのコピー
- 分析JSONの取り込み、文法・自然な表現・会話力の改善
- 発話正確率の推移、選択した英文の復習、音声回答による練習

本体はOpenAI APIキー不要です。AI分析は利用者自身のChatGPTで行います。

## 公開状況

Mac版のソース一式は公開準備中です。GitHub PagesはPythonを実行できないため、ブラウザ体験版とMac版を分けています。

## 技術

Python / HTML / CSS / JavaScript / SQLite / Whisper
