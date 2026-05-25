import { motion } from 'framer-motion'

const heroStats = [
  { n: '1.3cr+', l: 'members' },
  { n: '₹50k cr', l: 'bills paid' },
  { n: '4.8★', l: 'rating' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-pattern">
      {/* background glow blobs — these are pure decoration */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-cred-accent/20 rounded-full blur-3xl glow-pulse" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl glow-pulse" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs uppercase tracking-widest text-cred-muted mb-6">
            members only club
          </span>

          <h1 className="text-5xl md:text-7xl font-black leading-[1.05] mb-6">
            not <span className="gradient-text">everyone</span><br />
            gets it.
          </h1>

          <p className="text-lg text-cred-muted max-w-md mb-10">
            join 1.3 crore Indians who pay credit card bills with CRED to unlock
            exclusive rewards, offers and experiences.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="neopop-btn">get the app</button>
            <button className="px-7 py-3.5 border-2 border-white/20 hover:border-white text-white font-semibold transition-colors">
              know more →
            </button>
          </div>

          {/* hero stats row */}
          <div className="flex gap-8 mt-12">
            {heroStats.map((s) => (
              <div key={s.l}>
                <div className="text-2xl font-bold">{s.n}</div>
                <div className="text-xs text-cred-muted uppercase tracking-wider">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* right side card mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden md:block"
        >
          <div className="floating relative">
            <div className="w-80 h-[480px] mx-auto rounded-3xl bg-gradient-to-br from-cred-card to-black border border-white/10 shadow-glow p-6 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="text-xs text-cred-muted uppercase tracking-wider">CRED member</div>
                <div className="w-10 h-10 rounded-full bg-cred-accent/20 border border-cred-accent/40" />
              </div>

              <div>
                <div className="text-xs text-cred-muted mb-2">CRED Coins balance</div>
                <div className="text-5xl font-black gradient-text">42,580</div>
              </div>

              <div className="space-y-3">
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  {/* TODO: animate this bar fill on scroll into view */}
                  <div className="h-full w-3/4 bg-cred-accent rounded-full" />
                </div>
                <div className="flex justify-between text-xs text-cred-muted">
                  <span>credit score</span>
                  <span className="text-white font-semibold">782</span>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-2xl bg-cred-accent text-black p-3 shadow-neopop rotate-6">
              <div className="text-[10px] font-bold">CASHBACK</div>
              <div className="text-2xl font-black mt-2">₹500</div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cred-muted text-xs animate-bounce">
        scroll ↓
      </div>
    </section>
  )
}
