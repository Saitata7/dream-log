# DreamLog - Project Guide

## What is this?
DreamLog is a dream visualization app. Users wake up, voice-record their dream, and AI generates beautiful surreal images of each dream scene + psychological analysis. "See your dreams as movies."

## Tech Stack
- **Framework**: Next.js 14 (App Router, TypeScript)
- **Styling**: Tailwind CSS (mobile-first PWA)
- **Database/Auth/Storage**: Supabase
- **Speech-to-Text**: Whisper API (OpenAI) or Deepgram
- **AI Analysis**: Claude API (narrative parsing + Jungian symbol mapping)
- **Image Generation**: Flux/SDXL via Replicate or fal.ai
- **Deploy**: Vercel

## Project Structure
```
src/
  app/                  # Next.js App Router pages
    (auth)/             # Auth pages (login, signup)
    (app)/              # Authenticated app pages
      dashboard/        # Dream gallery/journal
      dream/[id]/       # Individual dream view
      record/           # Dream recording page
    api/                # API routes
      dreams/           # Dream CRUD
      transcribe/       # Speech-to-text
      analyze/          # Claude analysis
      generate-images/  # Image generation
  components/           # Reusable UI components
  lib/                  # Utilities, API clients, configs
    supabase/           # Supabase client + types
    ai/                 # Claude + image gen helpers
  types/                # TypeScript type definitions
```

## Commands
- `npm run dev` - Start dev server
- `npm run build` - Production build
- `npm run lint` - ESLint

## Conventions
- Mobile-first responsive design (375px base)
- Use server components by default, 'use client' only when needed
- API routes handle all external API calls (never call from client directly)
- All images stored in Supabase Storage
- Environment variables prefixed with NEXT_PUBLIC_ for client-side only
- Use Tailwind classes, no CSS modules
- Dreamy aesthetic: deep purples, midnight blues, soft glows, blur effects
