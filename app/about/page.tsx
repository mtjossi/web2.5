import type { Metadata } from 'next'
import Link from 'next/link'
import NewsletterForm from '@/components/NewsletterForm'

export const metadata: Metadata = {
  title: 'About',
  description: 'StablecoinRegs.com is the definitive global resource for stablecoin regulation intelligence.',
}

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-black" style={{ color: 'var(--navy)' }}>About StablecoinRegs.com</h1>

        <div className="mt-8 prose prose-lg max-w-none text-gray-700">
          <p>
            StablecoinRegs.com exists because stablecoin regulation is moving fast — and the cost of missing a material development is high.
          </p>
          <p>
            We built this platform for the regulators who need to track peer jurisdictions, the issuers who need to understand their obligations, and the law firms that advise both.
          </p>
          <h2>What we cover</h2>
          <ul>
            <li>Legislative and regulatory developments across 40+ jurisdictions</li>
            <li>Plain-English analysis of technical regulatory text</li>
            <li>Compliance checklists and practical guides</li>
            <li>Jurisdiction-by-jurisdiction comparison of stablecoin frameworks</li>
            <li>Enforcement actions and regulatory signals</li>
          </ul>
          <h2>Editorial independence</h2>
          <p>
            Our analysis is independent. Sponsors may appear on this platform, but they have no influence over our editorial coverage. We flag advertising clearly.
          </p>
          <h2>Disclaimer</h2>
          <p>
            Content on StablecoinRegs.com is for informational purposes only. It does not constitute legal advice. For advice specific to your situation, consult a qualified legal professional.
          </p>
        </div>

        <div className="mt-12 rounded-2xl p-8" style={{ background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)' }}>
          <h2 className="text-2xl font-bold text-white mb-2">Stay informed</h2>
          <p className="text-gray-300 text-sm mb-6">Weekly digest of what moved in stablecoin regulation.</p>
          <NewsletterForm compact />
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--navy)' }}>Advertising & Sponsorship</h2>
          <p className="text-gray-600 text-sm mb-4">
            We offer sponsored listings, banner placements, and newsletter sponsorships for ecosystem players — exchanges, law firms, compliance vendors, and technology providers.
          </p>
          <Link href="/advertise" className="btn-secondary text-sm">
            Advertise with us
          </Link>
        </div>
      </div>
    </div>
  )
}
