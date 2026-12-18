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

const INITIAL_CLIENTS: Client[] = [
  {
    id: 1,
    name: "Auto Center São Paulo",
    document: "12.345.678/0001-90",
    city: "Mococa - SP",
    segment: "Automotivo",
    type: "PJ",
    status: "Ativo",
    lastPurchase: "08/12/2026",
  },
  {
    id: 2,
    name: "Oficina do João",
    document: "23.456.789/0001-01",
    city: "Mococa - SP",
    segment: "Automotivo",
    type: "PJ",
    status: "Ativo",
    lastPurchase: "05/12/2026",
  },
  {
    id: 3,
    name: "Metalúrgica Central",
    document: "34.567.890/0001-12",
    city: "São José do Rio Pardo - SP",
    segment: "Industrial",
    type: "PJ",
    status: "Prospect",
    lastPurchase: "—",
  },
  {
    id: 4,
    name: "Pinturas Oliveira",
    document: "45.678.901/0001-23",
    city: "Mococa - SP",
    segment: "Pintura",
    type: "PJ",
    status: "Inativo",
    lastPurchase: "12/09/2026",
  },
  {
    id: 5,
    name: "Auto Peças Brasil",
    document: "56.789.012/0001-34",
    city: "Casa Branca - SP",
    segment: "Automotivo",
    type: "PJ",
    status: "Ativo",
    lastPurchase: "02/12/2026",
  },
  {
    id: 6,
    name: "Serralheria União",
    document: "67.890.123/0001-45",
    city: "Mococa - SP",
    segment: "Industrial",
    type: "PJ",
    status: "Prospect",
    lastPurchase: "—",
  },
];

const STORAGE_KEY = "nexora-clients";
const CHANGE_EVENT = "nexora-clients-updated";

export function getClients(fallback: Client[] = INITIAL_CLIENTS): Client[] {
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

export function saveClients(clients: Client[]): void {
  if (typeof window === "undefined") return;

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
    callback(getClients());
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
