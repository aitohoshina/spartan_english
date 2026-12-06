"""Local-only conversation recordings. Video files never enter analysis/export packets."""
import json
import math
import os
import re
import shutil
import subprocess
import threading
import time
import sys
from pathlib import Path

RETENTION = 7 * 86400
MAX_BYTES = 300 * 1024 * 1024
MIN_FREE = 512 * 1024 * 1024
SID = re.compile(r'(?:chat|pr)-[0-9a-f]{16}\Z')


class Recordings:
    def __init__(self, root):
        self.root = Path(root)
        self.root.mkdir(parents=True, exist_ok=True)
        self.lock = threading.RLock()
        self.cleanup()

    def paths(self, sid):
        if not isinstance(sid, str) or not SID.fullmatch(sid):
            raise ValueError('録画の会話IDが不正です')
        return tuple(self.root / (sid + suffix) for suffix in ('.webm', '.json', '.upload', '.remux'))

    def cleanup(self, now=None):
        now = time.time() if now is None else now
        with self.lock:
            for p in self.root.iterdir():
                if p.suffix not in ('.webm', '.json', '.upload', '.remux') or not SID.fullmatch(p.stem):
                    continue
                try:
                    if p.suffix in ('.upload', '.remux'):
                        # An interrupted upload/remux must not persist indefinitely.
                        if now - p.stat().st_mtime > 86400:
                            p.unlink(missing_ok=True)
                    else:
                        video, meta, _, _ = self.paths(p.stem)
                        try:
                            record = json.loads(meta.read_text())
                            if record.get('keep') is True and video.is_file():
                                continue
                            expires = float(record['expires_at'])
                        except (OSError, ValueError, KeyError, TypeError):
                            expires = p.stat().st_mtime + RETENTION
                        if expires <= now:
                            video.unlink(missing_ok=True)
                            meta.unlink(missing_ok=True)
                except FileNotFoundError:
                    pass

    def info(self, sid):
        video, meta, _, _ = self.paths(sid)
        with self.lock:
            try:
                result = json.loads(meta.read_text())
                if result.get('keep') is not True and result['expires_at'] <= time.time():
                    video.unlink(missing_ok=True)
                    meta.unlink(missing_ok=True)
                    return None
                if not video.is_file():
                    return None
                return result
            except (OSError, ValueError, KeyError, TypeError):
                return None

    def save(self, sid, stream, length, started_at, ended_at):
        video, meta, upload, remux = self.paths(sid)
        if not 0 < length <= MAX_BYTES:
            raise ValueError('録画は300MB以下にしてください')
        if not math.isfinite(started_at) or not math.isfinite(ended_at) or started_at > ended_at + 2:
            raise ValueError('録画の時刻が不正です')
        if ended_at + RETENTION <= time.time():
            raise ValueError('録画の保存期限を過ぎています')
        if not shutil.which('ffmpeg') or not shutil.which('ffprobe'):
            raise ValueError('録画の保存には ffmpeg が必要です（brew install ffmpeg）')
        with self.lock:
            if self.info(sid):
                raise ValueError('録画はすでに保存済みです')
            if shutil.disk_usage(self.root).free < MIN_FREE + length * 2:
                raise ValueError('録画を保存する空き容量が不足しています')
            try:
                remaining = length
                with upload.open('wb') as out:
                    while remaining:
                        chunk = stream.read(min(1024 * 1024, remaining))
                        if not chunk:
                            raise ValueError('録画データが途中で切れました')
                        out.write(chunk)
                        remaining -= len(chunk)
                # MediaRecorder WebM often has no duration or seek index. Remux
                # without re-encoding to create seekable local video.
                subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', str(upload), '-map', '0:v:0', '-map', '0:a:0', '-c', 'copy', '-f', 'webm', str(remux)], check=True, timeout=90, capture_output=True)
                raw = subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'json', str(remux)], timeout=15)
                duration = float(json.loads(raw)['format']['duration'])
                if not math.isfinite(duration) or duration <= 0:
                    raise ValueError('録画の長さを取得できません')
                result = {'started_at': started_at, 'duration': duration, 'expires_at': ended_at + RETENTION, 'bytes': remux.stat().st_size}
                os.replace(remux, video)
                meta.write_text(json.dumps(result), encoding='utf-8')
                return result
            except (subprocess.SubprocessError, OSError, KeyError, ValueError) as exc:
                video.unlink(missing_ok=True)
                meta.unlink(missing_ok=True)
                raise ValueError('録画保存失敗: ' + str(exc)[:240]) from exc
            finally:
                upload.unlink(missing_ok=True)
                remux.unlink(missing_ok=True)

    def set_keep(self, sid, keep):
        if type(keep) is not bool:
            raise ValueError('保存指定が不正です')
        video, meta, _, _ = self.paths(sid)
        with self.lock:
            result = self.info(sid)
            if not result:
                raise ValueError('録画なし／保存期限切れ')
            result['keep'] = keep
            # Do not extend the original retention window when unpinning.
            temporary = meta.with_suffix('.json.tmp')
            try:
                temporary.write_text(json.dumps(result), encoding='utf-8')
                os.replace(temporary, meta)
            finally:
                temporary.unlink(missing_ok=True)
            return self.info(sid)

    def reveal(self, sid):
        with self.lock:
            if not self.info(sid):
                raise ValueError('録画なし／保存期限切れ')
            if sys.platform != 'darwin':
                raise ValueError('Finder表示はMac専用です')
            video = self.paths(sid)[0].resolve()
            if video.parent != self.root.resolve():
                raise ValueError('録画パスが不正です')
            subprocess.run(['/usr/bin/open', '-R', str(video)], check=True, timeout=10, capture_output=True)

    def open_video(self, sid):
        with self.lock:
            if not self.info(sid):
                return None
            return self.paths(sid)[0].open('rb')


def byte_range(value, size):
    """Single HTTP byte range for native seeking; reject malformed requests."""
    if not value:
        return 0, size - 1, False
    m = re.fullmatch(r'bytes=(\d*)-(\d*)', value)
    if not m or not (m[1] or m[2]) or size <= 0:
        raise ValueError('invalid range')
    if not m[1]:
        count = int(m[2])
        if count <= 0:
            raise ValueError('invalid range')
        return max(0, size - count), size - 1, True
    start = int(m[1]); end = min(size - 1, int(m[2])) if m[2] else size - 1
    if start >= size or end < start:
        raise ValueError('invalid range')
    return start, end, True
