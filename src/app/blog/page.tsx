import type { Metadata } from 'next';
import { POSTS } from '@/content/blog';
import { SITE_URL, pageMeta } from '@/lib/seo';
import { PageTransition } from '@/components/PageTransition';
import { Display } from '@/components/Display';
import { SectionMeta } from '@/components/home/SectionMeta';
import { BlogCover } from '@/components/blog/BlogCover';
import { BlogIndexList } from '@/components/blog/BlogIndexList';

export const metadata: Metadata = pageMeta(
  '/blog',
  'Soothely Blog | Calm Reads on Anxiety, Stress and Rest',
  'Gentle, practical articles on anxiety, stress, breathing and sleep. General well-being information, not medical advice.',
);

export default function BlogPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Soothely Blog',
    url: `${SITE_URL}/blog`,
    description:
      'Gentle, practical articles on anxiety, stress, breathing and sleep. General well-being information, not medical advice.',
    publisher: { '@id': `${SITE_URL}/#org` },
    blogPost: POSTS.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `${SITE_URL}/blog/${post.slug}`,
      datePublished: post.published,
      description: post.description,
    })),
  };

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="sm-sec sm-sec--page-top blog-sec" id="blog" aria-labelledby="blog-h">
        <div className="wrap">
          <div className="blog-hero">
            <div className="blog-hero-copy">
              <SectionMeta label="Blog" />
              <Display
                as="h1"
                id="blog-h"
                className="display blog-hero-title"
                parts={['A little space to understand yourself better.']}
              />
              <p className="sm-body blog-hero-lede" data-reveal>
                Thoughtful articles about emotions, everyday challenges and emotional well-being.
              </p>
            </div>
            <div className="blog-hero-art" aria-hidden="true">
              <BlogCover category="Sleep and rest" size="lg" className="blog-hero-cover" />
            </div>
          </div>

          <BlogIndexList posts={POSTS} />
        </div>
      </section>
    </PageTransition>
  );
}
