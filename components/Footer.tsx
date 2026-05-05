import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 mt-20" style={{ background: 'var(--navy)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="font-bold text-xl text-white flex items-center gap-2">
              <span
                className="inline-flex items-center justify-center w-8 h-8 rounded-md text-white text-sm font-black"
                style={{ background: 'var(--gold)' }}
              >
                SR
              </span>
              StablecoinRegs.com
            </Link>
            <p className="mt-3 text-sm text-gray-300 max-w-xs">
              The definitive global source for stablecoin regulation intelligence. Trusted by regulators, issuers, and law firms.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Platform</h3>
            <ul className="space-y-2">
              {[
                { href: '/blog', label: 'Insights' },
                { href: '/tracker', label: 'Reg Tracker' },
                { href: '/resources', label: 'Resources' },
                { href: '/about', label: 'About' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-gray-300 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Legal</h3>
            <ul className="space-y-2">
              {[
                { href: '/privacy', label: 'Privacy Policy' },
                { href: '/terms', label: 'Terms of Use' },
                { href: '/advertise', label: 'Advertise' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-gray-300 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} StablecoinRegs.com. For informational purposes only — not legal advice.
          </p>
          <p className="text-xs text-gray-400">
            Built for the global financial services community.
          </p>
        </div>
      </div>
    </footer>
  )
}
