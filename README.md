# My Assistant — free AI assistant app for Android

A single-screen assistant app for your own phone.

- Text chat with a free AI model (Cloudflare Workers AI)
- Talk to it: record your voice, it writes the words (Whisper)
- Hear answers: phone voice first, then Cloudflare voice (Aura-2)
- Send photos and text files
- Study buttons: Explain, Summary, Quiz
- Chat history stays on the phone
- No server, no account in the app, no payment

## Part 1 — Get your free Cloudflare key

1. Make a free account at https://dash.cloudflare.com/sign-up (no card needed).
2. Open **Workers & Pages** (or **AI → Workers AI**) and copy your **Account ID**.
   It is shown on the Workers AI page and in the URL: `dash.cloudflare.com/<ACCOUNT_ID>/...`.
3. Go to **My Profile → API Tokens → Create Token**.
   Use the template **Workers AI** (permission: Workers AI → Read/Edit). Create it and copy the token.
4. Keep both values. You will type them into the app later. They stay on your phone.

Free plan: 10,000 Neurons (AI units) each day, reset at 00:00 UTC. No card, no charge.

## Part 2 — Build the APK with GitHub (free)

1. Make a free account at https://github.com and create a new **public** repository (for example `my-assistant`), without a README.
2. Push this project folder to the `main` branch of that repository.
3. Open the repository → **Actions** tab → workflow **Build Android APK**. It starts by itself after the push.
4. When it turns green, open **Releases** (right side of the repo page) and download **`app-debug.apk`** from the newest release.
5. Send the APK to your Android phone (or open the release page on your phone) and tap the file to install.
   Android asks you to allow **"Install unknown apps"** for your browser or file manager. Allow it, then tap Install.

## Part 3 — Set up the app

1. Open the app. The Settings screen opens by itself.
2. Paste your **Account ID** and **API token**.
3. Tap **Test connection**. You should see: "Works! The model replied: OK".
4. Tap **Save**. Now ask anything.

## Notes

- Models: the default `@cf/google/gemma-4-26b-a4b-it` is cheap, smart and can see photos.
  You can type another model ID in Settings, for example `@cf/openai/gpt-oss-120b` (text) or `@cf/qwen/qwen3.8-27b` (photos, costs more units).
- Voice output uses the phone's built-in voice first (free). If the phone voice does not start, the app uses Cloudflare Aura-2 (English) with a short cut of the answer to save units.
- Voice input costs units too. Very long recordings are not needed; the app stops at 60 seconds.
- Your key and chat history are stored only on the phone. Requests go only to Cloudflare.
- If the daily free limit is used up, the app says so. It resets at 00:00 UTC.

## Project layout

- `www/` — the app screen (`index.html`, `style.css`, `app.js`)
- `capacitor.config.json` — wraps the web app into an Android app (native HTTP is on, so no CORS problem)
- `.github/workflows/build-apk.yml` — builds the APK in GitHub's cloud and puts it in Releases
- `scripts/android-permissions.mjs` — adds the microphone permissions to the Android manifest during the build
