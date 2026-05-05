import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <p className="text-6xl font-black mb-4" style={{ color: 'var(--gold)' }}>404</p>
        <h1 className="text-2xl font-bold mb-3" style={{ color: 'var(--navy)' }}>Page not found</h1>
        <p className="text-gray-600 mb-8">This regulation may have been amended — or the page moved.</p>
        <Link href="/" className="btn-primary">Back to Home</Link>
      </div>
    </div>
  )
}
