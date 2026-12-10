import { ThemeToggle } from './ThemeToggle';

export function Header({ siteName }: { siteName: string }) {
  return (
    <header className="nav">
      <div className="wrap">
        <a className="brand" href="#top">
          {/* eslint-disable-next-line @next/next/no-img-element -- brand mark SVG */}
          <img src="/brand/sooth.svg" alt="" width={1336} height={775} />
          {siteName}
        </a>
        <nav className="nav-links" aria-label="Sections">
          <a href="#breathe">Breathe</a>
          <a href="#features">Inside the app</a>
          <a href="#day">Your day</a>
          <a href="#safety">Safety</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="nav-end">
          <ThemeToggle />
          <a className="btn" href="#join" data-magnet>Join the early list</a>
        </div>
      </div>
    </header>
  );
}
