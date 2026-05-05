import type { Metadata } from 'next'
import ResourceLibrary from '@/components/ResourceLibrary'

export const metadata: Metadata = {
  title: 'Resource Library',
  description: 'Download regulatory guides, compliance checklists, and research papers on stablecoin regulation.',
}

const resources = [
  {
    id: 'mica-compliance-checklist',
    title: 'MiCA Compliance Checklist for E-Money Token Issuers',
    description: 'A practical checklist covering all MiCA obligations for stablecoin issuers operating in the EU. Covers authorization, reserve requirements, and ongoing obligations.',
    type: 'Checklist',
    pages: 12,
    updated: 'May 2026',
    fileName: 'mica-compliance-checklist.pdf',
  },
  {
    id: 'global-stablecoin-comparison',
    title: 'Global Stablecoin Regulation: Jurisdiction Comparison 2026',
    description: 'Side-by-side comparison of stablecoin regulatory frameworks across 15 jurisdictions. Essential for cross-border issuers.',
    type: 'Research Paper',
    pages: 34,
    updated: 'April 2026',
    fileName: 'global-stablecoin-comparison-2026.pdf',
  },
  {
    id: 'genius-act-explainer',
    title: 'The GENIUS Act: What U.S. Dollar Stablecoin Issuers Must Know',
    description: 'Plain-English breakdown of the GENIUS Act\'s reserve requirements, redemption obligations, and supervisory structure for payment stablecoin issuers.',
    type: 'Explainer',
    pages: 8,
    updated: 'May 2026',
    fileName: 'genius-act-explainer.pdf',
  },
  {
    id: 'defi-regulatory-risk-map',
    title: 'DeFi & Stablecoin Regulatory Risk Map 2026',
    description: 'Map the regulatory exposure of stablecoin-based DeFi protocols by jurisdiction. Covers licensing triggers and enforcement risk indicators.',
    type: 'Research Paper',
    pages: 22,
    updated: 'March 2026',
    fileName: 'defi-regulatory-risk-map-2026.pdf',
  },
]

export default function ResourcesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-2xl mb-12">
        <h1 className="text-4xl font-black" style={{ color: 'var(--navy)' }}>Resource Library</h1>
        <p className="mt-3 text-gray-600">
          Compliance guides, research papers, and checklists — free to download with your email.
        </p>
      </div>
      <ResourceLibrary resources={resources} />
    </div>
  )
}
