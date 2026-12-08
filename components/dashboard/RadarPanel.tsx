export default function RadarPanel() {
  return (
    <article className="panel radar-panel">
      <div className="radar-heading">
        <div className="radar-symbol">✳</div>

        <div>
          <h2>Radar Comercial</h2>
          <p>Oportunidades identificadas para você.</p>
        </div>

        <span className="radar-badge">5 novas</span>
      </div>

      <div className="radar-highlight">
        <div className="radar-highlight-top">
          <span>OPORTUNIDADE DE RECUPERAÇÃO</span>
          <span className="priority-high">ALTA PRIORIDADE</span>
        </div>

        <strong>Clientes com redução de compras</strong>

        <p>
          3 clientes apresentaram queda no volume de compras nos últimos 60
          dias.
        </p>

        <button>
          Ver oportunidades <span>→</span>
        </button>
      </div>

      <div className="radar-footer">
        <span>Última atualização: hoje, 08:15</span>
        <button>Explorar Radar →</button>
      </div>
    </article>
  );
}
