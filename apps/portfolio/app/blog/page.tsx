import Link from 'next/link'
import { Typography } from '@/components/ui/typography'
import PageSection from '@/components/page/page-section'
import PageSectionContent from '@/components/page/page-section-content'
import PageSectionHeader from '@/components/page/page-section-header'
import { client } from '@/sanity/client'
import { hasSanityConfig } from '@/sanity/env'
import { getSiteDictionary } from '@/sanity/lib/getSiteSettings'
import { blogPostsQuery } from '@/sanity/queries'
import { PageSectionVariant } from '@/types/page'

type BlogPostListItem = {
  _id: string
  title: string
  slug: string
  excerpt?: string
  publishedAt?: string
}

async function getBlogPosts() {
  if (!hasSanityConfig) return []

  try {
    return await client.fetch<BlogPostListItem[]>(
      blogPostsQuery,
      {},
      {next: {revalidate: 60}},
    )
  } catch {
    return []
  }
}

export default async function BlogPage() {
  const $t = await getSiteDictionary()
  const posts = await getBlogPosts()

  return (
    <PageSection id={$t.blog.id} variant={PageSectionVariant.Primary} fitViewport={false}>
      <PageSectionHeader>{$t.blog.heading}</PageSectionHeader>
      <PageSectionContent>
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-4 py-8">
          {posts.length === 0 ? (
            <Typography variant="caption">{$t.blog.empty}</Typography>
          ) : posts.map((post) => (
            <article key={post._id} className="border-b border-border pb-4">
              <Typography as="h2" variant="subtitle">
                <Link href={`/blog/${post.slug}`} className="hover:underline">
                  {post.title}
                </Link>
              </Typography>
              {post.excerpt && <div className="mt-2"><Typography variant="body">{post.excerpt}</Typography></div>}
            </article>
          ))}
        </div>
      </PageSectionContent>
    </PageSection>
  )
}
