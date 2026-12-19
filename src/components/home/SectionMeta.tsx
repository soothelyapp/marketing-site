type Props = {
  label: string;
  index?: string;
};

// Souma-style section header row: plain uppercase label left, thin index right.
export function SectionMeta({ label, index }: Props) {
  return (
    <div className="sm-meta">
      <p className="sm-label">{label}</p>
      {index && <span className="sm-index">{index}</span>}
    </div>
  );
}
