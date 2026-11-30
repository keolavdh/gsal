// GSAL settings.
//
// PROXY_URL: leave empty to load text straight from churchofjesuschrist.org.
// If your browser is blocked from doing that, set up the free Cloudflare Worker in
// optional/cloudflare-worker.js and paste its address here, for example
//   export const PROXY_URL = 'https://gsal-proxy.yourname.workers.dev';
export const PROXY_URL = 'https://gsal-proxy.keolavdh.workers.dev/';

// VOICE_MODEL: the Hugging Face repo with the browser-ready Samoan voice, made by
// the "Convert Samoan voice" GitHub Action (see the README), for example
//   export const VOICE_MODEL = 'your-hf-name/gsal-voice-smo';
// Leave empty to hide the voice option.
export const VOICE_MODEL = 'keolavdh/gsal-voice-smo';
