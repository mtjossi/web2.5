import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Global Stablecoin Regulation Tracker',
  description: 'Track stablecoin regulation status, key laws, and compliance requirements across 40+ jurisdictions.',
}

const trackerData = [
  { jurisdiction: 'European Union', framework: 'MiCA (Markets in Crypto-Assets)', status: 'In force', effective: 'Dec 2024', category: 'Comprehensive', reserves: 'Required (1:1)', passporting: 'Yes', notes: 'E-money token and ART issuer authorization required' },
  { jurisdiction: 'United States', framework: 'GENIUS Act', status: 'Enacted', effective: '2025', category: 'Payment stablecoin', reserves: 'Required (1:1)', passporting: 'No', notes: 'Federal/state dual pathway; Fed oversight for >$10B issuers' },
  { jurisdiction: 'United Kingdom', framework: 'FSMA 2023 + FCA Rules', status: 'In force', effective: 'Oct 2025', category: 'Fiat-backed', reserves: 'Required', passporting: 'No', notes: 'FCA authorization required; sandbox available' },
  { jurisdiction: 'Singapore', framework: 'PSA Amendments (MAS)', status: 'In force', effective: 'Aug 2023', category: 'Single-currency', reserves: 'Required', passporting: 'No', notes: 'SCS: 1:1 reserves; redemption at par within 5 days' },
  { jurisdiction: 'Hong Kong', framework: 'ORDS (HKMA)', status: 'In force', effective: 'Dec 2024', category: 'Fiat-referenced', reserves: 'Required (1:1 + buffer)', passporting: 'No', notes: 'Licensing under HKMA; phase-in period for existing issuers' },
  { jurisdiction: 'UAE', framework: 'CBUAE Payment Token Services Reg.', status: 'In force', effective: 'Jun 2024', category: 'AED-referenced', reserves: 'Required', passporting: 'No', notes: 'VARA handles crypto broadly; CBUAE for payment tokens' },
  { jurisdiction: 'Japan', framework: 'FIEA/PSA Amendments', status: 'In force', effective: 'Jun 2023', category: 'Electronic payment instruments', reserves: 'Required', passporting: 'No', notes: 'Only bank/trust/fund transfer operators can issue' },
  { jurisdiction: 'Australia', framework: 'Payment Stablecoin Bill (proposed)', status: 'Proposed', effective: 'TBD 2026', category: 'Stored-value', reserves: 'Draft: required', passporting: 'N/A', notes: 'ASIC/RBA consultation ongoing' },
  { jurisdiction: 'Canada', framework: 'OSFI / CSA guidance', status: 'Guidance only', effective: 'Ongoing', category: 'N/A', reserves: 'Recommended', passporting: 'No', notes: 'No comprehensive framework yet; guidance from OSFI and CSA' },
  { jurisdiction: 'Switzerland', framework: 'FINMA Guidelines', status: 'In force', effective: '2019+', category: 'Asset token / payment token', reserves: 'Case by case', passporting: 'No', notes: 'FINMA uses principles-based approach; token classification matters' },
]

const statusColor: Record<string, string> = {
  'In force': 'bg-green-100 text-green-800',
  'Enacted': 'bg-blue-100 text-blue-800',
  'Proposed': 'bg-yellow-100 text-yellow-800',
  'Guidance only': 'bg-gray-100 text-gray-700',
}

export default function TrackerPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-2xl mb-10">
        <h1 className="text-4xl font-black" style={{ color: 'var(--navy)' }}>Global Regulation Tracker</h1>
        <p className="mt-3 text-gray-600">
          Track stablecoin regulatory frameworks across major jurisdictions. Updated as legislation develops.
        </p>
        <p className="mt-2 text-xs text-gray-400">Last updated: May 2026 · For informational purposes only — not legal advice.</p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
        <table className="w-full text-sm">
          <thead style={{ background: 'var(--navy)' }}>
            <tr>
              {['Jurisdiction', 'Framework', 'Status', 'Effective', 'Reserve Req.', 'Notes'].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {trackerData.map((row) => (
              <tr key={row.jurisdiction} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-4 font-semibold whitespace-nowrap" style={{ color: 'var(--navy)' }}>{row.jurisdiction}</td>
                <td className="px-4 py-4 text-gray-700 max-w-xs">{row.framework}</td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusColor[row.status] ?? 'bg-gray-100 text-gray-700'}`}>
                    {row.status}
                  </span>
                </td>
                <td className="px-4 py-4 text-gray-600 whitespace-nowrap">{row.effective}</td>
                <td className="px-4 py-4 text-gray-600 whitespace-nowrap">{row.reserves}</td>
                <td className="px-4 py-4 text-gray-500 text-xs max-w-sm">{row.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-6 text-xs text-gray-400">
        This tracker covers 10 of 40+ jurisdictions monitored. <a href="/#newsletter" className="underline">Subscribe</a> for full access to jurisdiction updates.
      </p>
    </div>
  )
}
