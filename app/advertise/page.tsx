import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Advertise',
  description: 'Reach compliance officers, legal counsel, and financial professionals through StablecoinRegs.com.',
}

export default function AdvertisePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-black mb-6" style={{ color: 'var(--navy)' }}>Advertise with StablecoinRegs.com</h1>
      <p className="text-gray-600 mb-10 text-lg">
        Reach compliance officers, legal counsel, stablecoin issuers, and financial regulators — the people who make decisions in the digital asset space.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          { title: 'Newsletter Sponsorship', desc: 'Feature in our weekly digest, sent to 5,000+ subscribers. Full-bleed header or mid-article placement.', cta: 'From $500/issue' },
          { title: 'Sponsored Listing', desc: 'Premium placement in our Reg Tracker or Resource Library. Persistent visibility to high-intent visitors.', cta: 'From $1,000/month' },
          { title: 'Content Partnership', desc: 'Co-branded research reports and explainers distributed to our full audience.', cta: 'Custom pricing' },
        ].map((p) => (
          <div key={p.title} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h2 className="font-bold text-lg mb-2" style={{ color: 'var(--navy)' }}>{p.title}</h2>
            <p className="text-sm text-gray-600 mb-4">{p.desc}</p>
            <p className="text-sm font-semibold" style={{ color: 'var(--gold)' }}>{p.cta}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl p-8 border border-gray-200">
        <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--navy)' }}>Get in touch</h2>
        <p className="text-gray-600 text-sm">Email us at <a href="mailto:advertising@stablecoinregs.com" className="underline" style={{ color: 'var(--gold)' }}>advertising@stablecoinregs.com</a> to discuss placement options and audience data.</p>
      </div>
    </div>
  )
}
