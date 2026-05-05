import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getAllPostSlugs, getPost } from '@/lib/blog'
import NewsletterForm from '@/components/NewsletterForm'

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-3xl mx-auto">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-gray-500">
          <Link href="/" className="hover:underline">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/blog" className="hover:underline">Insights</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-800">{post.title}</span>
        </nav>

        <span
          className="text-xs font-bold px-2.5 py-1 rounded-full"
          style={{ background: 'rgba(201,168,76,0.15)', color: 'var(--gold)' }}
        >
          {post.tag}
        </span>

        <h1 className="mt-4 text-3xl md:text-4xl font-black leading-tight" style={{ color: 'var(--navy)' }}>
          {post.title}
        </h1>

        <div className="mt-3 flex items-center gap-4 text-sm text-gray-500">
          <span>{post.author}</span>
          <span>·</span>
          <time dateTime={post.date}>{post.date}</time>
        </div>

        <div
          className="mt-10 prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />

        {/* In-article newsletter CTA */}
        <div className="mt-16 rounded-2xl p-8" style={{ background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)' }}>
          <h3 className="text-xl font-bold text-white mb-2">Don&apos;t miss the next update</h3>
          <p className="text-gray-300 text-sm mb-6">Join 5,000+ professionals tracking stablecoin regulation globally.</p>
          <NewsletterForm compact />
        </div>

        <div className="mt-10 pt-8 border-t border-gray-200">
          <Link href="/blog" className="text-sm font-medium" style={{ color: 'var(--gold)' }}>
            ← Back to all insights
          </Link>
        </div>
      </div>
    </div>
  )
}
