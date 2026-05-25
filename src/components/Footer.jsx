import { FaInstagram, FaTwitter, FaLinkedin, FaYoutube } from 'react-icons/fa'

const cols = [
  {
    head: 'company',
    links: ['about', 'careers', 'press', 'newsroom'],
  },
  {
    head: 'products',
    links: ['credit card bills', 'CRED cash', 'CRED mint', 'CRED travel'],
  },
  {
    head: 'support',
    links: ['help center', 'contact us', 'community', 'FAQs'],
  },
  {
    head: 'legal',
    links: ['privacy policy', 'terms of use', 'cookie policy', 'sitemap'],
  },
]

const socials = [
  { Icon: FaInstagram, href: '#' },
  { Icon: FaTwitter, href: '#' },
  { Icon: FaLinkedin, href: '#' },
  { Icon: FaYoutube, href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-6 gap-10 mb-16">
          <div className="md:col-span-2">
            <a href="#" className="text-3xl font-black">
              CRED<span className="text-cred-accent">.</span>
            </a>
            <p className="text-cred-muted mt-4 text-sm leading-relaxed max-w-xs">
              built for the creditworthy. join 1.3 crore Indians who pay credit
              card bills with CRED.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-cred-muted hover:text-cred-accent hover:border-cred-accent transition-colors"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.head}>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-4">
                {c.head}
              </h4>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-cred-muted hover:text-white transition-colors capitalize"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-cred-muted">
            © 2026 CRED clone. built for learning. not affiliated with Dreamplug Technologies.
          </p>
          <p className="text-xs text-cred-muted">
            made with 🤍 in india.
          </p>
        </div>
      </div>
    </footer>
  )
}
