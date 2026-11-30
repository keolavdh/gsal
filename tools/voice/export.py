"""Exports an MMS (VITS) voice to ONNX with Optimum.

Optimum's built-in check compares the converted model's output with the original's
and requires the lengths to match exactly. VITS adds a little randomness to how long
each sound lasts (that's what makes it sound natural), so two runs never match and
the check always fails. We skip it here; check_voice.py tests the result instead.

Usage: python export.py <model-id> <output-folder>
"""
import sys

from optimum.exporters.onnx import main_export

main_export(
    model_name_or_path=sys.argv[1],
    output=sys.argv[2],
    task='text-to-audio',
    do_validation=False,
)
print(f'Exported {sys.argv[1]} to {sys.argv[2]}')
