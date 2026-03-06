import Link from 'next/link'

export default function LandingPage() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
        {/* Background orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-dream-lavender/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-dream-purple/30 rounded-full blur-3xl animate-float [animation-delay:2s]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-dream-glow/5 rounded-full blur-3xl" />

        <div className="relative z-10 text-center max-w-2xl mx-auto animate-fade-in">
          {/* Moon icon */}
          <div className="w-20 h-20 mx-auto mb-8 relative">
            <div className="absolute inset-0 bg-dream-glow/20 rounded-full blur-xl animate-glow-pulse" />
            <div className="relative w-20 h-20 bg-gradient-to-br from-dream-glow to-dream-lavender rounded-full flex items-center justify-center">
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-white"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            </div>
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            <span className="text-gradient">DreamLog</span>
          </h1>

          <p className="text-xl md:text-2xl text-dream-soft/80 mb-4 font-light">
            See your dreams as art
          </p>

          <p className="text-base md:text-lg text-dream-soft/50 mb-12 max-w-md mx-auto leading-relaxed">
            Record your dreams. AI visualizes each scene as beautiful surreal imagery and reveals
            what your subconscious is telling you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/login"
              className="px-8 py-4 bg-gradient-to-r from-dream-glow to-dream-lavender text-white font-semibold rounded-2xl hover:opacity-90 transition-all hover:scale-105 dream-shadow text-lg"
            >
              Start Dreaming
            </Link>
            <Link
              href="#how-it-works"
              className="px-8 py-4 glass text-dream-soft/80 font-semibold rounded-2xl hover:bg-white/10 transition-all text-lg"
            >
              How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="px-6 py-20 relative">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-16">
            Your morning ritual, <span className="text-gradient">reimagined</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Record',
                desc: 'Wake up and tap record. Describe your dream in your own words — voice or text.',
                icon: (
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                    <line x1="12" y1="19" x2="12" y2="23" />
                    <line x1="8" y1="23" x2="16" y2="23" />
                  </svg>
                ),
              },
              {
                step: '02',
                title: 'Visualize',
                desc: 'AI generates stunning surreal images of each scene from your dream.',
                icon: (
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                ),
              },
              {
                step: '03',
                title: 'Understand',
                desc: 'Get psychological insights into your dream symbols and what they mean for you.',
                icon: (
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                ),
              },
            ].map((item) => (
              <div key={item.step} className="glass-card p-8 text-center group hover:glow-border transition-all">
                <div className="w-16 h-16 mx-auto mb-6 bg-dream-lavender/30 rounded-2xl flex items-center justify-center text-dream-glow group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div className="text-sm text-dream-glow/60 font-mono mb-2">{item.step}</div>
                <h3 className="font-display text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-dream-soft/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 text-center">
        <div className="max-w-md mx-auto glass-card p-10">
          <h2 className="font-display text-2xl font-bold mb-4">Ready to see your dreams?</h2>
          <p className="text-dream-soft/60 mb-8">
            Start free. 3 dreams per month with beautiful AI visualization.
          </p>
          <Link
            href="/login"
            className="inline-block px-8 py-4 bg-gradient-to-r from-dream-glow to-dream-lavender text-white font-semibold rounded-2xl hover:opacity-90 transition-all hover:scale-105 dream-shadow"
          >
            Get Started Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 text-center text-dream-soft/30 text-sm">
        <p>DreamLog &mdash; See your dreams as art</p>
      </footer>
    </main>
  )
}
