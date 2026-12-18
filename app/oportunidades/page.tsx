"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import { getClients, subscribeToClients, type Client } from "@/lib/storage/clients";
import {
  getOpportunitiesSnapshot,
  getOpportunityHistorySnapshot,
  saveOpportunities,
  saveOpportunityHistory,
  subscribeToOpportunities,
  deleteOpportunity,
  restoreOpportunity,
  type Opportunity,
  type OpportunityHistory,
  type OpportunityStage,
  type OpportunityPriority,
  type OpportunityLossReason,
} from "@/lib/storage/opportunities";

const stages: OpportunityStage[] = [
  "Identificada", "Primeiro contato", "Em negociação",
  "Orçamento enviado", "Ganha", "Perdida",
];

const priorities: OpportunityPriority[] = ["Baixa", "Média", "Alta"];

const lossReasons: OpportunityLossReason[] = [
  "Preço", "Prazo", "Concorrente", "Falta de estoque",
  "Desistência do cliente", "Sem retorno", "Outro",
];

const emptyForm = {
  customerId: "",
  title: "",
  needDescription: "",
  potentialAmount: "",
  probability: "",
  stage: "Identificada" as OpportunityStage,
  priority: "Média" as OpportunityPriority,
  nextAction: "",
  nextActionDate: "",
  lossReason: "" as OpportunityLossReason | "",
  lossDescription: "",
  competitorName: "",
  recoveryPotential: "" as "Baixo" | "Médio" | "Alto" | "",
  recoveryNotes: "",
};

type OpportunityForm = typeof emptyForm;

const EMPTY_OPPORTUNITIES: Opportunity[] = [];
const EMPTY_HISTORY: OpportunityHistory[] = [];

function money(cents: number) {
  return (cents / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function formatDate(value: string) {
  if (!value) return "—";
  return new Date(`${value}T12:00:00`).toLocaleDateString("pt-BR");
}

export default function OpportunitiesPage() {
  const opportunities = useSyncExternalStore(
    (callback) => subscribeToOpportunities(() => callback()),
    getOpportunitiesSnapshot,
    () => EMPTY_OPPORTUNITIES
  );

  const history = useSyncExternalStore(
    (callback) => subscribeToOpportunities(() => callback()),
    getOpportunityHistorySnapshot,
    () => EMPTY_HISTORY
  );

  const [clients, setClients] = useState<Client[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showTrash, setShowTrash] = useState(false);
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("Todos");
  const [priorityFilter, setPriorityFilter] = useState("Todas");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [form, setForm] = useState<OpportunityForm>(emptyForm);

  useEffect(() => {
    const load = () => setClients(getClients());
    load();
    return subscribeToClients(load);
  }, []);

  const active = opportunities.filter((item) => !item.deletedAt);
  const deleted = opportunities.filter((item) => Boolean(item.deletedAt));

  const visible = (showTrash ? deleted : active)
    .filter((item) => {
      const clientName = clients.find((client) => client.id === item.customerId)?.name ?? "";
      const term = search.trim().toLocaleLowerCase("pt-BR");

      return (
        (!term || `${item.title} ${clientName}`.toLocaleLowerCase("pt-BR").includes(term)) &&
        (stageFilter === "Todos" || item.stage === stageFilter) &&
        (priorityFilter === "Todas" || item.priority === priorityFilter)
      );
    })
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  const selected = opportunities.find((item) => item.id === selectedId);
  const selectedHistory = history
    .filter((item) => item.opportunityId === selectedId)
    .sort((a, b) => b.changedAt.localeCompare(a.changedAt));

  function addHistory(
    opportunityId: number,
    previousStage: OpportunityStage | null,
    newStage: OpportunityStage,
    reason: string
  ) {
    const current = getOpportunityHistorySnapshot();

    const entry: OpportunityHistory = {
      id: Math.max(0, ...current.map((item) => item.id)) + 1,
      opportunityId,
      previousStage,
      newStage,
      changeReason: reason,
      changedAt: new Date().toISOString(),
    };

    saveOpportunityHistory([...current, entry]);
  }

  function openNew() {
    setForm(emptyForm);
    setEditingId(null);
    setModalOpen(true);
  }

  function openEdit(item: Opportunity) {
    setForm({
      customerId: String(item.customerId),
      title: item.title,
      needDescription: item.needDescription,
      potentialAmount: (item.potentialAmountCents / 100).toFixed(2),
      probability: String(item.probability),
      stage: item.stage,
      priority: item.priority,
      nextAction: item.nextAction,
      nextActionDate: item.nextActionDate,
      lossReason: item.lossReason ?? "",
      lossDescription: item.lossDescription ?? "",
      competitorName: item.competitorName ?? "",
      recoveryPotential: item.recoveryPotential ?? "",
      recoveryNotes: item.recoveryNotes ?? "",
    });

    setEditingId(item.id);
    setModalOpen(true);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const customerId = Number(form.customerId);

    if (!clients.some((client) => client.id === customerId && client.status !== "Inativo")) {
      window.alert("Selecione um cliente cadastrado e ativo.");
      return;
    }

    if (form.stage === "Perdida" && !form.lossReason) {
      window.alert("Informe o motivo da perda.");
      return;
    }

    if (form.lossReason === "Outro" && !form.lossDescription.trim()) {
      window.alert("Descreva o motivo da perda.");
      return;
    }

    const now = new Date().toISOString();

    const data = {
      customerId,
      title: form.title.trim(),
      needDescription: form.needDescription.trim(),
      potentialAmountCents: Math.round(Number(form.potentialAmount || 0) * 100),
      probability: Number(form.probability),
      stage: form.stage,
      priority: form.priority,
      nextAction: form.nextAction.trim(),
      nextActionDate: form.nextActionDate,
      lossReason: form.lossReason || undefined,
      lossDescription: form.lossDescription.trim() || undefined,
      competitorName: form.competitorName.trim() || undefined,
      recoveryPotential: form.recoveryPotential || undefined,
      recoveryNotes: form.recoveryNotes.trim() || undefined,
    };

    if (editingId !== null) {
      const previous = opportunities.find((item) => item.id === editingId);
      if (!previous) return;

      saveOpportunities(opportunities.map((item) =>
        item.id === editingId ? { ...item, ...data, updatedAt: now } : item
      ));

      if (previous.stage !== data.stage) {
        addHistory(editingId, previous.stage, data.stage, "Etapa alterada pelo usuário.");
      }
    } else {
      const id = Math.max(0, ...opportunities.map((item) => item.id)) + 1;

      const created: Opportunity = {
        id,
        ...data,
        createdAt: now,
        updatedAt: now,
      };

      saveOpportunities([created, ...opportunities]);
      addHistory(id, null, created.stage, "Oportunidade criada.");
    }

    setModalOpen(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  function handleDelete(item: Opportunity) {
    if (!window.confirm(`Mover "${item.title}" para a lixeira?`)) return;
    deleteOpportunity(item.id);
    if (selectedId === item.id) setSelectedId(null);
  }

  const openCount = active.filter((item) =>
    !["Ganha", "Perdida"].includes(item.stage)
  ).length;

  const wonCount = active.filter((item) => item.stage === "Ganha").length;
  const lostCount = active.filter((item) => item.stage === "Perdida").length;

  const pipelineValue = active
    .filter((item) => !["Ganha", "Perdida"].includes(item.stage))
    .reduce((sum, item) => sum + item.potentialAmountCents, 0);

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-content">
        <Topbar title="Oportunidades" />

        <section className="page-content opportunities-page">
          <div className="page-heading">
            <div>
              <span className="eyebrow">GESTÃO COMERCIAL</span>
              <h1>Oportunidades</h1>
              <p>Acompanhe negociações, próximos passos e potencial comercial.</p>
            </div>

            <Button type="button" onClick={openNew} leftIcon={<span>+</span>}>
              Nova oportunidade
            </Button>
          </div>

          <div className="agenda-overview">
            <article className="metric-card">
              <span>Em aberto</span><strong>{openCount}</strong>
            </article>
            <article className="metric-card">
              <span>Valor em pipeline</span><strong>{money(pipelineValue)}</strong>
            </article>
            <article className="metric-card">
              <span>Ganhas</span><strong>{wonCount}</strong>
            </article>
            <article className="metric-card">
              <span>Perdidas</span><strong>{lostCount}</strong>
            </article>
          </div>

          <section className="agenda-panel">
            <div className="section-heading opportunities-section-heading">
              <div>
                <h2>{showTrash ? "Lixeira" : "Todas as oportunidades"}</h2>
                <p>
                  {showTrash
                    ? "Oportunidades excluídas que podem ser restauradas."
                    : "Gerencie seu pipeline comercial e acompanhe cada negociação."}
                </p>
              </div>

              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setShowTrash(!showTrash);
                  setSearch("");
                  setStageFilter("Todos");
                  setPriorityFilter("Todas");
                }}
              >
                {showTrash ? "Voltar ao pipeline" : `Lixeira (${deleted.length})`}
              </Button>
            </div>

            <div className="opportunities-filters">
              <Input
                aria-label="Buscar oportunidade ou cliente"
                placeholder="Buscar oportunidade ou cliente..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />

              <Select
                aria-label="Filtrar por etapa"
                value={stageFilter}
                onChange={(event) => setStageFilter(event.target.value)}
              >
                <option value="Todos">Todas as etapas</option>
                {stages.map((stage) => <option key={stage}>{stage}</option>)}
              </Select>

              <Select
                aria-label="Filtrar por prioridade"
                value={priorityFilter}
                onChange={(event) => setPriorityFilter(event.target.value)}
              >
                <option value="Todas">Todas as prioridades</option>
                {priorities.map((priority) => <option key={priority}>{priority}</option>)}
              </Select>
            </div>

            {visible.length === 0 ? (
              <div className="empty-state">
                <h3>
                  {showTrash
                    ? "Lixeira vazia"
                    : active.length === 0
                      ? "Nenhuma oportunidade cadastrada"
                      : "Nenhuma oportunidade encontrada"}
                </h3>
                <p>
                  {showTrash
                    ? "Oportunidades excluídas aparecerão aqui."
                    : "Cadastre uma oportunidade ou ajuste os filtros."}
                </p>
              </div>
            ) : (
              <div className="table-wrap opportunities-table-wrap">
                <table className="opportunities-table">
                  <thead>
                    <tr>
                      <th>OPORTUNIDADE</th>
                      <th>CLIENTE</th>
                      <th>ETAPA</th>
                      <th>VALOR POTENCIAL</th>
                      <th>PRIORIDADE</th>
                      <th>PRÓXIMA AÇÃO</th>
                      <th />
                    </tr>
                  </thead>

                  <tbody>
                    {visible.map((item) => {
                      const client = clients.find((entry) => entry.id === item.customerId);

                      return (
                        <tr key={item.id}>
                          <td>
                            <button
                              type="button"
                              className="opportunity-title-button"
                              onClick={() => setSelectedId(item.id)}
                            >
                              {item.title}
                            </button>
                            <span className="opportunity-subtitle">
                              Atualizada em {formatDate(item.updatedAt.slice(0, 10))}
                            </span>
                          </td>
                          <td>{client?.name ?? "Cliente não encontrado"}</td>
                          <td>
                            <span className={`opportunity-stage stage-${item.stage.toLowerCase().replaceAll(" ", "-")}`}>
                              {item.stage}
                            </span>
                          </td>
                          <td className="table-value">{money(item.potentialAmountCents)}</td>
                          <td>
                            <span className={`priority-pill ${item.priority === "Alta" ? "red" : item.priority === "Média" ? "gold" : ""}`}>
                              {item.priority}
                            </span>
                          </td>
                          <td>
                            {item.nextAction || "—"}
                            <span className="opportunity-subtitle">{formatDate(item.nextActionDate)}</span>
                          </td>
                          <td>
                            <div className="opportunity-actions">
                              {showTrash ? (
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="secondary"
                                  onClick={() => restoreOpportunity(item.id)}
                                >
                                  Restaurar
                                </Button>
                              ) : (
                                <>
                                  <Button type="button" size="sm" variant="ghost" onClick={() => openEdit(item)}>
                                    Editar
                                  </Button>
                                  <Button type="button" size="sm" variant="danger" onClick={() => handleDelete(item)}>
                                    Excluir
                                  </Button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </section>
      </main>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId !== null ? "Editar oportunidade" : "Nova oportunidade"}
        eyebrow="PIPELINE COMERCIAL"
        description="Registre a necessidade do cliente e o próximo passo da negociação."
        size="large"
      >
        <form onSubmit={handleSubmit}>
          <Select
            label="Cliente"
            required
            value={form.customerId}
            onChange={(event) => setForm({ ...form, customerId: event.target.value })}
          >
            <option value="">Selecione um cliente</option>
            {clients.filter((client) => client.status !== "Inativo").map((client) => (
              <option key={client.id} value={client.id}>
                {client.name} · {client.city}
              </option>
            ))}
          </Select>

          <Input
            label="Nome da oportunidade"
            required
            value={form.title}
            onChange={(event) => setForm({ ...form, title: event.target.value })}
            placeholder="Ex.: Renovação de pintura da frota"
          />

          <Textarea
            label="Necessidade identificada"
            value={form.needDescription}
            onChange={(event) => setForm({ ...form, needDescription: event.target.value })}
            placeholder="Descreva o que o cliente precisa..."
            rows={3}
          />

          <div className="form-row">
            <Input
              label="Valor potencial (R$)"
              type="number"
              min="0"
              step="0.01"
              required
              value={form.potentialAmount}
              onChange={(event) => setForm({ ...form, potentialAmount: event.target.value })}
              placeholder="0,00"
            />
            <Input
              label="Probabilidade (%)"
              type="number"
              min="0"
              max="100"
              required
              value={form.probability}
              onChange={(event) => setForm({ ...form, probability: event.target.value })}
              placeholder="0 a 100"
            />
          </div>

          <div className="form-row">
            <Select
              label="Etapa"
              value={form.stage}
              onChange={(event) => setForm({ ...form, stage: event.target.value as OpportunityStage })}
            >
              {stages.map((stage) => <option key={stage}>{stage}</option>)}
            </Select>

            <Select
              label="Prioridade"
              value={form.priority}
              onChange={(event) => setForm({ ...form, priority: event.target.value as OpportunityPriority })}
            >
              {priorities.map((priority) => <option key={priority}>{priority}</option>)}
            </Select>
          </div>

          <Input
            label="Próxima ação"
            required
            value={form.nextAction}
            onChange={(event) => setForm({ ...form, nextAction: event.target.value })}
            placeholder="Ex.: Retornar com proposta revisada"
          />

          <Input
            label="Data da próxima ação"
            type="date"
            value={form.nextActionDate}
            onChange={(event) => setForm({ ...form, nextActionDate: event.target.value })}
          />

          {form.stage === "Perdida" && (
            <>
              <Select
                label="Motivo da perda"
                required
                value={form.lossReason}
                onChange={(event) => setForm({ ...form, lossReason: event.target.value as OpportunityForm["lossReason"] })}
              >
                <option value="">Selecione o motivo</option>
                {lossReasons.map((reason) => <option key={reason}>{reason}</option>)}
              </Select>

              {form.lossReason === "Outro" && (
                <Textarea
                  label="Descreva o motivo"
                  required
                  value={form.lossDescription}
                  onChange={(event) => setForm({ ...form, lossDescription: event.target.value })}
                  rows={2}
                />
              )}

              <Input
                label="Concorrente escolhido (opcional)"
                value={form.competitorName}
                onChange={(event) => setForm({ ...form, competitorName: event.target.value })}
              />

              <Select
                label="Potencial de recuperação (opcional)"
                value={form.recoveryPotential}
                onChange={(event) => setForm({ ...form, recoveryPotential: event.target.value as OpportunityForm["recoveryPotential"] })}
              >
                <option value="">Não definido</option>
                <option value="Baixo">Baixo</option>
                <option value="Médio">Médio</option>
                <option value="Alto">Alto</option>
              </Select>

              <Textarea
                label="Observações de recuperação"
                value={form.recoveryNotes}
                onChange={(event) => setForm({ ...form, recoveryNotes: event.target.value })}
                rows={2}
              />
            </>
          )}

          <div className="modal-actions">
            <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">
              {editingId !== null ? "Salvar alterações" : "Cadastrar oportunidade"}
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelectedId(null)}
        title={selected?.title ?? "Detalhes da oportunidade"}
        eyebrow="HISTÓRICO"
        description={selected
          ? `${clients.find((client) => client.id === selected.customerId)?.name ?? "Cliente não encontrado"} · ${selected.stage}`
          : undefined}
      >
        {selected && (
          <div className="opportunity-history-list">
            <div className="opportunity-detail-value">
              <span>Valor potencial</span>
              <strong>{money(selected.potentialAmountCents)}</strong>
            </div>

            <h3>Histórico de etapas</h3>

            {selectedHistory.length === 0
              ? <p>Nenhuma alteração registrada.</p>
              : selectedHistory.map((entry) => (
                <article key={entry.id}>
                  <strong>
                    {entry.previousStage
                      ? `${entry.previousStage} → ${entry.newStage}`
                      : `Criada · ${entry.newStage}`}
                  </strong>
                  <span>{new Date(entry.changedAt).toLocaleString("pt-BR")}</span>
                  {entry.changeReason && <p>{entry.changeReason}</p>}
                </article>
              ))}

            <div className="modal-actions">
              <Button type="button" variant="secondary" onClick={() => setSelectedId(null)}>
                Fechar
              </Button>
              {!selected.deletedAt && (
                <Button type="button" onClick={() => {
                  setSelectedId(null);
                  openEdit(selected);
                }}>
                  Editar oportunidade
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
