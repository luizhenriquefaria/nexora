import { opportunities } from "../../data/dashboard";
import SectionTitle from "../ui/SectionTitle";

export default function OpportunitiesTable() {
  return (
    <section className="panel opportunities-panel">
      <SectionTitle title="Oportunidades em destaque" action="Ver todas" />

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>CLIENTE</th>
              <th>OPORTUNIDADE</th>
              <th>VALOR POTENCIAL</th>
              <th>PRIORIDADE</th>
              <th />
            </tr>
          </thead>

          <tbody>
            {opportunities.map((item) => (
              <tr key={item.name}>
                <td>
                  <strong>{item.name}</strong>
                </td>
                <td>{item.detail}</td>
                <td className="table-value">{item.value}</td>
                <td>
                  <span className={`priority-pill ${item.color}`}>
                    {item.priority}
                  </span>
                </td>
                <td>
                  <button className="row-arrow">→</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
