export type Client = {
  id: number;
  name: string;
  document: string;
  city: string;
  segment: string;
  type: "PF" | "PJ";
  status: "Ativo" | "Inativo" | "Prospect";
  lastPurchase: string;
  documentOptional?: boolean;
  zipCode?: string;
  street?: string;
  number?: string;
  complement?: string;
  neighborhood?: string;
  state?: string;
};

const STORAGE_KEY = "nexora-clients";
const CHANGE_EVENT = "nexora-clients-updated";

let cachedClients: Client[] | null = null;

const EMPTY_CLIENTS: Client[] = [];

export function getClients(fallback: Client[] = EMPTY_CLIENTS): Client[] {
  if (typeof window === "undefined") return fallback;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved === null) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
      return fallback;
    }

    const parsed: unknown = JSON.parse(saved);

    if (!Array.isArray(parsed)) return fallback;

    return parsed as Client[];
  } catch {
    console.error("Não foi possível carregar os clientes.");
    return fallback;
  }
}

export function getClientsSnapshot(): Client[] {
  if (typeof window === "undefined") return EMPTY_CLIENTS;

  if (cachedClients === null) {
    cachedClients = getClients();
  }

  return cachedClients;
}

export function saveClients(clients: Client[]): void {
  if (typeof window === "undefined") return;

  cachedClients = clients;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function subscribeToClients(
  callback: (clients: Client[]) => void
): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  function handleChange() {
    cachedClients = getClients();
    callback(cachedClients);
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
