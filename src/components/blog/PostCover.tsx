import Image from 'next/image';
import type { Post } from '@/content/blog/types';
import { BlogCover, type BlogCoverSize } from './BlogCover';

const SIZES: Record<BlogCoverSize, string> = {
  lg: '(max-width: 1100px) 100vw, 1100px',
  md: '(max-width: 760px) 100vw, 480px',
  sm: '320px', // cropped square: the picture is drawn wider than the card
};

// An article's own picture, or its category sketch when it has none.
// In lists the title sits next to the picture, so it is decorative there; pass `described` on the article page.
export function PostCover({ post, size = 'md', described = false, eager = false }: { post: Post; size?: BlogCoverSize; described?: boolean; eager?: boolean }) {
  if (!post.cover) return <BlogCover category={post.category} size={size} />;
  return (
    <div className={`blog-cover blog-cover--${size}`}>
      <Image
        className="blog-cover-img"
        src={post.cover.src}
        alt={described ? post.cover.alt : ''}
        fill
        sizes={SIZES[size]}
        preload={eager}
      />
    </div>
  );
}
