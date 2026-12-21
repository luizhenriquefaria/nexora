"use client";

import Link from "next/link";
import SectionTitle from "../ui/SectionTitle";
import { useDashboardData } from "./useDashboardData";

function money(value: number) {
  return (value / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export default function OpportunitiesTable() {
  const { opportunities, clients } = useDashboardData();

  const items = opportunities
    .filter(
      (item) =>
        !item.deletedAt &&
        !["Ganha", "Perdida"].includes(item.stage)
    )
    .sort((a, b) => {
      const priority = { Alta: 0, Média: 1, Baixa: 2 };
      return priority[a.priority] - priority[b.priority];
    })
    .slice(0, 5);

  return (
    <section className="panel opportunities-panel">
      <SectionTitle
        title="Oportunidades em destaque"
        action="Ver todas"
        actionHref="/oportunidades"
      />

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>CLIENTE</th>
              <th>OPORTUNIDADE</th>
              <th>ETAPA</th>
              <th>VALOR POTENCIAL</th>
              <th>PRIORIDADE</th>
            </tr>
          </thead>

          <tbody>
            {items.map((item) => {
              const client = clients.find(
                (entry) => entry.id === item.customerId
              );

              return (
                <tr key={item.id}>
                  <td>
                    <strong>{client?.name ?? "Cliente não encontrado"}</strong>
                  </td>
                  <td>{item.title}</td>
                  <td>{item.stage}</td>
                  <td className="table-value">
                    {money(item.potentialAmountCents)}
                  </td>
                  <td>
                    <span
                      className={`priority-pill ${
                        item.priority === "Alta"
                          ? "red"
                          : item.priority === "Média"
                            ? "gold"
                            : ""
                      }`}
                    >
                      {item.priority}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {items.length === 0 && (
          <div className="dashboard-empty table-empty">
            <strong>Nenhuma oportunidade em andamento.</strong>
            <Link href="/oportunidades">
              Cadastrar primeira oportunidade →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
