# ZENVIX — No-login AI Workspace

A responsive, static AI workspace with three specialist modes (Zen 1.1, Zynex 1.1, Zyvex 1.1), streaming chat, a code generation panel, and image generation. It has **no signup, no login, no Google OAuth, no Supabase and no Puter dependency**.

## Important before deployment

The website frontend is static, but AI inference must run on a hosted server. This package includes a Cloudflare Worker using Workers AI. You must deploy that Worker to your own Cloudflare account and enable Workers AI before chat/image generation can work. The Worker URL is then entered once in `config.js`. There is no provider API key to paste into the website; Cloudflare handles its AI binding on the server. Free usage is limited and can change; it is not unlimited.

## Deploy the AI Worker

1. Sign in at https://dash.cloudflare.com/ and open **Workers & Pages**.
2. Create a Worker named `zenvix-ai-worker`.
3. Upload `worker/index.js` as the Worker source (or deploy the included `worker` folder with Wrangler).
4. In the Worker settings, add the **Workers AI** binding with variable name `AI`.
5. Deploy. Copy its `https://...workers.dev` URL.
6. Open the root `config.js` and replace `https://YOUR-WORKER-NAME.YOUR-SUBDOMAIN.workers.dev` with your Worker URL.
7. Upload the complete project root to GitHub and deploy the repository with Vercel. If already deployed, commit the updated files and let Vercel redeploy.

### Wrangler alternative

From inside `worker/`, run:

```bash
npx wrangler login
npx wrangler deploy
```

The included `wrangler.toml` declares the Workers AI binding. Confirm the binding exists in the Cloudflare dashboard after deployment.

## Files

- `index.html`, `style.css`, `app.js`: website
- `config.js`: one-time Worker URL setting
- `worker/index.js`: AI chat and image API
- `worker/wrangler.toml`: Cloudflare Worker configuration

## Privacy and limitations

- No user account system exists. Anyone who can open the site can use its public AI endpoint.
- Chat history is held in page memory only and is cleared when the tab refreshes or closes. It is not saved to localStorage or a database.
- Prompts and attached text are sent to your Cloudflare Worker for AI processing. Do not send passwords or sensitive information.
- The Worker currently permits cross-origin requests from any origin. For a public production deployment, restrict CORS to your actual website domain and add abuse/rate controls before sharing widely.
- Premium module names are product tiers only; there is no payment or subscription enforcement.
- This package does not claim direct Roblox Studio editing or Roblox OAuth. Those require a separately configured Roblox application and additional implementation.

## Verification

The included JavaScript is plain browser JavaScript and the Worker uses the Cloudflare Workers AI binding. Live model calls require deployment and an enabled Workers AI account; they cannot be verified from a local ZIP alone.
