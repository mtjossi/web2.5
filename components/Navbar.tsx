'use client'

import Link from 'next/link'
import { useState } from 'react'

const links = [
  { href: '/', label: 'Home' },
  { href: '/blog', label: 'Insights' },
  { href: '/tracker', label: 'Reg Tracker' },
  { href: '/resources', label: 'Resources' },
  { href: '/about', label: 'About' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16"
        role="navigation"
        aria-label="Main navigation"
      >
        <Link href="/" className="flex items-center gap-2 font-bold text-xl" style={{ color: 'var(--navy)' }}>
          <span
            className="inline-flex items-center justify-center w-8 h-8 rounded-md text-white text-sm font-black"
            style={{ background: 'var(--gold)' }}
          >
            SR
          </span>
          StablecoinRegs
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="text-sm font-medium text-gray-600 hover:text-navy transition-colors"
                style={{ '--tw-text-opacity': '1' } as React.CSSProperties}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Link href="/#newsletter" className="btn-primary text-sm">
            Subscribe Free
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-md"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className="block w-5 h-0.5 bg-gray-700 mb-1" />
          <span className="block w-5 h-0.5 bg-gray-700 mb-1" />
          <span className="block w-5 h-0.5 bg-gray-700" />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 pb-4">
          <ul className="flex flex-col gap-3 pt-3">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="block py-2 text-sm font-medium text-gray-700"
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#newsletter" className="btn-primary text-sm w-full text-center" onClick={() => setOpen(false)}>
                Subscribe Free
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
