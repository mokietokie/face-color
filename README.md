# MoodTone Personal Color

MoodTone is a webcam-based personal color web app built with Next.js. Users take a guided portrait photo, receive an AI-assisted personal color analysis, and view a shareable result page with season type, palette, styling notes, and gift recommendations.

## Features

- Guided webcam capture page with face and shoulder framing
- Local image quality checks before analysis
- AI-assisted personal color diagnosis through the OpenAI API
- Animated analysis progress page with color draping feedback
- Result page with personal color type, confidence score, recommended palette, makeup/fashion notes, and gift suggestions
- Optional original-photo inclusion for the result card
- Vercel-ready deployment setup

## Tech Stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- OpenAI API
- Vercel

## Project Structure

```text
app/
  page.tsx                    Home page
  camera/page.tsx             Webcam capture UI
  analyzing/page.tsx          Analysis progress experience
  result/[analysisId]/page.tsx Result route
  api/analyze/route.ts        AI analysis endpoint
  api/render-portrait/route.ts Portrait rendering endpoint

components/
  AppHeader.tsx
  ResultPage.tsx
  ReportCard.tsx
  FigmaPaletteBoard.tsx

lib/
  color-types.ts
  image-quality.ts
  session.ts
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the local development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Environment Variables

Create a local `.env` file in the project root:

```env
OPENAI_API_KEY=
OPENAI_VISION_MODEL=gpt-5.4-mini
OPENAI_PREMIUM_VISION_MODEL=gpt-5.5
OPENAI_IMAGE_MODEL=gpt-image-2
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_ENABLE_AI_PORTRAIT=true
IMAGE_RETENTION_MODE=none
```

Never commit real API keys or secrets.

## Available Scripts

```bash
npm run dev
```

Starts the local development server.

```bash
npm run build
```

Creates a production build and checks TypeScript validity.

```bash
npm run start
```

Starts the production server after a successful build.

```bash
npm run lint
```

Runs the configured lint command. In this project, `next lint` may prompt for ESLint setup because it is deprecated in newer Next.js versions.

## Typical Git Workflow

Create a branch for each change:

```bash
git switch main
git pull --ff-only origin main
git switch -c feature/my-change
```

Commit the change:

```bash
git add .
git commit -m "Describe the change"
```

Push the branch:

```bash
git push -u origin feature/my-change
```

Open a pull request on GitHub, review the diff, merge it into `main`, then update local `main`:

```bash
git switch main
git pull --ff-only origin main
```

## Deployment

The project is connected to Vercel. When a pull request is opened, Vercel can create a preview deployment. When the pull request is merged into `main`, Vercel automatically creates a production deployment from the latest `main` commit.

## Notes

- Camera access requires browser permission.
- The captured photo is used for analysis and optional result-card display.
- Real secrets belong in local `.env` files or Vercel environment variables, not in Git.
