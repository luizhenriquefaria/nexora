"use client";

import Link from "next/link";
import { useDashboardData } from "./useDashboardData";

const openStages = [
  "Identificada",
  "Primeiro contato",
  "Em negociação",
  "Orçamento enviado",
];

function money(value: number) {
  return (value / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

export default function MetricsGrid() {
  const { clients, opportunities, activities } = useDashboardData();

  const activeClients = clients.filter(
    (client) => client.status === "Ativo"
  ).length;

  const openOpportunities = opportunities.filter(
    (item) => !item.deletedAt && openStages.includes(item.stage)
  );

  const pipelineValue = openOpportunities.reduce(
    (sum, item) => sum + item.potentialAmountCents,
    0
  );

  const pendingActivities = activities.filter(
    (activity) => activity.status === "Pendente"
  ).length;

  const metrics = [
    {
      label: "Clientes ativos",
      value: activeClients.toLocaleString("pt-BR"),
      description: "Cadastros com situação ativa",
      icon: "♧",
      color: "green",
      href: "/clientes",
    },
    {
      label: "Oportunidades abertas",
      value: openOpportunities.length.toLocaleString("pt-BR"),
      description: "Negociações em andamento",
      icon: "◎",
      color: "gold",
      href: "/oportunidades",
    },
    {
      label: "Potencial em negociação",
      value: money(pipelineValue),
      description: "Soma dos valores em aberto",
      icon: "↗",
      color: "blue",
      href: "/oportunidades",
    },
    {
      label: "Atividades pendentes",
      value: pendingActivities.toLocaleString("pt-BR"),
      description: "Tarefas ainda não concluídas",
      icon: "◷",
      color: "purple",
      href: "/agenda",
    },
  ];

  return (
    <section className="metrics-grid" aria-label="Resumo da operação">
      {metrics.map((metric) => (
        <Link
          href={metric.href}
          className="metric-card dashboard-metric-link"
          key={metric.label}
        >
          <div className="metric-top">
            <span>{metric.label}</span>
            <span className={`metric-icon ${metric.color}`}>
              {metric.icon}
            </span>
          </div>

          <div className="metric-value dashboard-metric-value">
            {metric.value}
          </div>

          <div className="metric-description">
            {metric.description}
          </div>
        </Link>
      ))}
    </section>
  );
}
