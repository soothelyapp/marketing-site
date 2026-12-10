import type { SiteContent } from '@/lib/site';

const SOCIAL: [keyof SiteContent['social'], string][] = [['instagram', 'Instagram'], ['linkedin', 'LinkedIn'], ['x', 'X'], ['youtube', 'YouTube']];

// Contact details and social links come from the admin (site settings); empty ones are hidden.
export function Footer({ site }: { site: SiteContent }) {
  const links = SOCIAL.filter(([k]) => site.social[k]);
  return (
    <footer className="foot" data-roam="sleep" data-roam-anchor=".brand" data-roam-at="1,1,64,4" data-roam-say="Bye for now. Rest well.">
      <div className="wrap">
        <a className="brand" href="#top" style={{ fontSize: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- brand mark SVG */}
          <img src="/brand/sooth.svg" alt="" width={1336} height={775} style={{ width: 38 }} />
          {site.settings.siteName}
        </a>
        <div className="foot-info">
          <p>{site.settings.tagline}</p>
          <p className="foot-links">
            {site.settings.contactEmail && <a href={`mailto:${site.settings.contactEmail}`}>{site.settings.contactEmail}</a>}
            {site.settings.contactPhone && <a href={`tel:${site.settings.contactPhone.replace(/\s/g, '')}`}>{site.settings.contactPhone}</a>}
            {links.map(([k, label]) => <a key={k} href={site.social[k]} rel="noopener" target="_blank">{label}</a>)}
          </p>
          <p>{site.settings.siteName} is a wellbeing app, not a medical service.</p>
        </div>
      </div>
    </footer>
  );
}
