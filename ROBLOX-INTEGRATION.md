# Roblox creator connection

ZENVIX uses Roblox OAuth as an optional, separate account connection. It does not request or store a Roblox password. The server routes handle the authorization code exchange and keep tokens in an encrypted HttpOnly cookie.

Callback URL:
`https://zenvix-ai.vercel.app/api/roblox/callback`

Configure the Roblox OAuth app in the Creator Dashboard and add the following Vercel environment variables:

- `ROBLOX_CLIENT_ID`
- `ROBLOX_CLIENT_SECRET`
- `ROBLOX_REDIRECT_URI=https://zenvix-ai.vercel.app/api/roblox/callback`
- `ROBLOX_SESSION_SECRET` (random, at least 32 characters)

The OAuth app owner must meet Roblox's eligibility and identity-verification requirements. Do not bypass them. After setting the variables, redeploy Vercel. Account connection only reveals the resources Roblox authorizes; it does not provide a remote Roblox Studio editor or automatic publishing workflow.
