# 重点反復訓練・確認時間の更新
対象: spartan_english_latest_20261128_v3.zip (019216c38a2b61f1102e62cdfcabf23b7a40d766)

## 適用
バックアップ後、パッチ内の変更ファイルを現行プロジェクトへ比較・統合する。
- learning.py: 重点訓練データの検証追加。既存の判定・保存処理は維持。
- analysis_prompt.md: ChatGPTへの重点3件選択・発音教材生成の指示。
- analysis_schema.json: 新規 reflection_training フィールドの定義。
- web/learning.js / web/learning.css: 反省訓練カードと確認時間。
- tests/test_reflection_training.py: 新規検証テスト。

## 動作
全文分析の findings、coverage、review_cards、7能力、ミッション結果は削減しない。反省訓練だけを重要度順に最大3件表示する。重複する練習英文は1件として扱う。対象が1〜2件ならその数、なければ0件。重要性・汎用性・反復ミスを考慮した選択はChatGPTが行う。
新規分析の reflection_training は finding_id、priority_reason_ja、ipa、katakana、stress_text、rhythm（text, strength=1/2/3）、pronunciation_notes_ja を持つ。参照先の実在指摘と練習英文の一致、件数・重複・型・強弱の範囲をアプリが検証する。IPA等の言語学的妥当性はChatGPTによる教材生成であり、音声からの発音採点ではない。既存の発音カード種別の検証を緩和しない。
旧JSONとの互換性を維持するためフィールド自体がない分析も受理する。その場合は従来の候補の先頭から重複を除き最大3件、発音教材なしと表示する。新しい指示書はフィールドの出力を必須としている。schema_version=2 と rubric_version=2 は変更しない。
確認時間は取り込み成功時から計測開始。総評・反省訓練・次回への期待の移動で継続し、講評終了・別画面遷移・別会話を開く際に破棄する。履歴から過去分析を開く際は開始しない。ブラウザ内メモリのみ、保存・送信しない。

## 維持する項目
教官画像、一言、総評、能力グラフ、ミッション合否、次回への期待、既存履歴、DB、設定、PR、訓練、手動JSON方式。新規API・依存関係・DBマイグレーションはなし。

## 検証
既存328テストおよび新規4テスト成功（合計332、27サブテスト）。Node構文チェック、JSONスキーマチェック成功。Chromiumで疑似APIによる取込、3件の表示、発音図、スクロール中タイマー、画面切り替え、終了時破棄、390px幅で横スクロールなしを確認。Mac実機・実際の新指示書によるChatGPT生成結果の確認は未実施。
