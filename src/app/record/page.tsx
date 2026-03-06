'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

type RecordingState = 'idle' | 'recording' | 'recorded' | 'processing' | 'done'

export default function RecordPage() {
  const [state, setState] = useState<RecordingState>('idle')
  const [transcript, setTranscript] = useState('')
  const [useText, setUseText] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [processingStep, setProcessingStep] = useState('')
  const [hasSpeechApi, setHasSpeechApi] = useState(false)
  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const router = useRouter()

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition
    setHasSpeechApi(!!SpeechRecognition)
  }, [])

  const startRecording = useCallback(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      setError('Speech recognition not supported in this browser. Please type your dream instead.')
      setUseText(true)
      return
    }

    const recognition = new SpeechRecognition()
    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = 'en-US'

    let finalTranscript = ''

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let interim = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i]
        if (result.isFinal) {
          finalTranscript += result[0].transcript + ' '
        } else {
          interim += result[0].transcript
        }
      }
      setTranscript(finalTranscript + interim)
    }

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.error('Speech recognition error:', event.error)
      if (event.error === 'not-allowed') {
        setError('Microphone access denied. Please allow microphone access or type your dream.')
        setUseText(true)
      }
    }

    recognition.onend = () => {
      setTranscript(finalTranscript.trim())
      if (finalTranscript.trim()) {
        setState('recorded')
      } else {
        setState('idle')
      }
    }

    recognitionRef.current = recognition
    recognition.start()
    setState('recording')
  }, [])

  const stopRecording = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      setState('recorded')
    }
  }, [])

  const processDream = async () => {
    if (!transcript.trim()) return
    setState('processing')
    setError(null)

    try {
      setProcessingStep('Analyzing your dream...')
      const analyzeRes = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript }),
      })

      if (!analyzeRes.ok) throw new Error('Analysis failed')
      const analysis = await analyzeRes.json()

      setProcessingStep('Creating your dream in the journal...')
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push('/login')
        return
      }

      const { data: dream, error: dreamError } = await supabase
        .from('dreams')
        .insert({
          user_id: user.id,
          title: analysis.title,
          transcript,
          analysis: analysis.analysis,
          mood: analysis.mood,
          symbols: analysis.symbols,
        })
        .select()
        .single()

      if (dreamError) throw dreamError

      setProcessingStep('Generating dream imagery...')
      const scenesWithImages = await Promise.all(
        analysis.scenes.map(
          async (scene: { description: string; image_prompt: string }, i: number) => {
            const imgRes = await fetch('/api/generate-images', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ prompt: scene.image_prompt }),
            })

            const imgData = imgRes.ok ? await imgRes.json() : { image_url: null }

            return {
              dream_id: dream.id,
              scene_order: i + 1,
              description: scene.description,
              image_prompt: scene.image_prompt,
              image_url: imgData.image_url,
            }
          }
        )
      )

      await supabase.from('dream_scenes').insert(scenesWithImages)

      setState('done')
      router.push(`/dream/${dream.id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setState('recorded')
    }
  }

  return (
    <main className="min-h-screen px-6 py-8 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-dream-lavender/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-dream-purple/15 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-lg mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/dashboard"
            className="text-dream-soft/50 hover:text-dream-soft transition-colors"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </Link>
          <h1 className="font-display text-xl font-semibold">Record Dream</h1>
          <div className="w-6" />
        </div>

        {/* Recording UI */}
        {!useText && hasSpeechApi && (state === 'idle' || state === 'recording') && (
          <div className="text-center animate-fade-in">
            <p className="text-dream-soft/60 mb-8">
              {state === 'idle'
                ? 'Tap to start recording your dream'
                : 'Speak freely... describe everything you remember'}
            </p>

            {/* Live transcript preview while recording */}
            {state === 'recording' && transcript && (
              <div className="mb-8 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-left max-h-32 overflow-y-auto">
                <p className="text-sm text-dream-soft/60 leading-relaxed">{transcript}</p>
              </div>
            )}

            <button
              onClick={state === 'idle' ? startRecording : stopRecording}
              className={`w-32 h-32 rounded-full mx-auto flex items-center justify-center transition-all ${
                state === 'recording'
                  ? 'bg-dream-rose/80 animate-glow-pulse dream-shadow scale-110'
                  : 'bg-gradient-to-br from-dream-glow to-dream-lavender dream-shadow hover:scale-105'
              }`}
            >
              {state === 'recording' ? (
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-white"
                >
                  <rect x="6" y="6" width="12" height="12" rx="2" />
                </svg>
              ) : (
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-white"
                >
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                  <line x1="12" y1="19" x2="12" y2="23" />
                </svg>
              )}
            </button>

            <p className="mt-4 text-xs text-dream-glow/40">
              {state === 'recording' ? 'Tap to stop' : 'Uses browser speech recognition (free)'}
            </p>

            {state === 'idle' && (
              <button
                onClick={() => setUseText(true)}
                className="mt-6 text-sm text-dream-soft/40 hover:text-dream-soft/60 transition-colors"
              >
                Or type your dream instead
              </button>
            )}
          </div>
        )}

        {/* No speech API or chose text */}
        {(useText || (!hasSpeechApi && state === 'idle')) && state !== 'processing' && (
          <div className="animate-fade-in">
            <label className="block text-sm text-dream-soft/60 mb-2">Describe your dream</label>
            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="I was in a forest made of crystal trees, and the sky was painted in swirling violet hues..."
              rows={8}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-dream-soft placeholder:text-dream-soft/25 focus:outline-none focus:border-dream-glow/50 transition-colors resize-none leading-relaxed"
              autoFocus
            />
            <p className="text-xs text-dream-soft/30 mt-1">
              Include details: places, people, feelings, colors, objects
            </p>

            <button
              onClick={processDream}
              disabled={!transcript.trim()}
              className="w-full mt-6 py-4 bg-gradient-to-r from-dream-glow to-dream-lavender text-white font-semibold rounded-xl hover:opacity-90 transition-all disabled:opacity-30 disabled:cursor-not-allowed dream-shadow"
            >
              Visualize My Dream
            </button>

            {hasSpeechApi && (
              <button
                onClick={() => {
                  setUseText(false)
                  setTranscript('')
                }}
                className="w-full mt-3 py-3 text-dream-soft/40 hover:text-dream-soft/60 transition-colors text-sm"
              >
                Use voice recording instead
              </button>
            )}
          </div>
        )}

        {/* Review transcript after recording */}
        {state === 'recorded' && !useText && (
          <div className="animate-fade-in">
            <label className="block text-sm text-dream-soft/60 mb-2">Your dream transcript</label>
            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              rows={8}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-dream-soft placeholder:text-dream-soft/25 focus:outline-none focus:border-dream-glow/50 transition-colors resize-none leading-relaxed"
            />
            <p className="text-xs text-dream-soft/30 mt-1">
              Edit if needed, then tap visualize
            </p>

            <button
              onClick={processDream}
              disabled={!transcript.trim()}
              className="w-full mt-6 py-4 bg-gradient-to-r from-dream-glow to-dream-lavender text-white font-semibold rounded-xl hover:opacity-90 transition-all disabled:opacity-30 disabled:cursor-not-allowed dream-shadow"
            >
              Visualize My Dream
            </button>

            <button
              onClick={() => {
                setState('idle')
                setTranscript('')
              }}
              className="w-full mt-3 py-3 text-dream-soft/40 hover:text-dream-soft/60 transition-colors text-sm"
            >
              Re-record
            </button>
          </div>
        )}

        {/* Processing */}
        {state === 'processing' && (
          <div className="text-center animate-fade-in py-20">
            <div className="w-16 h-16 mx-auto mb-6 border-2 border-dream-glow/30 border-t-dream-glow rounded-full animate-spin" />
            <p className="text-dream-soft/60 mb-2">{processingStep}</p>
            <p className="text-xs text-dream-soft/30">This may take a moment...</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <p className="mt-4 text-dream-rose text-sm text-center py-3 px-4 bg-dream-rose/10 rounded-lg">
            {error}
          </p>
        )}
      </div>
    </main>
  )
}
