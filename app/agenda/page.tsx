
"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";

type ActivityType = "Visita" | "Ligação" | "Reunião" | "Tarefa";
type ActivityStatus = "Pendente" | "Concluída";

type Activity = {
  id: number;
  title: string;
  type: ActivityType;
  client: string;
  date: string;
  time: string;
  description: string;
  status: ActivityStatus;
};

type ActivityForm = Omit<Activity, "id" | "status">;

type ClientOption = {
  id: number;
  name: string;
};

const emptyForm: ActivityForm = {
  title: "",
  type: "Visita",
  client: "",
  date: "",
  time: "",
  description: "",
};

export default function AgendaPage() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [clientOptions, setClientOptions] = useState<ClientOption[]>([]);
  const [storageLoaded, setStorageLoaded] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [typeFilter, setTypeFilter] = useState("Todos");
  const [today, setToday] = useState("");
  const [form, setForm] = useState<ActivityForm>(emptyForm);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("nexora-agenda");

      if (saved) {
        setActivities(JSON.parse(saved) as Activity[]);
      }
    } catch {
      console.error("Não foi possível carregar as atividades.");
    } finally {
      setStorageLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!storageLoaded) return;

    localStorage.setItem("nexora-agenda", JSON.stringify(activities));
  }, [activities, storageLoaded]);

  useEffect(() => {
    const currentDate = new Date();

    const formattedDate = [
      currentDate.getFullYear(),
      String(currentDate.getMonth() + 1).padStart(2, "0"),
      String(currentDate.getDate()).padStart(2, "0"),
    ].join("-");

    setToday(formattedDate);
  }, []);

  function loadClients() {
    try {
      const savedClients = localStorage.getItem("nexora-clients");

      if (!savedClients) {
        setClientOptions([]);
        return;
      }

      const parsedClients = JSON.parse(savedClients);

      if (!Array.isArray(parsedClients)) {
        setClientOptions([]);
        return;
      }

      const validClients = parsedClients.filter(
        (client): client is ClientOption =>
          typeof client.id === "number" &&
          typeof client.name === "string" &&
          client.name.trim() !== ""
      );

      setClientOptions(validClients);
    } catch {
      console.error("Não foi possível carregar os clientes.");
      setClientOptions([]);
    }
  }

  function openNewActivity() {
    loadClients();
    setForm(emptyForm);
    setEditingId(null);
    setModalOpen(true);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      form.client &&
      !clientOptions.some((client) => client.name === form.client)
    ) {
      alert("Selecione um cliente cadastrado na sua base.");
      return;
    }

    if (editingId !== null) {
      setActivities((current) =>
        current.map((activity) =>
          activity.id === editingId
            ? { ...activity, ...form }
            : activity
        )
      );
    } else {
      const newActivity: Activity = {
        id: Math.max(0, ...activities.map((item) => item.id)) + 1,
        ...form,
        status: "Pendente",
      };

      setActivities((current) => [...current, newActivity]);
    }

    setForm(emptyForm);
    setEditingId(null);
    setModalOpen(false);
  }

  function handleEdit(activity: Activity) {
    loadClients();

    setForm({
      title: activity.title,
      type: activity.type,
      client: activity.client,
      date: activity.date,
      time: activity.time,
      description: activity.description,
    });

    setEditingId(activity.id);
    setModalOpen(true);
  }

  function handleDelete(activity: Activity) {
    const confirmed = window.confirm(
      `Deseja excluir a atividade "${activity.title}"?`
    );

    if (!confirmed) return;

    setActivities((current) =>
      current.filter((item) => item.id !== activity.id)
    );
  }

  function toggleStatus(activity: Activity) {
    setActivities((current) =>
      current.map((item) =>
        item.id === activity.id
          ? {
              ...item,
              status:
                item.status === "Pendente" ? "Concluída" : "Pendente",
            }
          : item
      )
    );
  }

  const sortedActivities = [...activities].sort((a, b) =>
    `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`)
  );

  const todayCount = activities.filter(
    (activity) => activity.date === today
  ).length;

  const pendingCount = activities.filter(
    (activity) => activity.status === "Pendente"
  ).length;

  const completedCount = activities.filter(
    (activity) => activity.status === "Concluída"
  ).length;

  const overdueCount = activities.filter(
    (activity) =>
      activity.status === "Pendente" &&
      activity.date !== "" &&
      activity.date < today
  ).length;

  const filteredActivities = sortedActivities.filter((activity) => {
    const matchesStatus =
      statusFilter === "Todos" || activity.status === statusFilter;

    const matchesType =
      typeFilter === "Todos" || activity.type === typeFilter;

    return matchesStatus && matchesType;
  });

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-content">
        <Topbar title="Agenda" />

        <section className="page-content">
          <div className="page-heading">
            <div>
              <span className="eyebrow">ORGANIZAÇÃO COMERCIAL</span>
              <h1>Agenda</h1>
              <p>Organize seus compromissos e atividades comerciais.</p>
            </div>

            <button
              type="button"
              className="primary-button"
              onClick={openNewActivity}
            >
              + Nova atividade
            </button>
          </div>

          <div className="agenda-overview">
            <article className="metric-card">
              <span>Atividades de hoje</span>
              <strong>{todayCount}</strong>
            </article>

            <article className="metric-card">
              <span>Pendentes</span>
              <strong>{pendingCount}</strong>
            </article>

            <article className="metric-card">
              <span>Concluídas</span>
              <strong>{completedCount}</strong>
            </article>

            <article className="metric-card">
              <span>Atrasadas</span>
              <strong>{overdueCount}</strong>
            </article>
          </div>

          <section className="agenda-panel">
            <div className="section-heading">
              <div>
                <h2>Atividades</h2>
                <p>Seus compromissos e tarefas cadastrados.</p>
              </div>
            </div>

            <div className="agenda-filters">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="Todos">Todos os status</option>
                <option value="Pendente">Pendentes</option>
                <option value="Concluída">Concluídas</option>
              </select>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
              >
                <option value="Todos">Todos os tipos</option>
                <option value="Visita">Visitas</option>
                <option value="Ligação">Ligações</option>
                <option value="Reunião">Reuniões</option>
                <option value="Tarefa">Tarefas</option>
              </select>
            </div>

            {filteredActivities.length === 0 ? (
              <div className="empty-state">
                <h3>
                  {activities.length === 0
                    ? "Nenhuma atividade cadastrada"
                    : "Nenhuma atividade encontrada"}
                </h3>
                <p>
                  {activities.length === 0
                    ? "Cadastre sua primeira atividade para organizar sua rotina."
                    : "Tente alterar os filtros para encontrar outras atividades."}
                </p>
              </div>
            ) : (
              <div className="agenda-list">
                {filteredActivities.map((activity) => {
                  const isOverdue =
                    activity.status === "Pendente" &&
                    activity.date !== "" &&
                    activity.date < today;

                  return (
                    <article
                      className={`agenda-item ${
                        activity.status === "Concluída"
                          ? "completed"
                          : isOverdue
                            ? "overdue"
                            : "pending"
                      }`}
                      key={activity.id}
                    >
                      <div className="agenda-item-info">
                        <div className="agenda-item-heading">
                          <h3>{activity.title}</h3>

                          <span
                            className={`activity-status ${
                              isOverdue
                                ? "atrasada"
                                : activity.status.toLowerCase()
                            }`}
                          >
                            {isOverdue ? "Atrasada" : activity.status}
                          </span>
                        </div>

                        {activity.client && (
                          <p className="agenda-client">
                            <span>Cliente</span>
                            {activity.client}
                          </p>
                        )}

                        <div className="agenda-item-details">
                          <span className="agenda-type">{activity.type}</span>

                          <span className="agenda-date">
                            {activity.date
                              ? new Date(
                                  `${activity.date}T12:00:00`
                                ).toLocaleDateString("pt-BR")
                              : "Sem data"}
                            {activity.time ? ` · ${activity.time}` : ""}
                          </span>
                        </div>

                        {activity.description && (
                          <p className="agenda-description">
                            {activity.description}
                          </p>
                        )}
                      </div>

                      <div className="agenda-item-actions">
                        <button
                          type="button"
                          onClick={() => toggleStatus(activity)}
                        >
                          {activity.status === "Pendente"
                            ? "Concluir"
                            : "Reabrir"}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleEdit(activity)}
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          className="delete"
                          onClick={() => handleDelete(activity)}
                        >
                          Excluir
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </section>
      </main>

      {modalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>
                {editingId !== null ? "Editar atividade" : "Nova atividade"}
              </h2>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Fechar"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>
                Título
                <input
                  required
                  value={form.title}
                  onChange={(event) =>
                    setForm({ ...form, title: event.target.value })
                  }
                  placeholder="Ex.: Visitar cliente"
                />
              </label>

              <label>
                Tipo de atividade
                <select
                  value={form.type}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      type: event.target.value as ActivityType,
                    })
                  }
                >
                  <option value="Visita">Visita</option>
                  <option value="Ligação">Ligação</option>
                  <option value="Reunião">Reunião</option>
                  <option value="Tarefa">Tarefa</option>
                </select>
              </label>

              <label>
                Cliente (opcional)
                <select
                  value={form.client}
                  onChange={(event) =>
                    setForm({ ...form, client: event.target.value })
                  }
                >
                  <option value="">Sem cliente vinculado</option>

                  {clientOptions.map((client) => (
                    <option key={client.id} value={client.name}>
                      {client.name}
                    </option>
                  ))}
                </select>
              </label>

              <div className="form-row">
                <label>
                  Data
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(event) =>
                      setForm({ ...form, date: event.target.value })
                    }
                  />
                </label>

                <label>
                  Horário
                  <input
                    type="time"
                    value={form.time}
                    onChange={(event) =>
                      setForm({ ...form, time: event.target.value })
                    }
                  />
                </label>
              </div>

              <label>
                Descrição
                <textarea
                  value={form.description}
                  onChange={(event) =>
                    setForm({ ...form, description: event.target.value })
                  }
                  placeholder="Detalhes da atividade..."
                  rows={3}
                />
              </label>

              <div className="modal-actions">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                >
                  Cancelar
                </button>

                <button type="submit" className="primary-button">
                  {editingId !== null
                    ? "Salvar alterações"
                    : "Cadastrar atividade"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
