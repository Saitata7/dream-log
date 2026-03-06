export interface Dream {
  id: string
  user_id: string
  title: string
  transcript: string
  raw_audio_url: string | null
  analysis: DreamAnalysis | null
  mood: string[]
  symbols: string[]
  created_at: string
  updated_at: string
  scenes?: DreamScene[]
}

export interface DreamScene {
  id: string
  dream_id: string
  scene_order: number
  description: string
  image_prompt: string
  image_url: string | null
  created_at: string
}

export interface DreamAnalysis {
  summary: string
  themes: string[]
  jungian_symbols: JungianSymbol[]
  emotional_landscape: string
  subconscious_message: string
  recurring_patterns?: string[]
}

export interface JungianSymbol {
  symbol: string
  meaning: string
  personal_relevance: string
}

export interface DreamParseResult {
  title: string
  scenes: {
    description: string
    image_prompt: string
  }[]
  mood: string[]
  symbols: string[]
  analysis: DreamAnalysis
}
