
export type OpportunityStage =
  | "Identificada"
  | "Primeiro contato"
  | "Em negociação"
  | "Orçamento enviado"
  | "Ganha"
  | "Perdida";

export type OpportunityPriority = "Baixa" | "Média" | "Alta";

export type OpportunityLossReason =
  | "Preço"
  | "Prazo"
  | "Concorrente"
  | "Falta de estoque"
  | "Desistência do cliente"
  | "Sem retorno"
  | "Outro";

export type RecoveryPotential = "Baixo" | "Médio" | "Alto";

export type Opportunity = {
  id: number;
  customerId: number;
  title: string;
  needDescription: string;
  productId?: number;
  categoryId?: number;
  potentialAmountCents: number;
  probability: number;
  stage: OpportunityStage;
  priority: OpportunityPriority;
  nextAction: string;
  nextActionDate: string;
  lossReason?: OpportunityLossReason;
  lossDescription?: string;
  competitorName?: string;
  recoveryPotential?: RecoveryPotential;
  recoveryNotes?: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string;
};

export type OpportunityHistory = {
  id: number;
  opportunityId: number;
  previousStage: OpportunityStage | null;
  newStage: OpportunityStage;
  changeReason?: string;
  changedAt: string;
};

const STORAGE_KEY = "nexora-opportunities";
const HISTORY_STORAGE_KEY = "nexora-opportunity-history";

const CHANGE_EVENT = "nexora-opportunities-updated";

const EMPTY_OPPORTUNITIES: Opportunity[] = [];
const EMPTY_HISTORY: OpportunityHistory[] = [];

let cachedOpportunities: Opportunity[] | null = null;
let cachedHistory: OpportunityHistory[] | null = null;

export function getOpportunities(): Opportunity[] {
  if (typeof window === "undefined") return [];

  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved === null) return [];

    const parsed: unknown = JSON.parse(saved);

    return Array.isArray(parsed) ? (parsed as Opportunity[]) : [];
  } catch {
    console.error("Não foi possível carregar as oportunidades.");
    return [];
  }
}

export function getOpportunitiesSnapshot(): Opportunity[] {
  if (typeof window === "undefined") return EMPTY_OPPORTUNITIES;

  if (cachedOpportunities === null) {
    cachedOpportunities = getOpportunities();
  }

  return cachedOpportunities;
}

export function getOpportunityHistory(): OpportunityHistory[] {
  if (typeof window === "undefined") return [];

  try {
    const saved = localStorage.getItem(HISTORY_STORAGE_KEY);

    if (saved === null) return [];

    const parsed: unknown = JSON.parse(saved);

    return Array.isArray(parsed) ? (parsed as OpportunityHistory[]) : [];
  } catch {
    console.error("Não foi possível carregar o histórico de oportunidades.");
    return [];
  }
}

export function getOpportunityHistorySnapshot(): OpportunityHistory[] {
  if (typeof window === "undefined") return EMPTY_HISTORY;

  if (cachedHistory === null) {
    cachedHistory = getOpportunityHistory();
  }

  return cachedHistory;
}

export function saveOpportunities(opportunities: Opportunity[]): void {
  if (typeof window === "undefined") return;

  cachedOpportunities = opportunities;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(opportunities));

  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function saveOpportunityHistory(history: OpportunityHistory[]): void {
  if (typeof window === "undefined") return;

  cachedHistory = history;

  localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));

  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function subscribeToOpportunities(
  callback: (opportunities: Opportunity[]) => void
): () => void {
  if (typeof window === "undefined") return () => {};

  function handleChange() {
    cachedOpportunities = getOpportunities();
    cachedHistory = getOpportunityHistory();

    callback(cachedOpportunities);
  }

  function handleStorage(event: StorageEvent) {
    if (
      event.key === STORAGE_KEY ||
      event.key === HISTORY_STORAGE_KEY ||
      event.key === null
    ) {
      handleChange();
    }
  }

  window.addEventListener(CHANGE_EVENT, handleChange);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(CHANGE_EVENT, handleChange);
    window.removeEventListener("storage", handleStorage);
  };
}

export function deleteOpportunity(id: number): void {
  const opportunities = getOpportunities();
  const opportunity = opportunities.find((item) => item.id === id);

  if (!opportunity || opportunity.deletedAt) return;

  const updatedOpportunities = opportunities.map((item) =>
    item.id === id
      ? {
          ...item,
          deletedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      : item
  );

  saveOpportunities(updatedOpportunities);
}

export function restoreOpportunity(id: number): void {
  const opportunities = getOpportunities();
  const opportunity = opportunities.find((item) => item.id === id);

  if (!opportunity || !opportunity.deletedAt) return;

  const updatedOpportunities = opportunities.map((item) => {
    if (item.id !== id) return item;

    return {
      ...item,
      deletedAt: undefined,
      updatedAt: new Date().toISOString(),
    };
  });

  saveOpportunities(updatedOpportunities);
}
