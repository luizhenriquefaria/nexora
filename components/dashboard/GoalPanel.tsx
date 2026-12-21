"use client";

import Link from "next/link";
import { useDashboardData } from "./useDashboardData";

export default function GoalPanel() {
  const { clients } = useDashboardData();

  const statuses = [
    { label: "Ativos", value: "Ativo", color: "active" },
    { label: "Prospects", value: "Prospect", color: "prospect" },
    { label: "Inativos", value: "Inativo", color: "inactive" },
  ];

  const total = clients.length;

  return (
    <article className="panel goal-panel">
      <div className="panel-header">
        <div>
          <h2>Carteira de clientes</h2>
          <p>Distribuição por situação cadastral.</p>
        </div>

        <Link href="/clientes" className="text-action">
          Ver clientes →
        </Link>
      </div>

      <div className="client-total">
        <strong>{total}</strong>
        <span>clientes cadastrados</span>
      </div>

      <div className="client-status-list">
        {statuses.map((status) => {
          const count = clients.filter(
            (client) => client.status === status.value
          ).length;

          const percentage = total > 0 ? (count / total) * 100 : 0;

          return (
            <div className="client-status-item" key={status.value}>
              <div className="client-status-heading">
                <span>
                  <i className={`client-status-dot ${status.color}`} />
                  {status.label}
                </span>
                <strong>{count}</strong>
              </div>

              <div className="client-status-track">
                <span
                  className={status.color}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {total === 0 && (
        <div className="dashboard-empty">
          Nenhum cliente cadastrado.
        </div>
      )}
    </article>
  );
}
