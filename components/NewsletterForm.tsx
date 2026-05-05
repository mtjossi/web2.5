'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'

type FormValues = { email: string }

export default function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>()

  const onSubmit = async (data: FormValues) => {
    setStatus('loading')
    try {
      // POST to Firebase Function or any email service endpoint
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: data.email }),
      })
      if (res.ok) {
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="text-center py-4">
        <p className="font-semibold text-green-700">You&apos;re subscribed!</p>
        <p className="text-sm text-gray-600 mt-1">Check your inbox for a confirmation email.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={`flex ${compact ? 'flex-row gap-2' : 'flex-col sm:flex-row gap-3'}`}>
        <div className="flex-1">
          <label htmlFor="email-input" className="sr-only">Email address</label>
          <input
            id="email-input"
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
        <button
          type="submit"
          disabled={status === 'loading'}
          className="btn-primary whitespace-nowrap"
        >
          {status === 'loading' ? 'Subscribing…' : 'Subscribe Free'}
        </button>
      </div>
      {status === 'error' && (
        <p className="mt-2 text-sm text-red-600" role="alert">Something went wrong. Please try again.</p>
      )}
      <p className="mt-2 text-xs text-gray-500">No spam. Unsubscribe any time.</p>
    </form>
  )
}
