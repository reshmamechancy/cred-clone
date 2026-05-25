import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="grid md:grid-cols-2 gap-16 items-center"
        >
          <div>
            <span className="text-cred-accent text-sm uppercase tracking-widest font-semibold">
              members-only club
            </span>
            <h2 className="text-4xl md:text-6xl font-black mt-4 mb-6 leading-tight">
              built for the<br />
              <span className="gradient-text">creditworthy.</span>
            </h2>
            <p className="text-cred-muted text-lg leading-relaxed mb-6">
              CRED is an invite-only platform. only people with a credit score
              above 750 make it past the door. it's a community where every
              member is trusted — and rewarded for it.
            </p>
            <p className="text-cred-muted text-lg leading-relaxed">
              we don't believe in lowest-common-denominator design. we believe in
              treating you like the high-trust individual you are.
            </p>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-cred-card to-black border border-white/10 p-8 grid grid-cols-2 gap-4">
              {[
                { v: '750+', l: 'min credit score' },
                { v: '100%', l: 'verified' },
                { v: 'INR', l: 'rewards' },
                { v: '24/7', l: 'concierge' },
              ].map((b, i) => (
                <motion.div
                  key={b.l}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="glass-card rounded-2xl p-4 flex flex-col justify-end"
                >
                  <div className="text-3xl font-black gradient-text">{b.v}</div>
                  <div className="text-xs text-cred-muted uppercase mt-1">{b.l}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
