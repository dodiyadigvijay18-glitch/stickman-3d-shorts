import os
import sys
import soundfile as sf
from kokoro_onnx import Kokoro

text = sys.argv[1] if len(sys.argv) > 1 else "Ek din aisa twist aaya, jisne sab kuch badal diya!"
voice = sys.argv[2] if len(sys.argv) > 2 else "hf_alpha"

os.makedirs("public", exist_ok=True)
kokoro = Kokoro("kokoro-v1.0.onnx", "voices-v1.0.bin")
samples, sr = kokoro.create(text, voice=voice, speed=1.05, lang="hi")
sf.write("public/voiceover.wav", samples, sr)
print(f"Generated public/voiceover.wav ({len(samples)/sr:.2f}s)")
