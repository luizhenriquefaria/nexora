export default function MetricsGrid() {
  return (
    <section className="metrics-grid">
      <article className="metric-card">
        <div className="metric-top">
          <span>Faturamento líquido</span>
          <span className="metric-icon green">↗</span>
        </div>
        <div className="metric-value">
          R$ 38.450<span>,00</span>
        </div>
        <div className="metric-bottom">
          <span className="trend positive">↑ 12,8%</span>
          <span>vs. mês anterior</span>
        </div>
        <div className="metric-progress">
          <span style={{ width: "76.9%" }} />
        </div>
        <div className="metric-foot">
          <span>Meta mensal</span>
          <strong>76,9% de R$ 50 mil</strong>
        </div>
      </article>

      <article className="metric-card">
        <div className="metric-top">
          <span>Vendas realizadas</span>
          <span className="metric-icon blue">↗</span>
        </div>
        <div className="metric-value">42</div>
        <div className="metric-bottom">
          <span className="trend positive">↑ 8,3%</span>
          <span>vs. mês anterior</span>
        </div>
        <div className="metric-description">Vendas registradas neste mês</div>
      </article>

      <article className="metric-card">
        <div className="metric-top">
          <span>Oportunidades abertas</span>
          <span className="metric-icon gold">◎</span>
        </div>
        <div className="metric-value">18</div>
        <div className="metric-bottom">
          <span className="trend neutral">R$ 64.200</span>
          <span>em potencial</span>
        </div>
        <div className="metric-description">8 oportunidades exigem atenção</div>
      </article>

      <article className="metric-card">
        <div className="metric-top">
          <span>Clientes ativos</span>
          <span className="metric-icon purple">♧</span>
        </div>
        <div className="metric-value">126</div>
        <div className="metric-bottom">
          <span className="trend positive">↑ 4,2%</span>
          <span>vs. mês anterior</span>
        </div>
        <div className="metric-description">
          12 clientes atendidos esta semana
        </div>
      </article>
    </section>
  );
}
