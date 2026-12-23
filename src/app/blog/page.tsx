import type { Metadata } from 'next';
import { POSTS } from '@/content/blog';
import { SITE_URL, pageMeta } from '@/lib/seo';
import { PageTransition } from '@/components/PageTransition';
import { Display } from '@/components/Display';
import { SectionMeta } from '@/components/home/SectionMeta';
import { BlogIndexList } from '@/components/blog/BlogIndexList';
import { BlogSearch } from '@/components/blog/BlogSearch';
import { ScribbleHand } from '@/components/art/ScribbleHand';

export const metadata: Metadata = pageMeta(
  '/blog',
  'Soothely Blog | Calm Reads on Anxiety, Stress and Rest',
  'Gentle, practical articles on anxiety, panic, stress, breathing and sleep, written for India. General well-being information, not medical advice.',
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
          <div className="blog-hero blog-hero--scribble">
            <div className="blog-hero-art" aria-hidden="true">
              <ScribbleHand className="blog-hero-scribble" />
            </div>
            <div className="blog-hero-copy">
              <SectionMeta label="Soothely Blog" />
              <Display
                as="h1"
                id="blog-h"
                className="display blog-hero-title"
                parts={['Calm reads on anxiety, stress and rest.']}
              />
              <p className="sm-body blog-hero-lede" data-reveal>
                Gentle, practical articles on anxiety, stress, breathing and sleep. General well-being information, not medical advice.
              </p>
              <BlogSearch />
            </div>
          </div>

          <BlogIndexList posts={POSTS} />
        </div>
      </section>
    </PageTransition>
  );
}
