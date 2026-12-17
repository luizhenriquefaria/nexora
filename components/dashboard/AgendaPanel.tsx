
"use client";

import { useSyncExternalStore } from "react";
import SectionTitle from "../ui/SectionTitle";
import {
  getActivitiesSnapshot,
  subscribeToActivities,
  type Activity,
} from "@/lib/storage/agenda";

const EMPTY_ACTIVITIES: Activity[] = [];

function subscribeToToday() {
  return () => {};
}

function getTodaySnapshot() {
  const currentDate = new Date();

  return [
    currentDate.getFullYear(),
    String(currentDate.getMonth() + 1).padStart(2, "0"),
    String(currentDate.getDate()).padStart(2, "0"),
  ].join("-");
}

function getServerTodaySnapshot() {
  return "";
}

export default function AgendaPanel() {
  const activities = useSyncExternalStore(
    (callback) => subscribeToActivities(() => callback()),
    getActivitiesSnapshot,
    () => EMPTY_ACTIVITIES
  );

  const today = useSyncExternalStore(
    subscribeToToday,
    getTodaySnapshot,
    getServerTodaySnapshot
  );

  const todayActivities = activities
    .filter((activity) => activity.date === today)
    .sort((a, b) => a.time.localeCompare(b.time));

  const formattedToday = today
    ? new Date(`${today}T12:00:00`).toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "";

  return (
    <article className="panel agenda-panel">
      <SectionTitle
        title="Agenda de hoje"
        action="Ver agenda"
        actionHref="/agenda"
      />

      <div className="agenda-date">
        <span className="date-number">
          {today ? today.split("-")[2] : "--"}
        </span>

        <div>
          <strong>
            {formattedToday
              ? formattedToday.split(",")[0]
              : "Carregando..."}
          </strong>

          <span>
            {formattedToday
              ? formattedToday.split(",").slice(1).join(",").trim()
              : ""}
          </span>
        </div>

        <span className="agenda-total">
          {todayActivities.length} atividades
        </span>
      </div>

      <div className="activity-list">
        {todayActivities.length > 0 ? (
          todayActivities.map((activity) => (
            <div className="activity-item" key={activity.id}>
              <span className="activity-time">{activity.time}</span>

              <span
                className={`activity-line ${
                  activity.status === "Concluída" ? "green" : "gold"
                }`}
              />

              <div className="activity-details">
                <strong>{activity.title}</strong>

                <span>
                  {activity.type}
                  {activity.client ? ` · ${activity.client}` : ""}
                  {activity.status === "Concluída" ? " · Concluída" : ""}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="agenda-empty">
            <strong>Nenhuma atividade para hoje</strong>
            <span>Suas atividades cadastradas aparecerão aqui.</span>
          </div>
        )}
      </div>
    </article>
  );
}
