import { activities } from "../../data/dashboard";
import SectionTitle from "../ui/SectionTitle";

export default function AgendaPanel() {
  return (
    <article className="panel agenda-panel">
      <SectionTitle title="Agenda de hoje" action="Ver agenda" />

      <div className="agenda-date">
        <span className="date-number">07</span>
        <div>
          <strong>Segunda-feira</strong>
          <span>Dezembro de 2026</span>
        </div>
        <span className="agenda-total">4 atividades</span>
      </div>

      <div className="activity-list">
        {activities.map((activity) => (
          <div className="activity-item" key={activity.time}>
            <span className="activity-time">{activity.time}</span>
            <span className={`activity-line ${activity.color}`} />

            <div className="activity-details">
              <strong>{activity.title}</strong>
              <span>{activity.type}</span>
            </div>

            <button className="activity-more" aria-label="Mais opções">
              ···
            </button>
          </div>
        ))}
      </div>
    </article>
  );
}
