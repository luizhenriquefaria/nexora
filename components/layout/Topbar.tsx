import Icon from "../ui/Icon";

type TopbarProps = {
  title?: string;
};

export default function Topbar({ title = "Visão geral" }: TopbarProps) {
  return (
    <header className="topbar">
      <div className="breadcrumb" aria-label={`Página atual: ${title}`}>
        <span>Workspace</span>
        <Icon>
          <path d="m9 18 6-6-6-6" />
        </Icon>
        <strong>{title}</strong>
      </div>

      <div className="topbar-actions">
        <div className="topbar-avatar" title="Luiz Henrique">
          LH
        </div>
      </div>
    </header>
  );
}
