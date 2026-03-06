# DreamLog - Product Requirements Document

## Vision
Wake up. Record your dream. See it as beautiful surreal art. Understand what your subconscious is telling you.

## Problem
- 95% of people find dreams fascinating but forget them within minutes
- Dream journals are one of the most attempted and abandoned habits
- No way to visualize or understand what your subconscious is telling you
- Text-only dream journals feel lifeless and don't capture the visual nature of dreams

## Solution
Voice-record your dream -> AI generates beautiful surreal images of each dream scene + psychological analysis connecting symbols to your life context.

## Target Users
- Dream journalers (existing habit, better tool)
- Psychology/self-improvement enthusiasts
- Creative/artistic types who want dream inspiration
- Anyone curious about their subconscious

## V1 Features (MVP - 5-6 weeks)

### Core Flow
1. **Record** - Tap record, describe your dream by voice (or type)
2. **Transcribe** - Whisper API converts speech to text
3. **Parse** - Claude extracts dream scenes, symbols, emotions, characters
4. **Visualize** - Generate 3-5 surreal dream images per dream (Flux/SDXL)
5. **Analyze** - Claude provides Jungian psychological analysis
6. **Gallery** - Beautiful scrollable dream journal with images
7. **Share** - Export image carousel for Instagram Stories

### Feature Details

#### Dream Recording
- Large, inviting record button (morning-friendly UI)
- Voice recording with waveform visualization
- Manual text input as fallback
- Prompt hints: "What did you see? How did it feel? Who was there?"

#### AI Processing Pipeline
- Speech-to-text (Whisper API / Deepgram)
- Scene extraction: Claude parses narrative into 3-5 distinct visual scenes
- For each scene, generate a detailed image prompt
- Image generation: Flux/SDXL with dreamlike aesthetic (soft focus, surreal colors, ethereal lighting)
- Psychological analysis: Jungian symbol mapping, emotional themes, recurring pattern notes

#### Dream Gallery
- Reverse-chronological feed of dreams
- Each dream card shows: date, title (AI-generated), hero image, mood/emotion tags
- Tap to expand: full image carousel, transcript, analysis
- Search/filter by emotion, symbol, date range

#### Sharing
- Generate Instagram Story-sized image carousel
- Shareable link to dream visualization
- "My AI Dream" watermark for viral branding

### Explicitly NOT in V1
- Video generation (future premium feature)
- Dream pattern tracking over time
- Social features / community
- Lucid dreaming tools
- Sleep tracking integration
- Multi-language support

## Design Language
- **Colors**: Deep midnight blues (#0a0e27), cosmic purples (#1a0533), soft dream white (#f0e6ff), accent gold (#ffd700)
- **Typography**: Clean sans-serif headers, readable body text
- **Aesthetic**: Dreamy, ethereal, slightly surreal. Soft glows, blur effects, floating elements
- **Mobile-first**: Designed for one-handed morning use in bed
- **Dark mode primary**: Easier on just-woke-up eyes

## Revenue Model
- **Free**: 3 dreams/month, 2 images per dream
- **Pro ($7.99/mo)**: Unlimited dreams, 5 images each, full analysis, patterns
- **Premium ($14.99/mo)**: Video generation, cross-dream analysis, export

## Success Metrics
- Daily active recording rate (target: 40% of users record 3+ times/week)
- Share rate (target: 25% of dreams get shared)
- Conversion to paid (target: 8-12% after 30 days)

## Technical Architecture

### Database Schema (Supabase)
```sql
-- Users (handled by Supabase Auth)

-- Dreams
dreams (
  id uuid PRIMARY KEY,
  user_id uuid REFERENCES auth.users,
  title text,
  transcript text,
  raw_audio_url text,
  analysis jsonb,
  mood text[],
  symbols text[],
  created_at timestamptz,
  updated_at timestamptz
)

-- Dream Scenes (individual visualized moments)
dream_scenes (
  id uuid PRIMARY KEY,
  dream_id uuid REFERENCES dreams,
  scene_order integer,
  description text,
  image_prompt text,
  image_url text,
  created_at timestamptz
)
```

### API Cost Estimates (per dream)
- Whisper transcription: ~$0.006/min (~2 min avg) = $0.012
- Claude analysis: ~$0.01-0.03 (depending on length)
- Image generation (4 images): ~$0.12 (at $0.03/image)
- **Total per dream: ~$0.15-0.17**
- Free tier (3 dreams): ~$0.50/user/month
- Pro user (30 dreams): ~$5/user/month (healthy margin at $7.99)

## Go-to-Market
1. Generate own dream images for 7 days, post daily on Instagram/TikTok
2. Post in r/Dreams (200K+), r/LucidDreaming (500K+), r/Jungian
3. "My AI-visualized dream from last night" format = highly shareable
4. Watermarked share images drive organic discovery

## Reddit Validation
- r/Dreams: 200K+ members actively posting dream descriptions daily
- r/LucidDreaming: 500K+ members fascinated by dream exploration
- r/Jungian: active community wanting dream interpretation
- People ALREADY write down dreams - this just makes it visual + meaningful
