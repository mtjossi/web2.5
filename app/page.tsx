import type { Metadata } from 'next'
import Link from 'next/link'
import NewsletterForm from '@/components/NewsletterForm'

export const metadata: Metadata = {
  title: 'StablecoinRegs.com — Global Stablecoin Regulation Intelligence',
}

const jurisdictions = [
  { name: 'European Union', law: 'MiCA', status: 'In force', color: 'bg-green-100 text-green-800' },
  { name: 'United States', law: 'GENIUS Act', status: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
  { name: 'United Kingdom', law: 'FSMA 2023', status: 'In force', color: 'bg-green-100 text-green-800' },
  { name: 'Singapore', law: 'PSA Amendments', status: 'In force', color: 'bg-green-100 text-green-800' },
  { name: 'Hong Kong', law: 'ORDS', status: 'In force', color: 'bg-green-100 text-green-800' },
  { name: 'UAE', law: 'CBUAE Framework', status: 'In force', color: 'bg-green-100 text-green-800' },
]

const features = [
  {
    icon: '🌐',
    title: 'Global Coverage',
    desc: 'Track stablecoin regulation across 40+ jurisdictions — from MiCA in Europe to emerging frameworks in Asia-Pacific and LATAM.',
  },
  {
    icon: '⚡',
    title: 'Real-Time Updates',
    desc: 'Regulatory changes move fast. Our editorial team monitors legislative pipelines daily so you never miss a material development.',
  },
  {
    icon: '📄',
    title: 'Expert Analysis',
    desc: 'Plain-English breakdowns of complex regulation. Know what the law requires, not just what it says.',
  },
  {
    icon: '📧',
    title: 'Weekly Digest',
    desc: 'One email every week. Everything that moved in stablecoin regulation, summarized for busy professionals.',
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)' }}
      >
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6" style={{ background: 'rgba(201,168,76,0.15)', color: 'var(--gold)' }}>
            <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
            New: GENIUS Act Senate vote analysis →
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight">
            The Global Source for<br />
            <span style={{ color: 'var(--gold)' }}>Stablecoin Regulation</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Track legislation, compliance requirements, and regulatory developments across every major jurisdiction. Trusted by regulators, issuers, and the law firms that advise them.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/tracker" className="btn-primary text-base px-8 py-4">
              Explore Reg Tracker
            </Link>
            <Link href="#newsletter" className="btn-secondary text-base px-8 py-4 border-white text-white hover:bg-white hover:text-navy">
              Subscribe to Digest
            </Link>
          </div>
        </div>
      </section>

      {/* Jurisdiction snapshot */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold" style={{ color: 'var(--navy)' }}>Regulatory Snapshot</h2>
            <Link href="/tracker" className="text-sm font-medium" style={{ color: 'var(--gold)' }}>
              Full tracker →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {jurisdictions.map((j) => (
              <div key={j.name} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
                <div>
                  <p className="font-semibold text-sm" style={{ color: 'var(--navy)' }}>{j.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{j.law}</p>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${j.color}`}>
                  {j.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20" style={{ background: 'var(--bg)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black" style={{ color: 'var(--navy)' }}>
              Built for professionals who can&apos;t afford to miss a change
            </h2>
            <p className="mt-4 text-gray-600 max-w-xl mx-auto">
              Whether you&apos;re issuing, advising, or regulating — StablecoinRegs.com keeps you current.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-bold mb-2" style={{ color: 'var(--navy)' }}>{f.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest insights */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold" style={{ color: 'var(--navy)' }}>Latest Insights</h2>
            <Link href="/blog" className="text-sm font-medium" style={{ color: 'var(--gold)' }}>
              All insights →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                slug: 'mica-full-implementation-guide',
                tag: 'EU / MiCA',
                title: 'MiCA Full Implementation: What Stablecoin Issuers Must Do Now',
                excerpt: 'The EU\'s Markets in Crypto-Assets regulation is fully in force. Here\'s the practical compliance checklist for e-money token issuers.',
                date: 'May 1, 2026',
              },
              {
                slug: 'genius-act-senate-analysis',
                tag: 'US Regulation',
                title: 'GENIUS Act: What the Senate Vote Means for Dollar Stablecoins',
                excerpt: 'The Senate\'s passage of the GENIUS Act creates the first federal stablecoin framework. We break down the reserve requirements and issuer obligations.',
                date: 'April 28, 2026',
              },
              {
                slug: 'singapore-mas-stablecoin-framework',
                tag: 'Singapore',
                title: 'MAS Stablecoin Framework: A Model for Asia-Pacific Regulation',
                excerpt: 'Singapore\'s Monetary Authority finalized its stablecoin regulatory framework. How does it compare to MiCA, and what does it mean for SCS issuers?',
                date: 'April 22, 2026',
              },
            ].map((post) => (
              <article key={post.slug} className="group">
                <Link href={`/blog/${post.slug}`} className="block">
                  <div className="rounded-2xl border border-gray-100 p-6 h-full hover:shadow-md transition-shadow">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: 'rgba(201,168,76,0.15)', color: 'var(--gold)' }}>
                      {post.tag}
                    </span>
                    <h3 className="mt-3 font-bold leading-snug group-hover:underline" style={{ color: 'var(--navy)' }}>
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed line-clamp-3">{post.excerpt}</p>
                    <p className="mt-4 text-xs text-gray-400">{post.date}</p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section id="newsletter" className="py-20" style={{ background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)' }}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white">
            Stay ahead of the regulation curve
          </h2>
          <p className="mt-4 text-gray-300">
            Join 5,000+ compliance officers, lawyers, and executives who trust our weekly digest.
          </p>
          <div className="mt-8 bg-white rounded-2xl p-6 shadow-xl">
            <NewsletterForm />
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="py-10 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-6">Covering regulation in</p>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-3 text-sm font-medium text-gray-500">
            {['European Union', 'United States', 'United Kingdom', 'Singapore', 'Hong Kong', 'UAE', 'Japan', 'Australia', 'Canada', 'Switzerland'].map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
