import { Fragment, type ReactNode } from 'react';
import Link from 'next/link';
import { Display } from './Display';
import {
  LEGAL_DRAFT_NOTICE,
  LEGAL_LAST_UPDATED,
  LEGAL_PLACEHOLDERS,
  type LegalDocument,
} from '@/content/legal';

const INLINE_TOKEN_RE =
  /(\{\{email\}\}|\{\{link:[^|}]+\|[^}]+\}\}|\{\{tel:[^|}]+\|[^}]+\}\}|\[(?:Company legal name|Registered address|Grievance Officer name|City)\])/g;

function renderInline(text: string, contactEmail: string): ReactNode[] {
  const parts = text.split(INLINE_TOKEN_RE);
  return parts.map((part, i) => {
    if (!part) return null;
    if (part === '{{email}}') {
      if (contactEmail) {
        return (
          <a key={i} className="legal-link" href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>
        );
      }
      return (
        <mark key={i} className="legal-placeholder">
          [Contact email]
        </mark>
      );
    }
    if (part.startsWith('{{link:') && part.endsWith('}}')) {
      const inner = part.slice(7, -2);
      const sep = inner.indexOf('|');
      if (sep > 0) {
        const href = inner.slice(0, sep);
        const label = inner.slice(sep + 1);
        return (
          <Link key={i} className="legal-link" href={href}>
            {label}
          </Link>
        );
      }
    }
    if (part.startsWith('{{tel:') && part.endsWith('}}')) {
      const inner = part.slice(6, -2);
      const sep = inner.indexOf('|');
      if (sep > 0) {
        const num = inner.slice(0, sep);
        const label = inner.slice(sep + 1);
        return (
          <a key={i} className="legal-link" href={`tel:${num}`}>
            {label}
          </a>
        );
      }
    }
    if ((LEGAL_PLACEHOLDERS as readonly string[]).includes(part)) {
      return (
        <mark key={i} className="legal-placeholder">
          {part}
        </mark>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export function LegalPage({ doc, contactEmail }: { doc: LegalDocument; contactEmail: string }) {
  return (
    <section className="sec legal" aria-labelledby="legal-h">
      <div className="wrap legal-wrap">
        <header className="legal-head">
          <div className="eyebrow">{doc.eyebrow}</div>
          <Display as="h1" id="legal-h" className="display h2 legal-title" parts={doc.titleParts} />
          <p className="lede legal-summary">{doc.summary}</p>
          <p className="legal-meta">{LEGAL_LAST_UPDATED}</p>
          <aside className="legal-notice" role="note" aria-label="Draft notice">
            <p>{LEGAL_DRAFT_NOTICE}</p>
          </aside>
        </header>

        <div className="legal-grid">
          <nav className="legal-toc" aria-labelledby="legal-toc-h">
            <p className="legal-toc-title" id="legal-toc-h">On this page</p>
            <ol className="legal-toc-list">
              {doc.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.heading}</a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="legal-body">
            {doc.sections.map((section) => (
              <section key={section.id} className="legal-sec" aria-labelledby={section.id}>
                <h2 id={section.id} className="legal-h2">{section.heading}</h2>
                {section.blocks.map((block, idx) => {
                  if (block.type === 'h3') {
                    return (
                      <h3 key={idx} className="legal-h3">
                        {renderInline(block.text, contactEmail)}
                      </h3>
                    );
                  }
                  if (block.type === 'ul') {
                    return (
                      <ul key={idx} className="legal-list">
                        {block.items.map((item, itemIdx) => (
                          <li key={itemIdx}>{renderInline(item, contactEmail)}</li>
                        ))}
                      </ul>
                    );
                  }
                  return (
                    <p key={idx} className="legal-p">
                      {renderInline(block.text, contactEmail)}
                    </p>
                  );
                })}
              </section>
            ))}
          </article>
        </div>
      </div>
    </section>
  );
}
