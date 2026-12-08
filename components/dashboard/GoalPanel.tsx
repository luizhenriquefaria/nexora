export default function GoalPanel() {
  return (
    <article className="panel goal-panel">
      <div className="panel-header">
        <div>
          <h2>Meta do mês</h2>
          <p>Seu progresso em dezembro.</p>
        </div>
        <span className="goal-menu">···</span>
      </div>

      <div className="goal-chart-wrap">
        <div className="goal-chart">
          <div className="goal-chart-inner">
            <strong>76,9%</strong>
            <span>da meta</span>
          </div>
        </div>
      </div>

      <div className="goal-total">
        <strong>R$ 38.450,00</strong>
        <span>de R$ 50.000,00</span>
      </div>

      <div className="goal-remaining">
        <span>Faltam</span>
        <strong>R$ 11.550,00</strong>
      </div>

      <div className="goal-note">
        <span>✳</span>
        Mantendo o ritmo atual, você está próximo de atingir sua meta.
      </div>
    </article>
  );
}
