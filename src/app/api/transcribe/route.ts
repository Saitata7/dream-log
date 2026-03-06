import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const audio = formData.get('audio') as Blob

    if (!audio) {
      return NextResponse.json({ error: 'No audio file provided' }, { status: 400 })
    }

    const openaiKey = process.env.OPENAI_API_KEY
    const groqKey = process.env.GROQ_API_KEY

    if (openaiKey) {
      // Production: Use OpenAI Whisper
      const whisperForm = new FormData()
      whisperForm.append('file', audio, 'dream.webm')
      whisperForm.append('model', 'whisper-1')
      whisperForm.append('language', 'en')
      whisperForm.append(
        'prompt',
        'This is a dream description. The speaker is describing their dream from last night.'
      )

      const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
        method: 'POST',
        headers: { Authorization: `Bearer ${openaiKey}` },
        body: whisperForm,
      })

      if (!response.ok) {
        const err = await response.text()
        console.error('Whisper API error:', err)
        return NextResponse.json({ error: 'Transcription failed' }, { status: 500 })
      }

      const data = await response.json()
      return NextResponse.json({ text: data.text })
    } else if (groqKey) {
      // Free: Use Groq Whisper (free tier)
      const groqForm = new FormData()
      groqForm.append('file', audio, 'dream.webm')
      groqForm.append('model', 'whisper-large-v3')
      groqForm.append('language', 'en')

      const response = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
        method: 'POST',
        headers: { Authorization: `Bearer ${groqKey}` },
        body: groqForm,
      })

      if (!response.ok) {
        const err = await response.text()
        console.error('Groq Whisper error:', err)
        return NextResponse.json({ error: 'Transcription failed' }, { status: 500 })
      }

      const data = await response.json()
      return NextResponse.json({ text: data.text })
    } else {
      // No API key - client should use Web Speech API instead
      return NextResponse.json(
        { error: 'No transcription API configured. Use text input or Web Speech API.' },
        { status: 501 }
      )
    }
  } catch (error) {
    console.error('Transcription error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
