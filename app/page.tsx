import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

import Welcome from "../components/dashboard/Welcome";
import MetricsGrid from "../components/dashboard/MetricsGrid";
import SalesOverview from "../components/dashboard/SalesOverview";
import GoalPanel from "../components/dashboard/GoalPanel";
import AgendaPanel from "../components/dashboard/AgendaPanel";
import RadarPanel from "../components/dashboard/RadarPanel";
import OpportunitiesTable from "../components/dashboard/OpportunitiesTable";

export default function Home() {
  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-area">
        <Topbar />

        <div className="dashboard-content">
          <Welcome />

          <MetricsGrid />

          <section className="main-grid">
            <SalesOverview />
            <GoalPanel />
          </section>

          <section className="bottom-grid">
            <AgendaPanel />
            <RadarPanel />
          </section>

          <OpportunitiesTable />

          <footer className="dashboard-footer">
            <span>© 2026 NEXORA · Inteligência Comercial</span>
            <span>Todos os dados exibidos são ilustrativos.</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
