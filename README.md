# sclosr website
Static multi-page marketing site with a Vercel serverless lead endpoint.

## Pages
- / (home)
- /services
- /process
- /about
- /contact
- /close-more (paid traffic landing page)

## Deploy
Connected to Vercel. Pushes to main deploy to production.

## Lead form
Set LEAD_WEBHOOK_URL in the Vercel project environment variables to your CRM or automation webhook. Without it, the endpoint deliberately rejects submissions and the form shows a setup message. No lead is silently discarded.
