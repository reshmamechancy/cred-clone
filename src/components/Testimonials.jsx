import { motion } from 'framer-motion'
import { FaApple, FaGooglePlay, FaStar } from 'react-icons/fa'
import useCountUp from '../hooks/useCountUp'

function Counter({ to, suffix = '' }) {
  const n = useCountUp(to)
  return <span>{n.toLocaleString('en-IN')}{suffix}</span>
}

const reviews = [
  {
    name: 'Aarav S.',
    role: 'CRED member since 2022',
    text: 'finally, an app that respects my time. UPI without ads, rewards that actually matter.',
  },
  {
    name: 'Priya K.',
    role: 'CRED member since 2021',
    text: "i paid my bill and got a free Starbucks. that's a Tuesday well spent.",
  },
  {
    name: 'Rohan M.',
    role: 'CRED member since 2023',
    text: 'the design is unreal. it feels like the app was made for one person — me.',
  },
]

export default function Testimonials() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cred-accent text-sm uppercase tracking-widest font-semibold">
            loved by members
          </span>
          <h2 className="text-4xl md:text-6xl font-black mt-4 leading-tight">
            the numbers<br /><span className="gradient-text">speak for themselves.</span>
          </h2>
        </motion.div>

        {/* rating + stat tiles */}
        <div className="grid md:grid-cols-4 gap-6 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-6"
          >
            <FaApple size={28} className="text-white mb-3" />
            <div className="text-4xl font-black">4.8 <FaStar className="inline text-cred-accent text-xl mb-1" /></div>
            <div className="text-cred-muted text-sm mt-1">App Store rating</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card rounded-2xl p-6"
          >
            <FaGooglePlay size={26} className="text-white mb-3" />
            <div className="text-4xl font-black">4.7 <FaStar className="inline text-cred-accent text-xl mb-1" /></div>
            <div className="text-cred-muted text-sm mt-1">Play Store rating</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="text-4xl font-black gradient-text">
              <Counter to={13000000} />+
            </div>
            <div className="text-cred-muted text-sm mt-1">active members</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="text-4xl font-black gradient-text">
              ₹<Counter to={50000} />cr
            </div>
            <div className="text-cred-muted text-sm mt-1">bills paid via CRED</div>
          </motion.div>
        </div>

        {/* member reviews */}
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-7"
            >
              <div className="flex gap-1 mb-4 text-cred-accent">
                {Array.from({ length: 5 }).map((_, k) => <FaStar key={k} />)}
              </div>
              <p className="text-white/90 leading-relaxed mb-6">"{r.text}"</p>
              <div>
                <div className="font-semibold">{r.name}</div>
                <div className="text-xs text-cred-muted">{r.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
