"""Builds tokenizer.json for an MMS (VITS) text-to-speech model, so Transformers.js
can read it in the browser. Meta's models ship only vocab.json and
tokenizer_config.json; this recreates the same steps as their Python tokenizer:
lower-case, drop characters the model doesn't know, trim, and put the blank
token between every character.

Usage: python make_tokenizer_json.py <model-folder>
"""
import json
import re
import sys
from pathlib import Path


def build(folder: Path) -> dict:
    vocab = json.loads((folder / 'vocab.json').read_text(encoding='utf-8'))
    cfg = json.loads((folder / 'tokenizer_config.json').read_text(encoding='utf-8'))
    added = folder / 'added_tokens.json'
    if added.exists():
        for tok, idx in json.loads(added.read_text(encoding='utf-8')).items():
            vocab.setdefault(tok, idx)
    for idx, info in (cfg.get('added_tokens_decoder') or {}).items():
        vocab.setdefault(info['content'], int(idx))

    if cfg.get('phonemize'):
        raise SystemExit('This model needs phonemization, which the browser can\'t do.')
    if cfg.get('is_uroman'):
        raise SystemExit('This model needs uroman romanisation, which the browser can\'t do.')

    pad = cfg.get('pad_token')
    if isinstance(pad, dict):
        pad = pad['content']
    unk = cfg.get('unk_token') or '<unk>'
    if isinstance(unk, dict):
        unk = unk['content']

    normalizers = []
    if cfg.get('normalize', True):
        normalizers.append({'type': 'Lowercase'})
        # Keep only single characters the model knows (removes punctuation etc.).
        chars = ''.join(sorted(k for k in vocab if len(k) == 1))
        escaped = re.sub(r'([\\\]\-\^])', r'\\\1', chars)
        normalizers.append({'type': 'Replace', 'pattern': {'Regex': f'[^{escaped}]'}, 'content': ''})
        normalizers.append({'type': 'Strip', 'strip_left': True, 'strip_right': True})
    if cfg.get('add_blank', True):
        # Put the blank (pad) token between characters and at both ends.
        normalizers.append({'type': 'Replace', 'pattern': {'Regex': '(?=.)|(?<!^)$'}, 'content': pad})

    normalizer = None if not normalizers else (normalizers[0] if len(normalizers) == 1 else {'type': 'Sequence', 'normalizers': normalizers})

    return {
        'version': '1.0',
        'truncation': None,
        'padding': None,
        'added_tokens': [
            {'id': idx, 'content': tok, 'single_word': False, 'lstrip': False, 'rstrip': False,
             'normalized': False, 'special': True}
            for tok, idx in sorted(vocab.items(), key=lambda kv: kv[1]) if tok.startswith('<') and tok.endswith('>')
        ],
        'normalizer': normalizer,
        'pre_tokenizer': {'type': 'Split', 'pattern': {'Regex': ''}, 'behavior': 'Isolated', 'invert': False},
        'post_processor': None,
        'decoder': None,
        'model': {'vocab': vocab, 'unk_token': unk},
    }


if __name__ == '__main__':
    folder = Path(sys.argv[1] if len(sys.argv) > 1 else '.')
    out = build(folder)
    (folder / 'tokenizer.json').write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding='utf-8')
    print(f'Wrote {folder / "tokenizer.json"} ({len(out["model"]["vocab"])} tokens)')
