
import Icon from "../ui/Icon";

type TopbarProps = {
  title?: string;
};

export default function Topbar({ title = "Visão geral" }: TopbarProps) {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        <span>Workspace</span>
        <b>/</b> {title}
      </div>

      <div className="topbar-actions">
        <div className="search-box">
          <Icon>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </Icon>
          <span>Buscar clientes, produtos...</span>
          <kbd>⌘ K</kbd>
        </div>

        <button className="icon-button" aria-label="Notificações">
          <Icon>
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
            <path d="M10 21h4" />
          </Icon>
          <i />
        </button>

        <div className="topbar-avatar">LH</div>
      </div>
    </header>
  );
}
