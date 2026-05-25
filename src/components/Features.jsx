import { motion } from 'framer-motion'
import { features } from '../data/features'

// note: data moved to /data/features.js — keeping component focused on layout

function FeatureCard({ f, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: i * 0.07 }}
      whileHover={{ y: -6 }}
      className="group glass-card rounded-2xl p-8 hover:border-cred-accent/40 transition-all"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="w-12 h-12 rounded-xl bg-cred-accent/10 border border-cred-accent/30 flex items-center justify-center text-cred-accent group-hover:bg-cred-accent group-hover:text-black transition-colors">
          <f.icon size={22} />
        </div>
        <span className="text-[10px] uppercase tracking-widest text-cred-muted bg-white/5 px-2 py-1 rounded">
          {f.tag}
        </span>
      </div>
      <h3 className="text-xl font-bold mb-3 capitalize">{f.title}</h3>
      <p className="text-cred-muted text-sm leading-relaxed">{f.desc}</p>
    </motion.div>
  )
}

export default function Features() {
  return (
    <section id="features" className="py-32 px-6 bg-gradient-to-b from-cred-bg via-black to-cred-bg">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cred-accent text-sm uppercase tracking-widest font-semibold">
            what you get
          </span>
          <h2 className="text-4xl md:text-6xl font-black mt-4 leading-tight">
            one app.<br />
            <span className="gradient-text">a lifetime of rewards.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <FeatureCard key={f.title} f={f} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
