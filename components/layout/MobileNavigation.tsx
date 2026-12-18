"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { label: "Início", href: "/", icon: "⌂" },
  { label: "Clientes", href: "/clientes", icon: "♧" },
  { label: "Agenda", href: "/agenda", icon: "▦" },
  { label: "Rotas", href: "/rotas", icon: "⌖" },
  { label: "Oportunidades", href: "/oportunidades", icon: "◎" },
];

export default function MobileNavigation() {
  const pathname = usePathname();

  return (
    <nav className="mobile-navigation" aria-label="Navegação principal">
      {items.map((item) => {
        const active =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href ||
              pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`mobile-navigation-item${active ? " active" : ""}`}
            aria-current={active ? "page" : undefined}
          >
            <span className="mobile-navigation-icon" aria-hidden="true">
              {item.icon}
            </span>
            <span className="mobile-navigation-label">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
