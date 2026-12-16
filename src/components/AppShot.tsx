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
  return (
    <span className={`app-shot${extra}`} aria-hidden={hidden || undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP export of the app screen */}
      <img
        className="shot-l"
        src={`${base}-light.webp`}
        alt={alt}
        width={600}
        height={1300}
        loading={loading}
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
        decoding="async"
      />
    </span>
  );
}
