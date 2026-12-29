# ZENVIX setup (no accounts)

1. Deploy `worker/index.js` to Cloudflare Workers.
2. Add a Workers AI binding named `AI` to the Worker.
3. Copy the deployed Worker URL.
4. Replace `WORKER_URL` in `config.js` with that URL.
5. Upload all files in this folder (including the `worker` folder) to your GitHub repository root.
6. Deploy/redeploy the repository on Vercel.
7. Open the website. There is no signup or login screen.

If the AI says it is not connected, `config.js` still contains the example Worker URL or the Worker has not been deployed. If chat errors after connecting, check the Worker deployment, Workers AI binding, and Cloudflare AI usage limits.
