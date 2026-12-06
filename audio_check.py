#!/usr/bin/env python3
"""Non-persistent, non-transcribing input check for SPARTAN ENGLISH."""
import argparse
import threading
import time

import numpy as np
import sounddevice as sd


def find_device(name):
    for index, device in enumerate(sd.query_devices()):
        if device["max_input_channels"] > 0 and name.lower() in device["name"].lower():
            return index, device
    raise RuntimeError(f"入力デバイスが見つかりません: {name}")


def main():
    parser = argparse.ArgumentParser(description="Check microphone and BlackHole levels without recording.")
    parser.add_argument("--seconds", type=int, default=20)
    parser.add_argument("--mic", default="Shure MV7+")
    parser.add_argument("--partner", default="BlackHole 2ch")
    args = parser.parse_args()
    levels = {"SELF": 0.0, "PARTNER": 0.0}
    lock = threading.Lock()

    def stream(role, query):
        index, device = find_device(query)
        rate = int(device["default_samplerate"])
        channels = 1 if role == "SELF" else min(2, int(device["max_input_channels"]))

        def callback(indata, frames, timing, status):
            del frames, timing
            if status:
                print(f"{role} device status: {status}", flush=True)
            rms = float(np.sqrt(np.mean(indata.astype(np.float32) ** 2)))
            with lock:
                levels[role] = rms

        return sd.InputStream(device=index, samplerate=rate, channels=channels, dtype="float32", callback=callback), device["name"]

    self_stream, self_name = stream("SELF", args.mic)
    partner_stream, partner_name = stream("PARTNER", args.partner)
    print(f"SELF={self_name}; PARTNER={partner_name}")
    print("20秒間、Shureに話しかけながらPCで英語音声を再生してください。保存・文字起こし・送信は行いません。")
    with self_stream, partner_stream:
        self_stream.start()
        partner_stream.start()
        until = time.monotonic() + args.seconds
        peak = {"SELF": 0.0, "PARTNER": 0.0}
        while time.monotonic() < until:
            time.sleep(0.5)
            with lock:
                current = levels.copy()
            for role in peak:
                peak[role] = max(peak[role], current[role])
            print("SELF={:.5f} PARTNER={:.5f}".format(current["SELF"], current["PARTNER"]), flush=True)
    print("RESULT SELF_peak={:.5f} PARTNER_peak={:.5f}".format(peak["SELF"], peak["PARTNER"]))
    if peak["SELF"] < 0.008 or peak["PARTNER"] < 0.008:
        raise SystemExit("入力が閾値0.008未満です。音量またはルーティングを確認してください。")
    print("PASS: 両入力が閾値を超えました。")


if __name__ == "__main__":
    main()
