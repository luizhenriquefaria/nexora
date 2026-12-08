export default function SalesOverview() {
  return (
    <article className="panel sales-panel">
      <div className="panel-header">
        <div>
          <h2>Evolução de vendas</h2>
          <p>Acompanhe o desempenho ao longo do tempo.</p>
        </div>
        <button className="select-button">
          Últimos 7 meses <span>⌄</span>
        </button>
      </div>

      <div className="chart-legend">
        <span>
          <i className="legend-current" /> Este ano
        </span>
        <span>
          <i className="legend-previous" /> Ano anterior
        </span>
      </div>

      <div className="chart">
        <div className="chart-y-labels">
          <span>50 mil</span>
          <span>40 mil</span>
          <span>30 mil</span>
          <span>20 mil</span>
          <span>10 mil</span>
          <span>0</span>
        </div>

        <div className="chart-plot">
          <div className="chart-gridlines">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>

          <svg
            viewBox="0 0 620 190"
            preserveAspectRatio="none"
            className="chart-svg"
            role="img"
            aria-label="Gráfico ilustrativo de evolução de vendas"
          >
            <defs>
              <linearGradient id="salesFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#8da88d" stopOpacity=".25" />
                <stop offset="100%" stopColor="#8da88d" stopOpacity="0" />
              </linearGradient>
            </defs>

            <path
              d="M0 150 C35 140 45 125 88 132 S145 115 176 120 S235 83 264 101 S320 90 352 83 S410 95 440 66 S495 70 528 45 S585 48 620 20 L620 190 L0 190 Z"
              fill="url(#salesFill)"
            />

            <path
              d="M0 150 C35 140 45 125 88 132 S145 115 176 120 S235 83 264 101 S320 90 352 83 S410 95 440 66 S495 70 528 45 S585 48 620 20"
              fill="none"
              stroke="#8da88d"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />

            <path
              d="M0 166 C35 155 55 160 88 150 S145 143 176 150 S235 130 264 139 S320 125 352 132 S410 115 440 120 S495 100 528 110 S585 95 620 90"
              fill="none"
              stroke="#66716a"
              strokeWidth="2"
              strokeDasharray="5 6"
              vectorEffect="non-scaling-stroke"
            />

            <circle
              cx="620"
              cy="20"
              r="5"
              fill="#d9a31a"
              stroke="#1c2922"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className="chart-x-labels">
            <span>Jun</span>
            <span>Jul</span>
            <span>Ago</span>
            <span>Set</span>
            <span>Out</span>
            <span>Nov</span>
            <span>Dez</span>
          </div>
        </div>
      </div>
    </article>
  );
}
