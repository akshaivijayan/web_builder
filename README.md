# PromptSite

PromptSite is an AI landing-page builder built with Next.js 14 (App Router), React, Tailwind CSS, TypeScript, and Zustand.

Users can:
- Generate landing page layouts from prompts
- Edit sections with AI
- Regenerate sections/pages/design system
- Preview generated websites
- Export code

## Tech Stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- TypeScript
- Zustand
- Framer Motion
- Embla Carousel
- Mistral API (for AI generation)

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Create env file:

```bash
cp .env.example .env.local
```

Set at least:

```env
MISTRAL_API_KEY=your_real_mistral_api_key
MISTRAL_MODEL=mistral-small-latest
```

3. Run dev server:

```bash
npm run dev
```

App runs at:
- `http://localhost:3000`

## Production Run

```bash
npm run build
npm run start -- --hostname 0.0.0.0 --port 3000
```

## Deploy to Render

This repo includes a `render.yaml` Blueprint.

### Option A: Blueprint (Recommended)

1. Push this repo to GitHub.
2. In Render, click **New +** -> **Blueprint**.
3. Select this GitHub repo.
4. Render reads `render.yaml` and creates the web service.
5. Set secret env var:
   - `MISTRAL_API_KEY`
6. Deploy.

### Option B: Manual Web Service

In Render:

- Environment: `Node`
- Build Command: `npm ci && npm run build`
- Start Command: `npm run start -- --hostname 0.0.0.0 --port $PORT`
- Node version: `20`
- Env vars:
  - `MISTRAL_API_KEY` (required)
  - `MISTRAL_MODEL` = `mistral-small-latest`

## GitHub Remote

Configured remote:

```bash
git remote add origin https://github.com/akshaivijayan/web_builder.git
```

If remote already exists:

```bash
git remote set-url origin https://github.com/akshaivijayan/web_builder.git
```

## License

Private/internal use unless you choose to add a license.
