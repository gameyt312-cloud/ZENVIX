# ZENVIX 2.0

A complete, mobile-responsive AI workspace for GitHub + Vercel, with a separate Supabase account system and Cloudflare Workers AI backend. Puter has been removed.

**Read `SETUP.md` first.** The site needs your Supabase project URL + public anon key and the URL of your deployed Cloudflare Worker. The AI Worker uses Cloudflare's AI binding and does not require a third-party model API key.

## Modules
- Zen 1.1 — general learning, writing, planning and everyday coding.
- Zynex 1.1 — software engineering, debugging, architecture and Roblox Luau.
- Zyvex 1.1 — game design, product concepts, UI/UX and creative work.

## Stack
- Static frontend: HTML, CSS and browser JavaScript modules.
- Accounts + cloud history: Supabase Auth and Postgres with Row Level Security.
- Inference: Cloudflare Workers AI.
- Hosting: Vercel.
- Optional Roblox OAuth: Vercel serverless routes in `api/roblox/`.

No model API keys are required, but the owner must create and configure the Supabase and Cloudflare projects. Free usage is limited; it is not unlimited compute.
