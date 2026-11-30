"""Checks the converted voice really speaks, and saves sample recordings.

For each sample sentence it writes two WAV files:
  browser-N.wav  — the converted (ONNX) model with the browser tokenizer, as GSAL will use it
  original-N.wav — Meta's original PyTorch model, for comparison (if PyTorch is installed)

Play them to a Samoan speaker before switching the voice on in GSAL.

Usage: python check_voice.py <model-folder> <samples-folder> [<original-model-id>]
"""
import json
import sys
import wave
from pathlib import Path

import numpy as np
import onnxruntime as ort
from tokenizers import Tokenizer

model_dir, out_dir = Path(sys.argv[1]), Path(sys.argv[2])
original = sys.argv[3] if len(sys.argv) > 3 else None
out_dir.mkdir(parents=True, exist_ok=True)

SAMPLES = [
    'Ioe',
    'Talofa lava',
    'O ā mai oe?',
    "Fa'afetai tele lava",
    'Tōfā soifua',
    "Ou te fia a'oa'o le gagana Sāmoa.",
    'O le aso lelei lenei mo le aiga atoa.',
    "Sa matou tatalo faatasi i le taeao, ona matou savavali ai lea i le malumalu ma o matou matua, "
    "ma sa matou faitau faatasi i le Tusi Paia i le afiafi.",
]

rate = json.loads((model_dir / 'config.json').read_text()).get('sampling_rate', 16000)
tok = Tokenizer.from_file(str(model_dir / 'tokenizer.json'))
sess = ort.InferenceSession(str(model_dir / 'onnx' / 'model.onnx'), providers=['CPUExecutionProvider'])


def save(path, audio):
    audio = np.clip(np.asarray(audio, dtype=np.float32).reshape(-1), -1, 1)
    with wave.open(str(path), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(rate)
        w.writeframes((audio * 32767).astype('<i2').tobytes())


problems = []
lines = []
for i, text in enumerate(SAMPLES, 1):
    ids = np.array([tok.encode(text.replace('’', "'")).ids], dtype=np.int64)
    out = sess.run(None, {'input_ids': ids, 'attention_mask': np.ones_like(ids)})
    names = [o.name for o in sess.get_outputs()]
    audio = out[names.index('waveform')] if 'waveform' in names else out[0]
    seconds = audio.size / rate
    rms = float(np.sqrt(np.mean(np.square(audio))))
    save(out_dir / f'browser-{i}.wav', audio)
    lines.append(f'{i}. {text}  —  {seconds:.1f}s, loudness {rms:.3f}')
    if seconds < 0.1 or rms < 0.005:
        problems.append(f'Sample {i} is silent or too short.')

if original:
    try:
        import torch
        from transformers import AutoTokenizer, VitsModel
        model = VitsModel.from_pretrained(original)
        hf_tok = AutoTokenizer.from_pretrained(original)
        for i, text in enumerate(SAMPLES, 1):
            with torch.no_grad():
                wav = model(**hf_tok(text, return_tensors='pt')).waveform
            save(out_dir / f'original-{i}.wav', wav.numpy())
    except Exception as e:  # comparison is a bonus, not required
        lines.append(f'(Could not make the original-model comparison: {e})')

(out_dir / 'samples.txt').write_text('\n'.join(lines) + '\n', encoding='utf-8')
print('\n'.join(lines))
if problems:
    raise SystemExit('\n'.join(problems))
print('Voice check passed.')
