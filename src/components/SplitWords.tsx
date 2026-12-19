import { Fragment } from 'react';

// Renders text as individually animatable word spans while keeping an unmodified
// visually-hidden copy so screen readers read the full sentence naturally.
export function SplitWords({ text }: { text: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      <span className="sr">{text}</span>
      <span className="sm-words" aria-hidden="true">
        {words.map((word, idx) => (
          <Fragment key={idx}>
            {idx > 0 && ' '}
            <span className="sm-word">{word}</span>
          </Fragment>
        ))}
      </span>
    </>
  );
}
