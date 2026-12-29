# Roblox OAuth integration notes

Official callback URL for this deployment:

`https://zenvix-ai.vercel.app/api/roblox/callback`

## Security design

- Authorization code flow with PKCE (S256) and a random state value.
- OAuth state and verifier are stored briefly in an encrypted HttpOnly cookie.
- Access and refresh tokens are stored only in an encrypted HttpOnly cookie; tokens are not returned to browser JavaScript.
- AES-256-GCM encryption key is derived from `ROBLOX_SESSION_SECRET`.
- Cookies use `SameSite=Lax`, `HttpOnly`, and `Secure` in production.
- Disconnect clears the local session and attempts provider token revocation.

## Required Vercel variables

`ROBLOX_CLIENT_ID`, `ROBLOX_CLIENT_SECRET`, `ROBLOX_REDIRECT_URI`, `ROBLOX_SESSION_SECRET`.

Do not put secrets in `app.js`, `index.html`, `config.json`, or GitHub. The `.env.example` file is safe to commit because it contains placeholders only.

## Current capability boundary

The integration links the Roblox account and attempts to list OAuth-authorized resources. It is not a remote Roblox Studio editor or publisher. Additional Roblox APIs, scopes, app approval and server-side operations would need to be designed and implemented separately, subject to Roblox's current platform rules.
