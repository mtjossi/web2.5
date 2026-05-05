import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import GoogleAnalytics from '@/components/GoogleAnalytics'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'StablecoinRegs.com — Global Stablecoin Regulation Intelligence',
    template: '%s | StablecoinRegs.com',
  },
  description:
    'The definitive global resource for stablecoin regulation. Track legislation, compliance requirements, and regulatory developments across every major jurisdiction.',
  keywords: [
    'stablecoin regulation',
    'crypto regulation',
    'CBDC',
    'MiCA',
    'stablecoin compliance',
    'digital asset law',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://stablecoinregs.com',
    siteName: 'StablecoinRegs.com',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? ''

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Google AdSense — publisher ID to be added after approval */}
        {/* <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossOrigin="anonymous"></script> */}
      </head>
      <body className={inter.className}>
        {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
