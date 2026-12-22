import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { POSTS, getPost } from '@/content/blog';
import type { Block } from '@/content/blog/types';
import { SITE_URL, pageMeta } from '@/lib/seo';
import { extractHeadings, formatPostDate, getRelatedPosts } from '@/lib/blog';
import { PageTransition } from '@/components/PageTransition';
import { Display } from '@/components/Display';
import { SketchShore } from '@/components/art/SketchShore';
import { PostCover } from '@/components/blog/PostCover';
import { LeafMark, LighthouseMark } from '@/components/blog/BlogMarks';
import { PostFaq } from '@/components/blog/PostFaq';
import { PostToc } from '@/components/blog/PostToc';
import { ReadingProgress } from '@/components/blog/ReadingProgress';


export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }));
}

// Link previews use a JPG copy of the cover (public/blog/share), because some apps don't show WebP.
const shareImage = (slug: string) => `/blog/share/${slug}.jpg`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const title = post.seoTitle ?? `${post.title} | Soothely`;
  const base = pageMeta(path, title, post.description);

  return {
    ...base,
    keywords: post.keywords,
    openGraph: {
      ...base.openGraph,
      type: 'article',
      publishedTime: post.published,
      modifiedTime: post.updated ?? post.published,
      section: post.category,
      ...(post.cover && { images: [{ url: shareImage(post.slug), width: 1200, height: 630, alt: post.cover.alt }] }),
    },
    ...(post.cover && { twitter: { ...base.twitter, images: [shareImage(post.slug)] } }),
  };
}

function renderBlock(block: Block, index: number, idByIndex: Map<number, string>) {
  switch (block.type) {
    case 'p':
      return <p key={index}>{block.text}</p>;
    case 'h2':
      return (
        <h2 key={index} id={idByIndex.get(index)}>
          {block.text}
        </h2>
      );
    case 'h3':
      return <h3 key={index}>{block.text}</h3>;
    case 'ul':
      return (
        <ul key={index}>
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol key={index}>
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      );
    case 'quote':
      return (
        <blockquote key={index} className="blog-quote">
          <p>{block.text}</p>
        </blockquote>
      );
    case 'image':
      return (
        <figure key={index} className="blog-figure">
          <Image
            src={block.image.src}
            alt={block.image.alt}
            width={block.image.width}
            height={block.image.height}
            sizes="(max-width: 760px) 100vw, 680px"
          />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
    case 'note': {
      const hasTryThis = /^try this\b/i.test(block.text.trim());
      return (
        <aside key={index} className="blog-note">
          <span className="blog-note-mark" aria-hidden="true">
            <LeafMark />
          </span>
          <div className="blog-note-body">
            {hasTryThis && <p className="blog-note-label">Try this</p>}
            <p>{block.text}</p>
          </div>
        </aside>
      );
    }
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;
  const { headings, idByIndex } = extractHeadings(post.body);
  const related = getRelatedPosts(post, POSTS, 3);
  const showUpdated = Boolean(post.updated && post.updated !== post.published);

  const postingLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.published,
    dateModified: post.updated ?? post.published,
    author: { '@id': `${SITE_URL}/#org` },
    publisher: { '@id': `${SITE_URL}/#org` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
    image: post.cover ? `${SITE_URL}${shareImage(post.slug)}` : `${SITE_URL}/opengraph-image`,
    keywords: post.keywords.join(', '),
    articleSection: post.category,
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: url },
    ],
  };

  const faqLd = post.faq?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: post.faq.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      }
    : null;

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(postingLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}

      <ReadingProgress />

      <section className="sm-sec sm-sec--page-top blog-post-sec" aria-labelledby="post-h">
        <div className="wrap">
          <article className="blog-article">
            <header className="blog-post-header">
              <nav className="blog-breadcrumb" aria-label="Breadcrumb">
                <Link href="/blog">Blog</Link>
                <span className="blog-breadcrumb-sep" aria-hidden="true">/</span>
                <Link href={`/blog?category=${encodeURIComponent(post.category)}`}>
                  {post.category}
                </Link>
              </nav>

              <Display
                as="h1"
                id="post-h"
                className="display blog-post-title"
                parts={[post.title]}
              />

              <p className="blog-post-standfirst" data-reveal>
                {post.excerpt}
              </p>

              <p className="blog-post-meta" data-reveal>
                <span>Soothely team</span>
                <span className="blog-sep" aria-hidden="true">·</span>
                <time dateTime={post.published}>
                  {formatPostDate(post.published, 'long')}
                </time>
                <span className="blog-sep" aria-hidden="true">·</span>
                <span>{post.readingMinutes} min read</span>
                {showUpdated && post.updated && (
                  <>
                    <span className="blog-sep" aria-hidden="true">·</span>
                    <span>
                      Updated{' '}
                      <time dateTime={post.updated}>
                        {formatPostDate(post.updated, 'long')}
                      </time>
                    </span>
                  </>
                )}
              </p>
            </header>

            <div className="blog-post-cover">
              <PostCover post={post} size="lg" described eager />
            </div>

            <div className={`blog-layout${headings.length > 0 ? ' has-toc' : ''}`}>
              {headings.length > 0 && <PostToc headings={headings} />}

              <div className="blog-main">
                <div className="blog-body" data-reading-body>
                  {post.body.map((block, index) => renderBlock(block, index, idByIndex))}
                </div>

                {post.faq && post.faq.length > 0 && (
                  <section className="blog-faq" aria-labelledby="blog-faq-h">
                    <h2 id="blog-faq-h" className="blog-section-h">
                      Questions
                    </h2>
                    <PostFaq items={post.faq} />
                  </section>
                )}
              </div>
            </div>

            <aside className="blog-care-note" aria-label="Care note" data-pop>
              <span className="blog-care-mark" aria-hidden="true">
                <LighthouseMark />
              </span>
              <p>
                This article is for general information and isn&apos;t medical advice. If
                you&apos;re struggling, please reach out to a qualified professional. In India,
                Tele-MANAS is free and available 24×7 on{' '}
                <a href="tel:14416">14416</a>. In an emergency, call{' '}
                <a href="tel:112">112</a>.
              </p>
            </aside>
          </article>
        </div>
      </section>

      <section className="sm-sec blog-cta-sec" aria-labelledby="blog-cta-h">
        <div className="wrap">
          <div className="blog-cta-band" data-pop>
            <div className="blog-cta-shore" aria-hidden="true">
              <SketchShore />
            </div>
            <div className="blog-cta-inner">
              <h2 id="blog-cta-h" className="display blog-cta-h">
                Soothely helps you through moments like this.
              </h2>
              <Link className="sm-btn" href="/#join" scroll={false}>
                Join the Waitlist
              </Link>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="sm-sec sm-divider-top blog-related-sec" aria-labelledby="blog-related-h">
          <div className="wrap">
            <h2 id="blog-related-h" className="blog-section-h">
              Keep reading
            </h2>
            <ul className="blog-related-grid">
              {related.map((item) => (
                <li className="blog-related-card" key={item.slug} data-pop>
                  <Link href={`/blog/${item.slug}`} className="blog-related-link">
                    <div className="blog-related-media">
                      <PostCover post={item} size="sm" />
                    </div>
                    <div className="blog-related-content">
                      <div className="blog-row-meta">
                        <span className="blog-cat">{item.category}</span>
                        <span className="blog-sep" aria-hidden="true">·</span>
                        <span className="blog-read-time">{item.readingMinutes} min read</span>
                      </div>
                      <h3 className="blog-related-title">
                        <span className="blog-title-line">{item.title}</span>
                      </h3>
                      <time className="blog-date" dateTime={item.published}>
                        {formatPostDate(item.published, 'short')}
                      </time>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </PageTransition>
  );
}
