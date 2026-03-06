import Link from 'next/link'
import Image from 'next/image'
import { Dream } from '@/types/dream'

interface DreamCardProps {
  dream: Dream
}

export default function DreamCard({ dream }: DreamCardProps) {
  const heroImage = dream.scenes?.[0]?.image_url
  const date = new Date(dream.created_at).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })

  return (
    <Link href={`/dream/${dream.id}`} className="block">
      <article className="glass-card overflow-hidden group hover:glow-border transition-all">
        {heroImage && (
          <div className="relative h-48 overflow-hidden">
            <Image
              src={heroImage}
              alt={dream.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dream-midnight/80 to-transparent" />
          </div>
        )}
        <div className="p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-dream-soft/40 font-mono">{date}</span>
            {dream.scenes && (
              <span className="text-xs text-dream-glow/50">
                {dream.scenes.length} scene{dream.scenes.length !== 1 ? 's' : ''}
              </span>
            )}
          </div>
          <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-dream-glow transition-colors">
            {dream.title}
          </h3>
          {dream.mood && dream.mood.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {dream.mood.slice(0, 4).map((m) => (
                <span
                  key={m}
                  className="text-xs px-2.5 py-1 bg-dream-lavender/20 text-dream-glow/70 rounded-full"
                >
                  {m}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    </Link>
  )
}
