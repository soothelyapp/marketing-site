type Props = {
  label: string;
};

// Quiet section label above a section's heading.
export function SectionMeta({ label }: Props) {
  return (
    <div className="sm-meta">
      <p className="sm-label">{label}</p>
    </div>
  );
}
