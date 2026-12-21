"use client";

import Link from "next/link";
import { useDashboardData } from "./useDashboardData";

const stages = [
  "Identificada",
  "Primeiro contato",
  "Em negociação",
  "Orçamento enviado",
];

export default function SalesOverview() {
  const { opportunities } = useDashboardData();

  const active = opportunities.filter(
    (item) => !item.deletedAt && stages.includes(item.stage)
  );

  const counts = stages.map((stage) => ({
    stage,
    count: active.filter((item) => item.stage === stage).length,
  }));

  const max = Math.max(1, ...counts.map((item) => item.count));

  return (
    <article className="panel sales-panel">
      <div className="panel-header">
        <div>
          <h2>Funil de oportunidades</h2>
          <p>Distribuição das negociações por etapa.</p>
        </div>

        <Link href="/oportunidades" className="text-action">
          Ver funil →
        </Link>
      </div>

      <div className="funnel-summary">
        <strong>{active.length}</strong>
        <span>oportunidades em andamento</span>
      </div>

      <div className="funnel-list">
        {counts.map((item, index) => (
          <div className="funnel-item" key={item.stage}>
            <div className="funnel-label">
              <span>{item.stage}</span>
              <strong>{item.count}</strong>
            </div>

            <div className="funnel-track">
              <span
                className={`funnel-bar funnel-bar-${index + 1}`}
                style={{ width: `${(item.count / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {active.length === 0 && (
        <div className="dashboard-empty">
          Nenhuma oportunidade em andamento.
          <Link href="/oportunidades">Cadastrar oportunidade</Link>
        </div>
      )}
    </article>
  );
}
