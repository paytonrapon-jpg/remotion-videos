"""Transcrit une vidéo mot par mot pour caler les sous-titres.

    python3 scripts/transcribe.py public/ma-video.mp4 src/talking/ma-video-words.json

Nécessite ffmpeg et faster-whisper (pip install faster-whisper).
"""
import json
import subprocess
import sys

import numpy as np
from faster_whisper import WhisperModel

video, out = sys.argv[1], sys.argv[2]
pcm = subprocess.run(
    ["ffmpeg", "-v", "error", "-i", video, "-ac", "1", "-ar", "16000", "-f", "s16le", "-"],
    check=True,
    capture_output=True,
).stdout
audio = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768

model = WhisperModel("small", device="cpu", compute_type="int8")
segments, _ = model.transcribe(audio, language="fr", word_timestamps=True, vad_filter=True)

words = []
for seg in segments:
    print(f"[{seg.start:6.2f}-{seg.end:6.2f}] {seg.text}")
    for w in seg.words:
        text = w.word.strip()
        # Recolle les élisions et traits d'union découpés (« n' » + « arrive », « rendez » + « -vous »).
        if words and text[:1] in "-'":
            words[-1]["word"] += text
            words[-1]["end"] = round(w.end, 2)
        else:
            words.append({"start": round(w.start, 2), "end": round(w.end, 2), "word": text})

with open(out, "w") as f:
    json.dump(words, f, ensure_ascii=False, indent=0)
print(f"{len(words)} mots -> {out}")
