# IPGuard

An IP portfolio management dashboard built with [Next.js](https://nextjs.org): track patents, trademarks, copyrights, and trade secrets with risk scoring, compliance tracking, deadlines, and licensing.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Live data APIs

The Patent Intelligence page uses two backend API routes:

- `/api/patents/search` — real USPTO patent application search via the [USPTO Open Data Portal](https://data.uspto.gov/apis/getting-started). Requires a free API key: create a MyUSPTO account, generate a key, and set it as the `USPTO_API_KEY` environment variable (in `.env.local` locally, or in your host's environment settings). Without a key the route serves labeled sample data.
- `/api/litigation/search` — real case-law search via [CourtListener](https://www.courtlistener.com/help/api/rest/) (Free Law Project). No key required.

## Deployment

Deployed on [Vercel](https://vercel.com). Set `USPTO_API_KEY` in the Vercel project's Environment Variables to enable live patent search in production.
