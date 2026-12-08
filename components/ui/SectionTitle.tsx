
type SectionTitleProps = {
  title: string;
  action?: string;
};

export default function SectionTitle({
  title,
  action,
}: SectionTitleProps) {
  return (
    <div className="section-title">
      <h2>{title}</h2>
      {action && (
        <button className="text-action">
          {action} <span>→</span>
        </button>
      )}
    </div>
  );
}
