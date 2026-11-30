"""Arranges Optimum's ONNX export the way Transformers.js expects:

  model/
    config.json, vocab.json, tokenizer_config.json, tokenizer.json, ...
    onnx/model.onnx
    README.md  (licence and credit)

Usage: python arrange.py <optimum-output-folder> <model-folder> <source-model-id>
"""
import shutil
import sys
from pathlib import Path

from make_tokenizer_json import build
import json

src, dst, base = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3]
(dst / 'onnx').mkdir(parents=True, exist_ok=True)

for name in ['config.json', 'vocab.json', 'tokenizer_config.json', 'special_tokens_map.json', 'added_tokens.json']:
    if (src / name).exists():
        shutil.copy(src / name, dst / name)

onnx_files = sorted(src.glob('*.onnx'))
if not onnx_files:
    raise SystemExit('No .onnx file found in the export folder.')
shutil.copy(onnx_files[0], dst / 'onnx' / 'model.onnx')
for extra in src.glob('*.onnx_data'):
    shutil.copy(extra, dst / 'onnx' / extra.name)

(dst / 'tokenizer.json').write_text(json.dumps(build(dst), ensure_ascii=False, indent=2), encoding='utf-8')

size_mb = (dst / 'onnx' / 'model.onnx').stat().st_size / 1e6
(dst / 'README.md').write_text(f"""---
license: cc-by-nc-4.0
base_model: {base}
library_name: transformers.js
pipeline_tag: text-to-speech
tags:
- mms
- vits
- onnx
---

# {base.split('/')[-1]} — ONNX for Transformers.js

A browser-ready (ONNX) copy of [{base}](https://huggingface.co/{base}), made for
GSAL, a personal Samoan study app. Weights are unchanged (fp32, {size_mb:.0f} MB);
only the file format differs.

**Credit:** Massively Multilingual Speech (MMS) by Meta AI —
Pratap et al., *Scaling Speech Technology to 1,000+ Languages* (2023), arXiv:2305.13516.

**Licence:** CC BY-NC 4.0, the same as the original model. Non-commercial use only.
""", encoding='utf-8')

print(f'Arranged model in {dst} (model.onnx {size_mb:.0f} MB)')
