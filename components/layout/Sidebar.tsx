"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import Brand from "../ui/Brand";
import { menu } from "../../data/dashboard";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <Brand />
      </div>

      <div className="workspace-switch">
        <div className="workspace-avatar">LH</div>
        <div className="workspace-info">
          <strong>Meu workspace</strong>
          <span>Plano individual</span>
        </div>
        <span className="switch-chevron">⌄</span>
      </div>

      <nav className="main-nav">
        {menu.map((group) => (
          <div className="nav-group" key={group.section}>
            <div className="nav-heading">{group.section}</div>

            {group.items.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  href={item.href}
                  key={item.label}
                  className={`nav-item ${isActive ? "active" : ""}`}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span>{item.label}</span>

                  {item.count && (
                    <span className="nav-count">{item.count}</span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="help-card">
          <div className="help-icon">?</div>
          <strong>Precisa de ajuda?</strong>
          <span>Acesse nossa central de ajuda.</span>
          <button>
            Explorar ajuda <span>→</span>
          </button>
        </div>

        <div className="user-profile">
          <div className="user-avatar">LH</div>
          <div className="user-info">
            <strong>Luiz Henrique</strong>
            <span>Administrador</span>
          </div>
          <span className="profile-menu">···</span>
        </div>
      </div>
    </aside>
  );
}
