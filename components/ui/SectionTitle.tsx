
import Link from "next/link";

type SectionTitleProps = {
  title: string;
  action?: string;
  actionHref?: string;
};

export default function SectionTitle({
  title,
  action,
  actionHref,
}: SectionTitleProps) {
  return (
    <div className="section-title">
      <h2>{title}</h2>

      {action && (
        actionHref ? (
          <Link href={actionHref} className="text-action">
            {action} <span>→</span>
          </Link>
        ) : (
          <button className="text-action" type="button">
            {action} <span>→</span>
          </button>
        )
      )}
    </div>
  );
}
