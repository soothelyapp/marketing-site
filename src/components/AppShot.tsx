type Props = {
  base: string;
  alt: string;
  className?: string;
  eager?: boolean;
  hidden?: boolean;
};

export function AppShot({ base, alt, className, eager = false, hidden }: Props) {
  const extra = className ? ` ${className}` : '';
  const loading = eager ? 'eager' : 'lazy';
  // Dark is the default theme, so only its screen is fetched eagerly. The light one loads
  // lazily, which a display:none image never triggers, so each visitor downloads one.
  return (
    <span className={`app-shot${extra}`} aria-hidden={hidden || undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP export of the app screen */}
      <img
        className="shot-l"
        src={`${base}-light.webp`}
        alt={alt}
        width={600}
        height={1300}
        loading="lazy"
        decoding="async"
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP export of the app screen */}
      <img
        className="shot-d"
        src={`${base}-dark.webp`}
        alt={alt}
        width={600}
        height={1300}
        loading={loading}
        fetchPriority={eager && !hidden ? 'high' : undefined}
        decoding="async"
      />
    </span>
  );
}
