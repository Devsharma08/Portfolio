# Dev Sharma — Software Engineering Portfolio

Single-page software engineering portfolio: https://devsharma.dev

Built with React, TypeScript, Vite, Framer Motion, and plain CSS.

## Tech stack

- React 18, TypeScript
- Vite
- Framer Motion
- Plain CSS (no CSS framework)

## Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start the local development server |
| `pnpm build` | Type-check the project and create a production build |
| `pnpm preview` | Preview the production build locally |

## Project structure

```
src/data.ts        # Portfolio content and project details
src/components/    # React components
src/styles/        # Plain CSS styles
public/            # Static assets (project previews, resume, fonts)
scripts/           # Activity digest fetch script
```

Portfolio content (projects, experience, education, skills, socials) lives in `src/data.ts`.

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

## License

Private repository — do not redistribute.
