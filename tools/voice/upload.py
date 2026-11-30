"""Uploads the browser-ready voice to your Hugging Face account.

Needs the HF_TOKEN environment variable (a Hugging Face token with write access).
Usage: python upload.py <model-folder> <your-name/repo-name>
"""
import os
import sys

from huggingface_hub import HfApi

folder, repo = sys.argv[1], sys.argv[2].strip()
token = os.environ.get('HF_TOKEN')
if not token:
    raise SystemExit('HF_TOKEN is missing. Add it under Settings → Secrets and variables → Actions in your GitHub repository.')
if '/' not in repo:
    raise SystemExit('The Hugging Face repo must look like your-name/repo-name.')

api = HfApi(token=token)
api.create_repo(repo, repo_type='model', exist_ok=True, private=False)
api.upload_folder(folder_path=folder, repo_id=repo, repo_type='model',
                  commit_message='Upload browser-ready Samoan voice for GSAL')
print(f'Uploaded to https://huggingface.co/{repo}')
print(f"Now set VOICE_MODEL = '{repo}' in config.js")
