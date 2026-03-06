# DreamLog

**See your dreams as art.** Record your dreams, AI visualizes each scene as beautiful surreal imagery and reveals what your subconscious is telling you.

## Features

- Voice or text dream recording (Web Speech API - free, no API key)
- AI-powered dream analysis with Jungian psychology (Groq Llama 3.3 - free tier)
- Surreal dream scene image generation (Pollinations.ai - free, no API key)
- Beautiful dream journal gallery with image carousels
- Psychological analysis with symbol meanings
- Share dreams as image carousels
- Mobile-first PWA design

## Tech Stack

- **Framework**: Next.js 14 (App Router, TypeScript, Tailwind CSS)
- **Auth & Database**: Supabase (free tier)
- **Speech-to-Text**: Web Speech API (browser) / Groq Whisper / OpenAI Whisper
- **Dream Analysis**: Groq Llama 3.3 70B (free) / Claude API (paid upgrade)
- **Image Generation**: Pollinations.ai (free) / Replicate Flux (paid upgrade)

API routes auto-detect which keys are configured and use the appropriate provider.

## Quick Start

### 1. Clone and install

```bash
git clone <repo-url>
cd dream-log
npm install
```

### 2. Set up Supabase (free)

1. Create a project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run `src/lib/supabase/schema.sql`
3. Copy your project URL and anon key from Settings > API

### 3. Get a Groq API key (free)

1. Sign up at [console.groq.com](https://console.groq.com)
2. Create an API key (no credit card required)

### 4. Configure environment

```bash
cp .env.local.example .env.local
```

Fill in your Supabase URL, anon key, and Groq API key.

### 5. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Paid Upgrades (Optional)

Add these keys to `.env.local` to upgrade quality:

| Key | Upgrades | Cost |
|-----|----------|------|
| `ANTHROPIC_API_KEY` | Dream analysis (Claude instead of Llama) | ~$0.02/dream |
| `REPLICATE_API_TOKEN` | Image quality (Flux instead of Pollinations) | ~$0.03/image |
| `OPENAI_API_KEY` | Server-side speech-to-text (Whisper API) | ~$0.006/min |

## Project Structure

```
src/
  app/
    page.tsx              # Landing page
    login/                # Auth (sign in / sign up)
    dashboard/            # Dream gallery
    dream/[id]/           # Dream detail view
    record/               # Voice/text recording
    api/
      analyze/            # Dream analysis (Groq/Claude)
      generate-images/    # Image gen (Pollinations/Replicate)
      transcribe/         # Server STT (Groq/OpenAI Whisper)
  components/             # Reusable UI components
  lib/supabase/           # Supabase client, server, middleware
  types/                  # TypeScript type definitions
```

## License

MIT
