#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
if [[ ! -x .venv/bin/python ]]; then echo './setup.sh を先に実行'; exit 1; fi
# Optional local configuration.  .env is ignored by Git and must never be logged.
if [[ -f .env ]]; then
  set -a
  # shellcheck disable=SC1091
  . ./.env
  set +a
fi
# 本版はローカル文字起こしと手動JSON分析のみ。APIキーの取得は不要。
exec .venv/bin/python app.py "$@"
