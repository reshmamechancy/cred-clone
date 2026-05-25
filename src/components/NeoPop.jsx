import { motion } from 'framer-motion'

// CRED's NeoPOP cards — the trick is the bold black border + bottom-right
// offset shadow. Looks weird as a single property, looks great together.
const productCards = [
  {
    title: 'CRED Mint',
    sub: 'earn up to 9% interest on idle money',
    color: 'from-emerald-400 to-teal-600',
    cta: 'start earning',
  },
  {
    title: 'CRED Cash',
    sub: 'instant credit line up to ₹5 lakh',
    color: 'from-amber-300 to-orange-500',
    cta: 'unlock cash',
  },
  {
    title: 'CRED Travel',
    sub: 'curated hotel stays, member rates',
    color: 'from-fuchsia-400 to-purple-600',
    cta: 'book now',
  },
]

export default function NeoPop() {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-50" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-cred-accent text-sm uppercase tracking-widest font-semibold">
            NeoPOP design system
          </span>
          <h2 className="text-4xl md:text-6xl font-black mt-4 leading-tight max-w-2xl">
            buttons you<br />
            want to <span className="gradient-text">press.</span>
          </h2>
          <p className="text-cred-muted mt-6 max-w-xl">
            our in-house design language. bold shadows, sharp edges, satisfying
            interactions. designed for screens, born from print.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {productCards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -8, rotate: -1 }}
              className="relative"
            >
              {/* gradient + black border + chunky shadow = NeoPOP feel */}
              <div className={`bg-gradient-to-br ${c.color} rounded-2xl p-8 border-2 border-black shadow-neopop h-72 flex flex-col justify-between text-black`}>
                <div>
                  <div className="text-xs uppercase tracking-widest font-bold opacity-70">
                    introducing
                  </div>
                  <h3 className="text-3xl font-black mt-2">{c.title}</h3>
                </div>
                <div>
                  <p className="font-semibold mb-4">{c.sub}</p>
                  <button className="bg-black text-white px-5 py-2.5 font-bold text-sm border-2 border-black hover:bg-white hover:text-black transition-colors">
                    {c.cta} →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 flex flex-wrap justify-center gap-4"
        >
          <button className="neopop-btn">explore all products</button>
          <button className="px-7 py-3.5 bg-white text-black font-bold border-2 border-black shadow-neopop hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform">
            design philosophy
          </button>
        </motion.div>
      </div>
    </section>
  )
}
