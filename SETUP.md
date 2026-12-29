# ZENVIX 2.0 — deployment setup

This release removes Puter completely. The website uses:

- **Supabase Auth + Postgres** for ZENVIX email/password accounts and cloud conversation history.
- **Cloudflare Workers AI** for hosted text generation and image generation.
- **Vercel** for the website and the optional Roblox OAuth serverless routes.

The AI runs on Cloudflare's servers, not on the visitor's phone. No OpenAI, Gemini, Groq or Puter API key is used. However, you must create your own free Supabase and Cloudflare projects and configure their public project settings once. The services have usage limits and can change their free plans.

## 1. Create the Supabase project (ZENVIX login + chat database)

**Important registration fix:** account creation depends only on the Supabase Project URL and anon/publishable key in `config.js`. The Cloudflare AI Worker URL is separate and is not required to register or sign in. If the Supabase values are still the `PASTE_...` placeholders, registration remains disabled because there is no account server to receive the request.

1. Open [Supabase](https://supabase.com/) and create a free project.
2. Open **Project Settings → API** (or **API Keys** in the newer dashboard).
3. Copy the **Project URL** and the **anon / publishable key**. These are public browser settings. Never copy the `service_role` key into the website.
4. Open **SQL Editor → New query**.
5. Open `supabase-schema.sql` from this folder, copy the whole file into the editor and run it. This creates the private conversation table and Row Level Security policies.
6. Open **Authentication → URL Configuration**. Set the Site URL to:
   `https://zenvix-ai.vercel.app`
   Add this redirect URL:
   `https://zenvix-ai.vercel.app/**`
7. Keep email/password sign-in enabled. Email confirmation may be enabled; if it is, new users must confirm their email before signing in. Configure custom SMTP later for dependable production email delivery.

## 2. Create the Cloudflare AI engine

1. Open [Cloudflare](https://dash.cloudflare.com/) and create/sign in to an account.
2. On a computer or Termux environment with Node.js, open the `worker` folder.
3. Install the deploy tool:
   `npm install`
4. Sign in to Cloudflare:
   `npx wrangler login`
5. Edit `worker/wrangler.toml`. Replace `https://YOUR-PROJECT.supabase.co` with your real Supabase Project URL. Keep `ALLOWED_ORIGIN` set to `https://zenvix-ai.vercel.app`.
6. Deploy from inside the `worker` folder:
   `npx wrangler deploy`
7. Cloudflare prints a Worker URL similar to `https://zenvix-ai-engine.YOUR-SUBDOMAIN.workers.dev`. Copy it. This is the AI backend URL.
8. Test it by opening the URL with `/health` at the end. It should return JSON containing `"ok":true`.

The Worker has an AI binding in `wrangler.toml`; it does not need an AI API key. The deployed Worker verifies Supabase access tokens before accepting chat or image-generation requests. Do not remove that check.

## 3. Connect the website to those services

1. Open `config.js` in the website root.
2. Replace the three placeholders:
   - `SUPABASE_URL`: your Supabase Project URL.
   - `SUPABASE_ANON_KEY`: your Supabase anon / publishable key (never the service-role key).
   - `AI_WORKER_URL`: your deployed Cloudflare Worker URL.
3. Keep `SITE_URL` as `https://zenvix-ai.vercel.app`.
4. Upload **all files and folders inside this ZIP** to the root of your GitHub repository. Do not upload the ZIP file itself as the website.
5. Deploy or redeploy the repository in Vercel with the domain `zenvix-ai.vercel.app`.
6. Open the website, create a ZENVIX account, confirm the email if required, then sign in and test Zen chat.

## 4. What works in this release

- Original ZENVIX sign-up and sign-in pages, email/password authentication and password reset email request.
- Zen 1.1 general assistant, Zynex 1.1 coding/engineering assistant, and Zyvex 1.1 creative assistant. Each uses a server-selected model and specialist system prompt.
- Streaming text responses from Cloudflare Workers AI.
- Image generation mode using FLUX.1 Schnell. Generated images are displayed in the current conversation; the generated image bytes are not saved in chat history.
- Text/code file attachments (up to 500 KB) included as prompt context.
- Cloud-synced conversation history, new conversations, open previous conversations, delete, export Markdown, copy code and copy responses.
- Responsive dashboard designed for desktop and mobile.
- Optional Roblox OAuth routes and creator connection modal.

## 5. Roblox OAuth (optional, separate from ZENVIX login)

Roblox connection is separate from the ZENVIX account. It requires a Roblox OAuth application, an eligible app owner and server-side environment variables. Roblox may require identity verification for app registration; do not try to bypass eligibility checks.

In Roblox Creator Dashboard, register an OAuth app and use this exact callback:
`https://zenvix-ai.vercel.app/api/roblox/callback`

Then add these variables in **Vercel → Project → Settings → Environment Variables**:

- `ROBLOX_CLIENT_ID`
- `ROBLOX_CLIENT_SECRET`
- `ROBLOX_REDIRECT_URI` = `https://zenvix-ai.vercel.app/api/roblox/callback`
- `ROBLOX_SESSION_SECRET` = a random secret of at least 32 characters

Generate a random secret in Node.js with:
`node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"`

Never paste the Client Secret or Session Secret into chat, frontend files, or GitHub. Redeploy Vercel after adding variables. If the Roblox OAuth app/scopes are not approved or eligible, Roblox login will not complete. Linking the account does not automatically edit Roblox Studio projects or publish experiences.

## 6. Troubleshooting

- **Configuration required on sign-in page:** check the three values in `config.js`; save and redeploy.
- **Sign-up email not arriving:** check spam and Supabase Auth email settings. The default email sender has low test limits; production SMTP may be needed.
- **History not syncing:** make sure `supabase-schema.sql` ran successfully and the signed-in user is authenticated.
- **AI engine unreachable:** open the Worker `/health` URL, check that `SUPABASE_URL` in `wrangler.toml` is correct, then redeploy the Worker.
- **Session verification error:** use the project's normal Supabase asymmetric JWT signing key configuration (ES256 or RS256) and do not replace the Worker verification with a disabled check.
- **AI quota/model error:** Cloudflare Workers AI has a daily free allocation. When it is exhausted, requests may fail until reset or until the account is upgraded. It is not unlimited free compute.
- **Roblox login error:** verify the OAuth callback URL character-for-character, all four Vercel variables, the registered scopes and the OAuth app's eligibility.

## Privacy and storage notes

- Supabase stores account records and conversation history in your cloud project.
- The Supabase client stores the login session in browser `sessionStorage` so it is cleared when the browser tab session ends. It is not stored in `localStorage` or IndexedDB by this app.
- Text prompts and attached text/code content are sent to Cloudflare Workers AI for inference. Generated images are returned to the browser. Review the providers' privacy and retention terms before inviting other users.
- Roblox OAuth tokens are handled by the Vercel server routes and held in an encrypted HttpOnly cookie. The browser never receives the Roblox refresh token.

## Important launch status

The source code is prepared, but this package cannot be connected to accounts that only you can create. Until you complete the Supabase and Cloudflare setup above, the live website cannot authenticate users or generate AI responses. The real Roblox OAuth round-trip also requires your own registered app credentials. Test all three modules, image generation, account recovery and Roblox consent after deployment before calling the service production-ready.


## Google sign-up and sign-in

The sign-in page includes **Continue with Google**. Supabase creates the ZENVIX user automatically on the first successful Google authorization; later visits sign the same user in. Email/password sign-in remains available.

One-time provider setup is required (OAuth cannot be enabled securely without provider credentials):

1. In Google Cloud Console, create an OAuth client of type **Web application**.
2. In Supabase, open **Authentication → Providers → Google**, enable it, and enter the Google Client ID and Client Secret.
3. Copy the Supabase callback URL shown in that provider panel into the Google OAuth client's **Authorized redirect URIs**.
4. In Supabase **Authentication → URL Configuration**, set the Site URL to `https://zenvix-ai.vercel.app` and add `https://zenvix-ai.vercel.app/**` to Redirect URLs (or add the exact site URL if the dashboard expects a URL without a wildcard).
5. Save. No Google Client Secret belongs in `config.js`, GitHub, or the browser.

The public Supabase URL and publishable/anon key still need to be set in `config.js` for ZENVIX to identify the account project. The Google Client ID/Secret are stored only in Supabase. Google login does not configure the AI Worker; AI still needs its separate Worker URL.
