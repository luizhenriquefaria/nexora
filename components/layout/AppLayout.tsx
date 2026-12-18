import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import MobileNavigation from "./MobileNavigation";

type AppLayoutProps = {
  children: ReactNode;
  title?: string;
};

export default function AppLayout({
  children,
  title = "Visão geral",
}: AppLayoutProps) {
  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-area main-content">
        <Topbar title={title} />
        {children}
      </main>

      <MobileNavigation />
    </div>
  );
}
