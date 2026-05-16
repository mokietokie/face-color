# MoodTone Personal Color

MoodTone is a webcam-based personal color web app. It captures a user photo locally, runs an AI-assisted personal color analysis, shows a color-draping progress experience, and renders a shareable result page with palette and gift recommendations.

## Tech Stack

- Next.js 15
- TypeScript
- Tailwind CSS
- Framer Motion
- OpenAI API for vision analysis
- Vercel deployment target

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

Create a local `.env` file:

```env
OPENAI_API_KEY=
OPENAI_VISION_MODEL=gpt-5.4-mini
OPENAI_PREMIUM_VISION_MODEL=gpt-5.5
OPENAI_IMAGE_MODEL=gpt-image-2
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_ENABLE_AI_PORTRAIT=true
IMAGE_RETENTION_MODE=none
```

Do not commit real secrets.
