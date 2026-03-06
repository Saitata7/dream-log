import { NextResponse } from 'next/server'

const SYSTEM_PROMPT = `You are a dream analyst specializing in Jungian psychology and dream interpretation.
Your task is to analyze a dream transcript and extract structured data from it.

You must respond with valid JSON only, no other text. No markdown, no code blocks, just raw JSON. The JSON must follow this exact schema:

{
  "title": "A short, evocative title for the dream (3-7 words)",
  "scenes": [
    {
      "description": "A brief description of this scene from the dream",
      "image_prompt": "A detailed image generation prompt for this scene. Style: dreamlike, surreal, ethereal atmosphere, soft diffused lighting, painterly quality, deep saturated colors with purple/blue undertones, slightly blurred edges, magical realism. Be very specific about visual details, composition, colors, and mood. Do NOT include any text or words in the image."
    }
  ],
  "mood": ["emotion1", "emotion2", "emotion3"],
  "symbols": ["symbol1", "symbol2", "symbol3"],
  "analysis": {
    "summary": "A 2-3 sentence summary of the dream's narrative and key themes",
    "themes": ["theme1", "theme2"],
    "jungian_symbols": [
      {
        "symbol": "The symbol name",
        "meaning": "What this symbol typically represents in Jungian psychology",
        "personal_relevance": "How this might relate to the dreamer's personal life"
      }
    ],
    "emotional_landscape": "Description of the emotional journey through the dream",
    "subconscious_message": "What the dreamer's subconscious might be trying to communicate"
  }
}

Guidelines:
- Extract 3-5 distinct visual scenes from the dream
- Image prompts should be highly detailed and painterly/surreal in style
- Identify 2-5 moods/emotions
- Identify 3-7 key symbols
- Provide thoughtful but not overly clinical analysis
- Keep the tone warm, insightful, and slightly mystical
- The analysis should feel personal and meaningful, not generic
- RESPOND WITH ONLY VALID JSON. No explanation, no markdown.`

export async function POST(request: Request) {
  try {
    const { transcript } = await request.json()

    if (!transcript || typeof transcript !== 'string') {
      return NextResponse.json({ error: 'No transcript provided' }, { status: 400 })
    }

    const groqApiKey = process.env.GROQ_API_KEY
    const anthropicApiKey = process.env.ANTHROPIC_API_KEY

    let resultText: string

    if (anthropicApiKey) {
      // Production: Use Claude
      const { default: Anthropic } = await import('@anthropic-ai/sdk')
      const anthropic = new Anthropic({ apiKey: anthropicApiKey })

      const message = await anthropic.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2000,
        system: SYSTEM_PROMPT,
        messages: [
          {
            role: 'user',
            content: `Analyze this dream and respond with the JSON structure as specified:\n\n${transcript}`,
          },
        ],
      })

      const textContent = message.content.find((c) => c.type === 'text')
      if (!textContent || textContent.type !== 'text') {
        return NextResponse.json({ error: 'No response from AI' }, { status: 500 })
      }
      resultText = textContent.text
    } else if (groqApiKey) {
      // Free: Use Groq (Llama 3.3 70B)
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${groqApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            {
              role: 'user',
              content: `Analyze this dream and respond with the JSON structure as specified:\n\n${transcript}`,
            },
          ],
          temperature: 0.7,
          max_tokens: 2000,
          response_format: { type: 'json_object' },
        }),
      })

      if (!response.ok) {
        const err = await response.text()
        console.error('Groq API error:', err)
        return NextResponse.json({ error: 'Analysis failed' }, { status: 500 })
      }

      const data = await response.json()
      resultText = data.choices[0].message.content
    } else {
      // Fallback: Mock data for testing without any API key
      return NextResponse.json(getMockAnalysis(transcript))
    }

    // Clean markdown code blocks if model wraps response
    resultText = resultText.trim()
    if (resultText.startsWith('```')) {
      resultText = resultText.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '')
    }

    const result = JSON.parse(resultText)
    return NextResponse.json(result)
  } catch (error) {
    console.error('Analysis error:', error)
    return NextResponse.json({ error: 'Analysis failed' }, { status: 500 })
  }
}

function getMockAnalysis(transcript: string) {
  const words = transcript.split(' ').slice(0, 5).join(' ')
  return {
    title: `Dream of ${words}...`,
    scenes: [
      {
        description: 'The dream begins in a mysterious landscape',
        image_prompt:
          'A surreal dreamscape with floating islands, ethereal purple and blue mist, soft diffused lighting, painterly quality, deep saturated colors, magical realism, no text',
      },
      {
        description: 'A transformative moment unfolds',
        image_prompt:
          'A person standing at the edge of a cosmic void filled with stars, ethereal atmosphere, surreal colors blending purple and gold, dreamlike quality, soft glow, no text',
      },
      {
        description: 'The dream reaches its emotional peak',
        image_prompt:
          'An ancient tree made of light growing from a mirror-like lake, surreal reflections, bioluminescent flowers, dreamy atmosphere, soft focus, purple and cyan tones, no text',
      },
    ],
    mood: ['mysterious', 'wonder', 'contemplative'],
    symbols: ['landscape', 'transformation', 'light', 'water'],
    analysis: {
      summary:
        'This dream explores themes of transformation and self-discovery through vivid symbolic imagery. The dreamer appears to be processing significant life changes.',
      themes: ['transformation', 'self-discovery'],
      jungian_symbols: [
        {
          symbol: 'The Landscape',
          meaning:
            'In Jungian psychology, landscapes represent the dreamer\'s inner psychological terrain',
          personal_relevance:
            'The shifting nature of this landscape may reflect your current life transitions',
        },
        {
          symbol: 'Light',
          meaning: 'Light symbolizes consciousness, awareness, and spiritual illumination',
          personal_relevance:
            'You may be approaching a moment of clarity about something important',
        },
      ],
      emotional_landscape:
        'The dream moves from curiosity through wonder to a deep sense of peace, suggesting an emotional resolution taking place in the subconscious.',
      subconscious_message:
        'Your inner self is telling you that transformation is natural and beautiful. Trust the process of change you are going through.',
    },
  }
}
