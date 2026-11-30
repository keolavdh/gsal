// Runs the Samoan voice model off the main thread so the app stays responsive.
import { pipeline, env } from '../vendor/transformers.js';

env.allowLocalModels = false;
env.useBrowserCache = true;
// Use the speech engine shipped with GSAL instead of a third-party CDN.
const onnx = env.backends?.onnx;
if (onnx?.wasm) {
  onnx.wasm.wasmPaths = {
    mjs: new URL('../vendor/ort/ort-wasm-simd-threaded.mjs', import.meta.url).href,
    wasm: new URL('../vendor/ort/ort-wasm-simd-threaded.wasm', import.meta.url).href,
  };
  onnx.wasm.numThreads = 1;
}

let tts = null;
let loading = null;

async function load(model) {
  if (tts) return tts;
  if (!loading) {
    loading = pipeline('text-to-speech', model, {
      dtype: 'fp32', // smaller versions of this model produce noise
      device: 'wasm',
      progress_callback: (p) => self.postMessage({ type: 'progress', p }),
    }).then((t) => { tts = t; return t; })
      .catch((e) => { loading = null; throw e; });
  }
  return loading;
}

self.onmessage = async ({ data }) => {
  const { id, type } = data;
  try {
    if (type === 'load') {
      await load(data.model);
      self.postMessage({ id, type: 'ready' });
    } else if (type === 'speak') {
      const t = await load(data.model);
      const out = await t(data.text);
      const audio = out.audio ?? out.data;
      const rate = out.sampling_rate ?? out.samplingRate ?? 16000;
      const copy = new Float32Array(audio);
      self.postMessage({ id, type: 'audio', audio: copy, rate }, [copy.buffer]);
    }
  } catch (e) {
    self.postMessage({ id, type: 'error', message: String(e?.message || e) });
  }
};
