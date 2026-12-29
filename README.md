# ZENVIX — complete website

A static-first AI workspace for GitHub + Vercel, with three specialist modules and an optional Roblox OAuth account-linking backend.

## Included

- Zen 1.1 (Free), Zynex 1.1 (Premium label), Zyvex 1.1 (Premium label).
- Puter-powered chat. Each visitor signs in to Puter from the browser; no API key is supplied by the site owner.
- Beginner coding support, engineering/Roblox Luau instructions and creative design workflows.
- Image prompt generation and image attachment support (availability depends on Puter account/model/provider support).
- HTML code preview in a sandboxed iframe, HTML download, copy, read-aloud and Markdown chat export.
- Roblox OAuth account connection, encrypted HttpOnly session cookie, status and authorized-resource listing endpoints.
- Vercel serverless API routes and setup documentation.

## Deploy to Vercel

1. Upload the contents of this folder to the root of a GitHub repository.
2. Import that repository into Vercel and deploy. No build command is required.
3. Open `https://zenvix-ai.vercel.app` after assigning that domain to the Vercel project.
4. Visitors must select **Connect AI** and authenticate with Puter before using the AI. The site owner does not need to paste an AI API key.

## AI provider and privacy notes

This website uses Puter.js as its hosted AI provider. Prompts, chat context and any attached content are sent to Puter's service for processing. Provider availability, model access, limits and any charges are controlled by Puter and may change. This is not an unlimited-free-AI guarantee. The site itself does not write conversations to localStorage or IndexedDB; chat history exists in page memory and is cleared when the page is refreshed or closed. The Roblox OAuth session uses an encrypted, HttpOnly browser cookie. The browser necessarily stores that cookie while the account is connected.

The AI model currently requested by the app is `gpt-4o-mini` through Puter. If Puter changes model availability or account requirements, requests may fail until the model setting is updated. The three modules use different system instructions; they are specialist modes, not three separately trained models. Premium labels are visual previews only: this release has no payments, subscription checks or premium access enforcement.

## Roblox OAuth setup (optional)

Roblox account connection is separate from AI sign-in. ZENVIX never asks for a Roblox password and never reads a Roblox browser session.

1. Create/register an OAuth 2.0 app in the Roblox Creator Dashboard. Follow Roblox's current eligibility, verification and app-category requirements. Do not bypass those requirements.
2. Configure the redirect URL exactly as:

   `https://zenvix-ai.vercel.app/api/roblox/callback`

3. Enable the scopes required by the app's current use. The login route requests `openid`, `profile`, `universe:read`, `universe:write`, `universe.place:read`, `universe.place:write`, and `universe-places:write`. Roblox may change supported scopes or approval requirements; use the current Creator Dashboard/API documentation if Roblox rejects a scope.
4. In Vercel → Project → Settings → Environment Variables, add:
   - `ROBLOX_CLIENT_ID`
   - `ROBLOX_CLIENT_SECRET`
   - `ROBLOX_REDIRECT_URI` = `https://zenvix-ai.vercel.app/api/roblox/callback`
   - `ROBLOX_SESSION_SECRET` = a random secret of at least 32 characters
5. Generate a session secret locally with Node.js:

   `node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"`

6. Save the variables for Production (and Preview if desired), then redeploy.
7. Open Creator Toolkit → Connect Roblox account and approve the consent screen on Roblox.

**Never commit `.env` files or share Client Secret / Session Secret in chat.** `.env.example` contains placeholders only.

## What Roblox integration does and does not do

Implemented: OAuth authorization-code flow with PKCE and state validation, server-side token exchange, encrypted HttpOnly session cookie, profile status, token refresh, authorized-resource listing attempt and disconnect/revoke attempt.

Not implemented: remote Roblox Studio control, reading/editing arbitrary scripts, publishing experiences, running Luau in a live place, creating assets, or modifying a game. OAuth permission alone does not provide those features. The resource endpoint depends on Roblox's current OAuth resource API response and scopes. A connected account is not proof that all requested operations are available.

## API routes

- `GET /api/roblox/login`
- `GET /api/roblox/callback`
- `GET /api/roblox/status`
- `GET /api/roblox/resources`
- `POST /api/roblox/disconnect`

## Local development

Use Node.js 18+ and Vercel CLI (`vercel dev`) to test serverless routes locally. For the static UI alone, any static HTTP server is sufficient, but OAuth callbacks require the serverless routes and environment variables.
