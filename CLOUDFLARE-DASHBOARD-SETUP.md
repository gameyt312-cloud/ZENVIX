# Cloudflare setup from a phone (Dashboard method)

If you do not want to use a terminal, you can create the Worker in Cloudflare's website:

1. Sign in to [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Open **Workers & Pages** and choose **Create** → **Worker**.
3. Give it the name `zenvix-ai-engine` and deploy the starter Worker.
4. Open the Worker and choose **Edit code**.
5. Replace the starter code with the complete contents of `worker-dashboard.js`, then save and deploy.
6. Open the Worker **Settings → Bindings**. Add a **Workers AI** binding named exactly `AI`.
7. Open **Settings → Variables and Secrets**. Add these text variables:
   - `SUPABASE_URL` = your Supabase project URL, such as `https://project-ref.supabase.co`
   - `ALLOWED_ORIGIN` = `https://zenvix-ai.vercel.app`
8. Save and deploy again.
9. Copy the Worker URL shown by Cloudflare, such as `https://zenvix-ai-engine.account-name.workers.dev`.
10. Put that URL into `AI_WORKER_URL` in the website's `config.js`.
11. Test `https://YOUR-WORKER-URL/health`. It should return `ok: true`.

Do not paste a Cloudflare API token into the website. The AI binding lets the Worker call Workers AI without exposing a provider token to users.
