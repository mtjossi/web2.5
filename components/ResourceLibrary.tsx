'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'

interface Resource {
  id: string
  title: string
  description: string
  type: string
  pages: number
  updated: string
  fileName: string
}

type EmailForm = { email: string }

export default function ResourceLibrary({ resources }: { resources: Resource[] }) {
  const [gated, setGated] = useState(true)
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const { register, handleSubmit, formState: { errors } } = useForm<EmailForm>()

  const onUnlock = async (data: EmailForm) => {
    setSubmitting(true)
    setError('')
    try {
      await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: data.email, source: 'resource-library' }),
      })
      setGated(false)
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDownload = (resource: Resource) => {
    if (gated) {
      setSelectedResource(resource)
    } else {
      // In production, this would be a signed URL from Firebase Storage
      alert(`Download: ${resource.fileName}\n\n(Firebase Storage URL will be wired up during deployment)`)
    }
  }

  return (
    <>
      {/* Email gate modal */}
      {selectedResource && gated && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(15,31,61,0.7)' }}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8">
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              onClick={() => setSelectedResource(null)}
              aria-label="Close"
            >
              ✕
            </button>
            <h2 className="text-xl font-black mb-2" style={{ color: 'var(--navy)' }}>
              Access the full resource library
            </h2>
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-semibold">{selectedResource.title}</span>
            </p>
            <p className="text-sm text-gray-500 mb-6">
              Enter your email to unlock free downloads from our library. No spam — just occasional regulation updates.
            </p>
            <form onSubmit={handleSubmit(onUnlock)} noValidate>
              <div className="mb-3">
                <label htmlFor="gate-email" className="sr-only">Email</label>
                <input
                  id="gate-email"
                  type="email"
                  placeholder="your@email.com"
                  autoComplete="email"
                  className={`w-full px-4 py-3 rounded-lg border text-sm focus:outline-none focus:ring-2 ${
                    errors.email ? 'border-red-400 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200'
                  }`}
                  {...register('email', {
                    required: 'Email is required',
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
                  })}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600" role="alert">{errors.email.message}</p>
                )}
              </div>
              {error && <p className="text-xs text-red-600 mb-2" role="alert">{error}</p>}
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full"
              >
                {submitting ? 'Unlocking…' : 'Unlock Free Access'}
              </button>
              <p className="mt-3 text-xs text-gray-400 text-center">No credit card required.</p>
            </form>
          </div>
        </div>
      )}

      {/* Resource grid */}
      {!gated && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl text-sm text-green-800 font-medium">
          ✓ Access unlocked — click any resource to download.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {resources.map((r) => (
          <div key={r.id} className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <span className="text-xs font-semibold px-2 py-0.5 rounded" style={{ background: 'rgba(201,168,76,0.15)', color: 'var(--gold)' }}>
                  {r.type}
                </span>
                <h3 className="mt-2 font-bold leading-snug" style={{ color: 'var(--navy)' }}>{r.title}</h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{r.description}</p>
                <p className="mt-3 text-xs text-gray-400">{r.pages} pages · Updated {r.updated}</p>
              </div>
            </div>
            <button
              onClick={() => handleDownload(r)}
              className="mt-4 btn-primary w-full text-sm"
            >
              {gated ? '🔒 Download Free' : '↓ Download'}
            </button>
          </div>
        ))}
      </div>
    </>
  )
}
