"use client";

import { useSyncExternalStore } from "react";
import {
  getClientsSnapshot,
  subscribeToClients,
} from "@/lib/storage/clients";
import {
  getOpportunitiesSnapshot,
  subscribeToOpportunities,
} from "@/lib/storage/opportunities";
import {
  getActivitiesSnapshot,
  subscribeToActivities,
} from "@/lib/storage/agenda";

export function useDashboardData() {
  const clients = useSyncExternalStore(
    (callback) => subscribeToClients(() => callback()),
    getClientsSnapshot,
    () => []
  );

  const opportunities = useSyncExternalStore(
    (callback) => subscribeToOpportunities(() => callback()),
    getOpportunitiesSnapshot,
    () => []
  );

  const activities = useSyncExternalStore(
    (callback) => subscribeToActivities(() => callback()),
    getActivitiesSnapshot,
    () => []
  );

  return { clients, opportunities, activities };
}
