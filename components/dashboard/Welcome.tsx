
"use client";

import { useEffect, useState } from "react";

export default function Welcome() {
  const [greeting, setGreeting] = useState("Olá");
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const now = new Date();
    const hour = now.getHours();

    if (hour >= 5 && hour < 12) {
      setGreeting("Bom dia");
    } else if (hour >= 12 && hour < 18) {
      setGreeting("Boa tarde");
    } else {
      setGreeting("Boa noite");
    }

    const formattedDate = now
      .toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "2-digit",
        month: "long",
      })
      .toUpperCase();

    setCurrentDate(formattedDate);
  }, []);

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

      <button className="primary-button">
        <span>＋</span> Nova atividade
      </button>
    </div>
  );
}
