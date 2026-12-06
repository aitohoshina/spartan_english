#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
PYTHON_BIN="${PYTHON_BIN:-python3.11}"
if ! command -v "$PYTHON_BIN" >/dev/null 2>&1; then echo 'Python 3.11 が必要。brew install python@3.11 portaudio ffmpeg を実行してください。'; exit 1; fi
"$PYTHON_BIN" -m venv .venv
.venv/bin/python -m pip install --upgrade pip
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m unittest discover -s tests -v
printf '\n準備完了。./start.sh で起動。音声ルーティングは README.md を参照。\n'
