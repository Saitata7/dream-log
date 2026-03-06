import { createServerSupabaseClient } from '@/lib/supabase/server'
import { redirect, notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Dream, DreamScene } from '@/types/dream'
import ShareButton from '@/components/ShareButton'

export default async function DreamDetailPage({ params }: { params: { id: string } }) {
  const supabase = createServerSupabaseClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: dream } = await supabase
    .from('dreams')
    .select('*, scenes:dream_scenes(*)')
    .eq('id', params.id)
    .eq('user_id', user.id)
    .single()

  if (!dream) notFound()

  const typedDream = dream as Dream & { scenes: DreamScene[] }
  const sortedScenes = typedDream.scenes?.sort((a, b) => a.scene_order - b.scene_order) || []

  const date = new Date(typedDream.created_at).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <main className="min-h-screen pb-12">
      {/* Header */}
      <header className="px-6 pt-8 pb-4 flex items-center justify-between">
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
        <ShareButton dreamId={typedDream.id} title={typedDream.title} />
      </header>

      <div className="px-6 max-w-2xl mx-auto">
        {/* Title & Meta */}
        <div className="mb-8 animate-fade-in">
          <p className="text-sm text-dream-soft/40 font-mono mb-2">{date}</p>
          <h1 className="font-display text-3xl font-bold mb-4">{typedDream.title}</h1>
          {typedDream.mood && typedDream.mood.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {typedDream.mood.map((m) => (
                <span
                  key={m}
                  className="text-xs px-3 py-1.5 bg-dream-lavender/20 text-dream-glow/70 rounded-full"
                >
                  {m}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Scene Images */}
        {sortedScenes.length > 0 && (
          <section className="mb-10">
            <div className="space-y-6">
              {sortedScenes.map((scene, i) => (
                <div key={scene.id} className="animate-slide-up" style={{ animationDelay: `${i * 0.15}s` }}>
                  {scene.image_url && (
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden dream-shadow mb-3">
                      <Image
                        src={scene.image_url}
                        alt={scene.description}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <p className="text-sm text-dream-soft/50 italic px-1">
                    <span className="text-dream-glow/40 font-mono mr-2">Scene {scene.scene_order}</span>
                    {scene.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Transcript */}
        <section className="mb-10 glass-card p-6">
          <h2 className="font-display text-lg font-semibold mb-3 flex items-center gap-2">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-dream-glow/60"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
            Dream Transcript
          </h2>
          <p className="text-dream-soft/70 leading-relaxed">{typedDream.transcript}</p>
        </section>

        {/* Analysis */}
        {typedDream.analysis && (
          <section className="mb-10 glass-card p-6">
            <h2 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-dream-glow/60"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              Dream Analysis
            </h2>

            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-semibold text-dream-glow/70 mb-1">Summary</h3>
                <p className="text-dream-soft/70 leading-relaxed">{typedDream.analysis.summary}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-dream-glow/70 mb-1">
                  Emotional Landscape
                </h3>
                <p className="text-dream-soft/70 leading-relaxed">
                  {typedDream.analysis.emotional_landscape}
                </p>
              </div>

              {typedDream.analysis.jungian_symbols &&
                typedDream.analysis.jungian_symbols.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold text-dream-glow/70 mb-3">
                      Symbolic Meanings
                    </h3>
                    <div className="space-y-3">
                      {typedDream.analysis.jungian_symbols.map((sym, i) => (
                        <div key={i} className="bg-white/3 rounded-lg p-3">
                          <span className="text-dream-gold text-sm font-semibold">
                            {sym.symbol}
                          </span>
                          <p className="text-dream-soft/60 text-sm mt-1">{sym.meaning}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              <div>
                <h3 className="text-sm font-semibold text-dream-glow/70 mb-1">
                  What Your Subconscious Is Saying
                </h3>
                <p className="text-dream-soft/70 leading-relaxed italic">
                  {typedDream.analysis.subconscious_message}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Symbols */}
        {typedDream.symbols && typedDream.symbols.length > 0 && (
          <section className="mb-10">
            <h2 className="font-display text-lg font-semibold mb-3">Dream Symbols</h2>
            <div className="flex flex-wrap gap-2">
              {typedDream.symbols.map((s) => (
                <span
                  key={s}
                  className="text-sm px-3 py-1.5 glass rounded-full text-dream-gold/70"
                >
                  {s}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
