import { Fragment, type ElementType } from 'react';

// A heading made of words that can rise in (motion: `.w > span`). Written as parts, where a
// part in an array is emphasised: ['A soft place to ', ['land'], ', whenever you need one.'].
// Punctuation that starts a part stays glued to the word before it, so a line never breaks
// before a comma.
type Part = string | [string];

export function Display({ as: Tag = 'h2', parts, className = 'display', id }: { as?: ElementType; parts: Part[]; className?: string; id?: string }) {
  const words: { text: string; em: boolean }[] = [];
  for (const p of parts) {
    const em = Array.isArray(p);
    for (const t of (em ? p[0] : p).split(/\s+/).filter(Boolean)) words.push({ text: t, em });
  }
  // group punctuation-only tokens with the word before them
  const groups: { text: string; em: boolean }[][] = [];
  for (const w of words) {
    if (/^[,.;:!?’'”)]+/.test(w.text) && groups.length) groups[groups.length - 1].push(w);
    else groups.push([w]);
  }
  const word = (w: { text: string; em: boolean }, k: number) => {
    const inner = <span className="w"><span>{w.text}</span></span>;
    return <Fragment key={k}>{w.em ? <em>{inner}</em> : inner}</Fragment>;
  };
  return (
    <Tag className={className} id={id} aria-label={words.map((w) => w.text).join(' ').replace(/ ([,.;:!?])/g, '$1')}>
      {groups.map((g, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          {g.length === 1 ? word(g[0], 0) : <span style={{ whiteSpace: 'nowrap' }}>{g.map(word)}</span>}
        </Fragment>
      ))}
    </Tag>
  );
}
