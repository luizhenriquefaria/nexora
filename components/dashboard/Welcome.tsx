
"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";

function subscribeToTime() {
  return () => {};
}

function getGreetingSnapshot() {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) {
    return "Bom dia";
  }

  if (hour >= 12 && hour < 18) {
    return "Boa tarde";
  }

  return "Boa noite";
}

function getDateSnapshot() {
  return new Date()
    .toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
    })
    .toUpperCase();
}

function getServerGreetingSnapshot() {
  return "Olá";
}

function getServerDateSnapshot() {
  return "";
}

export default function Welcome() {
  const greeting = useSyncExternalStore(
    subscribeToTime,
    getGreetingSnapshot,
    getServerGreetingSnapshot
  );

  const currentDate = useSyncExternalStore(
    subscribeToTime,
    getDateSnapshot,
    getServerDateSnapshot
  );

  return (
    <div className="welcome-row">
      <div>
        <div className="eyebrow">
          <span className="status-dot" />
          {currentDate || "CARREGANDO DATA..."}
        </div>

        <h1>
          {greeting}, Luiz <span>✳</span>
        </h1>

        <p>
          Acompanhe sua operação comercial e veja onde estão as oportunidades.
        </p>
      </div>

  <Link href="/agenda" className="welcome-action-link">
  <Button
    type="button"
    variant="primary"
    leftIcon={<span>＋</span>}
  >
    Nova atividade
  </Button>
</Link>
    </div>
  );
}
