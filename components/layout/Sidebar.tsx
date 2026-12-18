"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import Brand from "../ui/Brand";
import { menu } from "../../data/dashboard";

const implementedPaths = new Set([
  "/",
  "/clientes",
  "/agenda",
  "/rotas",
  "/oportunidades",
]);

export default function Sidebar() {
  const pathname = usePathname();

  const visibleGroups = menu
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        implementedPaths.has(item.href)
      ),
    }))
    .filter((group) => group.items.length > 0);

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
      </div>

      <nav className="main-nav" aria-label="Navegação principal">
        {visibleGroups.map((group) => (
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
                  className={`nav-item${isActive ? " active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span className="nav-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="nav-label">{item.label}</span>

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
        <div className="user-profile">
          <div className="user-avatar">LH</div>
          <div className="user-info">
            <strong>Luiz Henrique</strong>
            <span>Administrador</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
