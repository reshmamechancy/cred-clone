import { motion } from 'framer-motion'
import { FiLock, FiShield, FiDatabase, FiKey } from 'react-icons/fi'

const pillars = [
  { icon: FiLock, title: 'end-to-end encryption', desc: '256-bit AES encryption on every transaction. your data never leaves protected channels.' },
  { icon: FiShield, title: 'secure payments', desc: 'PCI-DSS certified. RBI compliant. no card details ever stored on our servers.' },
  { icon: FiDatabase, title: 'data protection', desc: 'we don\'t sell your data. ever. independent audits keep us honest.' },
  { icon: FiKey, title: 'biometric login', desc: 'face ID, fingerprint, PIN — choose what works. fallback to nothing weaker.' },
]

export default function Security() {
  return (
    <section className="py-32 px-6 bg-gradient-to-b from-black via-cred-bg to-black relative">
      <div className="absolute inset-0 grid-pattern opacity-40" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 items-center mb-16"
        >
          <div>
            <span className="text-cred-accent text-sm uppercase tracking-widest font-semibold">
              security first
            </span>
            <h2 className="text-4xl md:text-6xl font-black mt-4 leading-tight">
              your money.<br /><span className="gradient-text">our problem.</span>
            </h2>
          </div>
          <p className="text-cred-muted text-lg leading-relaxed">
            we obsess over your security so you don't have to. every payment,
            every login, every byte of data is wrapped in bank-grade protection.
            trust is the foundation of CRED — and we treat it that way.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="glass-card rounded-2xl p-6 hover:border-cred-accent/40 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-cred-accent text-black flex items-center justify-center mb-5 shadow-neopop">
                <p.icon size={22} />
              </div>
              <h3 className="font-bold mb-2">{p.title}</h3>
              <p className="text-sm text-cred-muted leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
