import { createServerSupabaseClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Dream } from '@/types/dream'
import DreamCard from '@/components/DreamCard'
import SignOutButton from '@/components/SignOutButton'

export default async function DashboardPage() {
  const supabase = createServerSupabaseClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: dreams } = await supabase
    .from('dreams')
    .select('*, scenes:dream_scenes(*)')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  const dreamList = (dreams as (Dream & { scenes: Dream['scenes'] })[]) || []

  const greeting = getGreeting()

  return (
    <main className="min-h-screen pb-24">
      {/* Header */}
      <header className="px-6 pt-8 pb-4 flex items-center justify-between">
        <div>
          <p className="text-dream-soft/50 text-sm">{greeting}</p>
          <h1 className="font-display text-2xl font-bold text-gradient">DreamLog</h1>
        </div>
        <SignOutButton />
      </header>

      {/* Dream Gallery */}
      <section className="px-6 mt-4">
        {dreamList.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 mx-auto mb-6 bg-dream-lavender/20 rounded-full flex items-center justify-center">
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-dream-glow/60"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            </div>
            <h2 className="font-display text-xl font-semibold mb-2">No dreams yet</h2>
            <p className="text-dream-soft/50 mb-8 max-w-xs mx-auto">
              Record your first dream and watch it come to life as beautiful surreal art.
            </p>
            <Link
              href="/record"
              className="inline-block px-8 py-4 bg-gradient-to-r from-dream-glow to-dream-lavender text-white font-semibold rounded-2xl hover:opacity-90 transition-all dream-shadow"
            >
              Record a Dream
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {dreamList.map((dream) => (
              <DreamCard key={dream.id} dream={dream} />
            ))}
          </div>
        )}
      </section>

      {/* Floating Record Button */}
      {dreamList.length > 0 && (
        <Link
          href="/record"
          className="fixed bottom-8 left-1/2 -translate-x-1/2 px-8 py-4 bg-gradient-to-r from-dream-glow to-dream-lavender text-white font-semibold rounded-full hover:opacity-90 transition-all dream-shadow flex items-center gap-3 z-50"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
            <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
            <line x1="12" y1="19" x2="12" y2="23" />
          </svg>
          Record Dream
        </Link>
      )}
    </main>
  )
}

function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}
