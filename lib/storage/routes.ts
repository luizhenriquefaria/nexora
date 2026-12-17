
export type RouteStatus = "Planejada" | "Em andamento" | "Concluída" | "Cancelada";

export type RouteStopStatus = "Pendente" | "Concluída" | "Não realizada";

export type VisitResult =
  | "Venda realizada"
  | "Orçamento apresentado"
  | "Negociação em andamento"
  | "Sem interesse"
  | "Cliente ausente"
  | "Retornar futuramente"
  | "Outro";

export type RouteStop = {
  id: number;
  clientId: number;
  clientName: string;

  // Endereço copiado no momento do planejamento
  address: {
    zipCode: string;
    street: string;
    number: string;
    complement: string;
    neighborhood: string;
    city: string;
    state: string;
  };

  order: number;
  time: string;
  status: RouteStopStatus;

  // Registro da visita
  visitedAddress?: {
    zipCode: string;
    street: string;
    number: string;
    complement: string;
    neighborhood: string;
    city: string;
    state: string;
  };

  result?: VisitResult;
  notes?: string;
  completedAt?: string;
  activityId?: number;
};

export type Route = {
  id: number;
  name: string;
  date: string;
  status: RouteStatus;
  stops: RouteStop[];
  createdAt: string;
  updatedAt: string;
};

const STORAGE_KEY = "nexora-routes";
const CHANGE_EVENT = "nexora-routes-updated";

export function getRoutes(): Route[] {
  if (typeof window === "undefined") return [];

  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved === null) return [];

    const parsed: unknown = JSON.parse(saved);

    if (!Array.isArray(parsed)) return [];

    return parsed as Route[];
  } catch {
    console.error("Não foi possível carregar as rotas.");
    return [];
  }
}

export function saveRoutes(routes: Route[]): void {
  if (typeof window === "undefined") return;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(routes));

  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function subscribeToRoutes(
  callback: (routes: Route[]) => void
): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  function handleChange() {
    callback(getRoutes());
  }

  function handleStorage(event: StorageEvent) {
    if (event.key === STORAGE_KEY || event.key === null) {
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
