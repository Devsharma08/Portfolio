Dev Sharma's single-page software engineering portfolio: https://devsharma.dev
Built with React, TypeScript, Vite, Framer Motion, and plain CSS.
Run `pnpm dev` to start the local development server.
Run `pnpm build` to type-check the project and create a production build.
Portfolio content and project details live in `src/data.ts`.

## Live digest from the n8n News Aggregator (optional)

The case study for the n8n News Aggregator shows a "Latest digest" block when `public/digest.json` exists. Nothing is shown if the file is missing or invalid, so the site works without it.

Expected shape:

```json
{
  "updatedAt": "2026-12-14T02:30:00Z",
  "items": [
    { "title": "Example story", "url": "https://example.com", "source": "hn", "category": "AI" }
  ]
}
```

Rules the component enforces: only `https://` links, titles rendered as plain text, at most six items. To publish it, add a final n8n step that writes this file to the portfolio repo with a fine-grained token limited to that repo (store the token in n8n credentials, never in the repo).
