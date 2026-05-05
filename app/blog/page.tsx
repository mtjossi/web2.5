import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllPosts } from '@/lib/blog'

export const metadata: Metadata = {
  title: 'Insights',
  description: 'Expert analysis on stablecoin regulation from around the world. Updated as legislation moves.',
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-2xl mb-12">
        <h1 className="text-4xl font-black" style={{ color: 'var(--navy)' }}>Regulatory Insights</h1>
        <p className="mt-3 text-gray-600">
          Expert analysis on stablecoin and digital asset regulation. Covering every major jurisdiction, in plain English.
        </p>
      </div>

      {posts.length === 0 ? (
        <p className="text-gray-500">No posts yet — check back soon.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="block group">
                <div className="rounded-2xl border border-gray-100 p-6 h-full hover:shadow-md transition-shadow">
                  <span
                    className="text-xs font-bold px-2.5 py-1 rounded-full"
                    style={{ background: 'rgba(201,168,76,0.15)', color: 'var(--gold)' }}
                  >
                    {post.tag}
                  </span>
                  <h2 className="mt-3 font-bold leading-snug group-hover:underline" style={{ color: 'var(--navy)' }}>
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed line-clamp-3">{post.excerpt}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-xs text-gray-400">{post.date}</p>
                    <p className="text-xs text-gray-400">{post.author}</p>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
