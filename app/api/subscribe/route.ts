import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { email, source } = await req.json()

    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
    }

    // TODO: wire to newsletter provider (ConvertKit, Mailchimp, Beehiiv, etc.)
    // Example with ConvertKit:
    //   await fetch(`https://api.convertkit.com/v3/forms/{FORM_ID}/subscribe`, {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ api_key: process.env.CONVERTKIT_API_KEY, email, fields: { source } }),
    //   })

    console.info('Subscribe:', { email, source })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
