"use client";

import Link from "next/link";
import { useDashboardData } from "./useDashboardData";

function todayISO() {
  const now = new Date();
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
}

export default function RadarPanel() {
  const { opportunities, clients } = useDashboardData();
  const today = todayISO();

  const attention = opportunities
    .filter((item) => {
      if (item.deletedAt) return false;
      if (["Ganha", "Perdida"].includes(item.stage)) return false;

      const overdue =
        Boolean(item.nextActionDate) && item.nextActionDate < today;

      return item.priority === "Alta" || overdue;
    })
    .sort((a, b) => {
      const aOverdue =
        Boolean(a.nextActionDate) && a.nextActionDate < today;
      const bOverdue =
        Boolean(b.nextActionDate) && b.nextActionDate < today;

      const priorityOrder = (priority: string) =>
        priority === "Alta" ? 0 : priority === "Média" ? 1 : 2;

      return (
        Number(bOverdue) - Number(aOverdue) ||
        priorityOrder(a.priority) - priorityOrder(b.priority) ||
        (a.nextActionDate || "9999-12-31").localeCompare(
          b.nextActionDate || "9999-12-31"
        )
      );
    })
    .slice(0, 3);

  return (
    <article className="panel radar-panel">
      <div className="radar-heading">
        <div className="radar-symbol">!</div>

        <div>
          <h2>Atenção comercial</h2>
          <p>Negociações prioritárias ou atrasadas.</p>
        </div>

        <span className="radar-badge">
          {attention.length} {attention.length === 1 ? "item" : "itens"}
        </span>
      </div>

      {attention.length > 0 ? (
        <div className="attention-list">
          {attention.map((item) => {
            const client = clients.find(
              (entry) => entry.id === item.customerId
            );

            const overdue =
              Boolean(item.nextActionDate) &&
              item.nextActionDate < today;

            return (
              <div className="attention-item" key={item.id}>
                <div className="attention-item-main">
                  <strong>{item.title}</strong>
                  <span>{client?.name ?? "Cliente não encontrado"}</span>
                  <small>
                    {overdue
                      ? "Ação atrasada"
                      : `Prioridade ${item.priority.toLowerCase()}`}
                    {item.nextAction ? ` · ${item.nextAction}` : ""}
                  </small>
                </div>
                <span className={`attention-tag ${overdue ? "overdue" : ""}`}>
                  {overdue ? "Atrasada" : "Alta"}
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="dashboard-empty attention-empty">
          <strong>Nenhuma pendência prioritária identificada.</strong>
          <span>
            O painel considera prioridade alta e ações com data vencida.
          </span>
        </div>
      )}

      <div className="radar-footer">
        <span>Baseado nas oportunidades cadastradas.</span>
        <Link href="/oportunidades">Ver oportunidades →</Link>
      </div>
    </article>
  );
}
