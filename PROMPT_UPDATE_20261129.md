# 分析プロンプト軽量化（2026-11-29）
PREQ対応版に対する追加更新。採点ロジック、JSONスキーマ、UI、DB、保存・取り込み処理は変更しない。

## 変更対象
- `analysis_prompt.md`：共通指示を短縮。全文確認、文法・自然さの解説、反省訓練3件、復習カード、5軸採点、PREQ最低1場面の詳細指導、根拠・出力仕様を維持。
- `analysis_prompt_modes/`：テーマ別、全国PR、旧フレーズ、旧レベル付きフレーズの判定ルールを分離。該当モードのみ送信（混在する旧・テーマ任務は両方、全国PRは専用規則優先）。
- `learning.py`：`analysis_instructions` で上記を組み立て、`export_prompt` で全入力を空白の少ないJSONとして付加する。入力の内容、発言ID、ハッシュは維持。
- `tests/test_prompt_modes.py`：モードの分離・混在・PR優先・全入力保持のテスト。
- `README.md`、`PREQ_UPDATE_20261129.md`、`CODEX_INSTRUCTIONS.md`、本書：適用手順更新。

プロンプトは手動で共通ファイルだけをコピーせず、従来どおりアプリの「ChatGPTへの指示」コピー機能を利用すること。追加API、依存関係、DB移行は不要。過去の分析は変更しない。ChatGPTの出力は従来と同じスキーマで取り込む。

## 検証
`PYTHONPATH=.:tests python -m unittest discover -s tests`：342件成功（モードテスト4件追加）。`node --check web/learning.js`：成功。既存の一部テストでSQLite接続のResourceWarningが出たが失敗なし。実際のChatGPT生成品質、トークン数、Mac実機・ブラウザ描画は未検証。短縮しても実際のモデル判定が常に同じになるとは保証しない。
