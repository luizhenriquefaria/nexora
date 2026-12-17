
export type ActivityType = "Visita" | "Ligação" | "Reunião" | "Tarefa";
export type ActivityStatus = "Pendente" | "Concluída";

export type Activity = {
  id: number;
  title: string;
  type: ActivityType;
  client: string;
  date: string;
  time: string;
  description: string;
  status: ActivityStatus;
  clientId?: number;
  routeId?: number;
  routeStopId?: number;
};

const STORAGE_KEY = "nexora-agenda";
const CHANGE_EVENT = "nexora-agenda-updated";

const EMPTY_ACTIVITIES: Activity[] = [];

let cachedActivities: Activity[] | null = null;

export function getActivities(): Activity[] {
  if (typeof window === "undefined") return [];

  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved === null) return [];

    const parsed: unknown = JSON.parse(saved);

    return Array.isArray(parsed) ? (parsed as Activity[]) : [];
  } catch {
    console.error("Não foi possível carregar as atividades.");
    return [];
  }
}

export function getActivitiesSnapshot(): Activity[] {
  if (typeof window === "undefined") return EMPTY_ACTIVITIES;

  if (cachedActivities === null) {
    cachedActivities = getActivities();
  }

  return cachedActivities;
}

export function saveActivities(activities: Activity[]): void {
  if (typeof window === "undefined") return;

  cachedActivities = activities;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(activities));

  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function subscribeToActivities(
  callback: (activities: Activity[]) => void
): () => void {
  if (typeof window === "undefined") return () => {};

  function handleChange() {
    cachedActivities = getActivities();
    callback(cachedActivities);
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
