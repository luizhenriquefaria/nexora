const menu = [
  { section: "WORKSPACE", items: [{ icon: "⌂", label: "Visão geral", active: true }] },
  { section: "RELACIONAMENTO", items: [
    { icon: "♧", label: "Clientes" },
    { icon: "▦", label: "Agenda e atividades" },
    { icon: "⌖", label: "Rotas e visitas" },
  ]},
  { section: "COMERCIAL", items: [
    { icon: "◎", label: "Oportunidades", count: "8" },
    { icon: "▤", label: "Orçamentos" },
    { icon: "↗", label: "Vendas e devoluções" },
  ]},
  { section: "INTELIGÊNCIA", items: [
    { icon: "✳", label: "Radar Comercial", count: "5" },
    { icon: "◇", label: "Produtos" },
    { icon: "▥", label: "Relatórios" },
  ]},
  { section: "GESTÃO", items: [
    { icon: "◷", label: "Metas e comissões" },
    { icon: "⇧", label: "Central de importação" },
    { icon: "⚙", label: "Configurações" },
  ]},
];

const activities = [
  { time: "09:00", title: "Retorno — Auto Center São Paulo", type: "Ligação", color: "gold" },
  { time: "10:30", title: "Visita — Oficina do Marcos", type: "Visita", color: "green" },
  { time: "14:00", title: "Negociação — Tintas Oliveira", type: "Reunião", color: "blue" },
  { time: "15:30", title: "Pós-venda — Funilaria Central", type: "Retorno", color: "purple" },
];

const opportunities = [
  { name: "Auto Center São Paulo", detail: "Linha de primers e complementos", value: "R$ 8.500", priority: "Alta", color: "red" },
  { name: "Oficina do Marcos", detail: "Ampliação da linha de produtos", value: "R$ 5.200", priority: "Média", color: "gold" },
  { name: "Tintas Oliveira", detail: "Nova negociação comercial", value: "R$ 3.800", priority: "Média", color: "gold" },
];

function Icon({ children, size = 18 }: { children: React.ReactNode; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

function Brand() {
  return (
    <div className="brand">
      <div className="brand-mark"><span /><span /><span /></div>
      <div>
        <div className="brand-name">NEXORA</div>
        <div className="brand-subtitle">INTELIGÊNCIA COMERCIAL</div>
      </div>
    </div>
  );
}

function SectionTitle({ title, action }: { title: string; action?: string }) {
  return (
    <div className="section-title">
      <h2>{title}</h2>
      {action && <button className="text-action">{action} <span>→</span></button>}
    </div>
  );
}

export default function Home() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand"><Brand /></div>

        <div className="workspace-switch">
          <div className="workspace-avatar">LH</div>
          <div className="workspace-info">
            <strong>Meu workspace</strong>
            <span>Plano individual</span>
          </div>
          <span className="switch-chevron">⌄</span>
        </div>

        <nav className="main-nav">
          {menu.map((group) => (
            <div className="nav-group" key={group.section}>
              <div className="nav-heading">{group.section}</div>
              {group.items.map((item) => (
                <a href="#" key={item.label} className={`nav-item ${item.active ? "active" : ""}`}>
                  <span className="nav-icon">{item.icon}</span>
                  <span>{item.label}</span>
                  {item.count && <span className="nav-count">{item.count}</span>}
                </a>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">?</div>
            <strong>Precisa de ajuda?</strong>
            <span>Acesse nossa central de ajuda.</span>
            <button>Explorar ajuda <span>→</span></button>
          </div>
          <div className="user-profile">
            <div className="user-avatar">LH</div>
            <div className="user-info">
              <strong>Luiz Henrique</strong>
              <span>Administrador</span>
            </div>
            <span className="profile-menu">···</span>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><b>/</b> Visão geral</div>
          <div className="topbar-actions">
            <div className="search-box">
              <Icon><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></Icon>
              <span>Buscar clientes, produtos...</span>
              <kbd>⌘ K</kbd>
            </div>
            <button className="icon-button" aria-label="Notificações">
              <Icon><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></Icon>
              <i />
            </button>
            <div className="topbar-avatar">LH</div>
          </div>
        </header>

        <div className="dashboard-content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow"><span className="status-dot" /> SEGUNDA-FEIRA, 07 DE DEZEMBRO</div>
              <h1>Bom dia, Luiz <span>✳</span></h1>
              <p>Acompanhe sua operação comercial e veja onde estão as oportunidades.</p>
            </div>
            <button className="primary-button"><span>＋</span> Nova atividade</button>
          </div>

          <section className="metrics-grid">
            <article className="metric-card">
              <div className="metric-top"><span>Faturamento líquido</span><span className="metric-icon green">↗</span></div>
              <div className="metric-value">R$ 38.450<span>,00</span></div>
              <div className="metric-bottom"><span className="trend positive">↑ 12,8%</span><span>vs. mês anterior</span></div>
              <div className="metric-progress"><span style={{ width: "76.9%" }} /></div>
              <div className="metric-foot"><span>Meta mensal</span><strong>76,9% de R$ 50 mil</strong></div>
            </article>

            <article className="metric-card">
              <div className="metric-top"><span>Vendas realizadas</span><span className="metric-icon blue">↗</span></div>
              <div className="metric-value">42</div>
              <div className="metric-bottom"><span className="trend positive">↑ 8,3%</span><span>vs. mês anterior</span></div>
              <div className="metric-description">Vendas registradas neste mês</div>
            </article>

            <article className="metric-card">
              <div className="metric-top"><span>Oportunidades abertas</span><span className="metric-icon gold">◎</span></div>
              <div className="metric-value">18</div>
              <div className="metric-bottom"><span className="trend neutral">R$ 64.200</span><span>em potencial</span></div>
              <div className="metric-description">8 oportunidades exigem atenção</div>
            </article>

            <article className="metric-card">
              <div className="metric-top"><span>Clientes ativos</span><span className="metric-icon purple">♧</span></div>
              <div className="metric-value">126</div>
              <div className="metric-bottom"><span className="trend positive">↑ 4,2%</span><span>vs. mês anterior</span></div>
              <div className="metric-description">12 clientes atendidos esta semana</div>
            </article>
          </section>

          <section className="main-grid">
            <article className="panel sales-panel">
              <div className="panel-header">
                <div><h2>Evolução de vendas</h2><p>Acompanhe o desempenho ao longo do tempo.</p></div>
                <button className="select-button">Últimos 7 meses <span>⌄</span></button>
              </div>
              <div className="chart-legend"><span><i className="legend-current" /> Este ano</span><span><i className="legend-previous" /> Ano anterior</span></div>
              <div className="chart">
                <div className="chart-y-labels"><span>50 mil</span><span>40 mil</span><span>30 mil</span><span>20 mil</span><span>10 mil</span><span>0</span></div>
                <div className="chart-plot">
                  <div className="chart-gridlines"><i /><i /><i /><i /><i /><i /></div>
                  <svg viewBox="0 0 620 190" preserveAspectRatio="none" className="chart-svg" role="img" aria-label="Gráfico ilustrativo de evolução de vendas">
                    <defs><linearGradient id="salesFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#8da88d" stopOpacity=".25" /><stop offset="100%" stopColor="#8da88d" stopOpacity="0" /></linearGradient></defs>
                    <path d="M0 150 C35 140 45 125 88 132 S145 115 176 120 S235 83 264 101 S320 90 352 83 S410 95 440 66 S495 70 528 45 S585 48 620 20 L620 190 L0 190 Z" fill="url(#salesFill)" />
                    <path d="M0 150 C35 140 45 125 88 132 S145 115 176 120 S235 83 264 101 S320 90 352 83 S410 95 440 66 S495 70 528 45 S585 48 620 20" fill="none" stroke="#8da88d" strokeWidth="3" vectorEffect="non-scaling-stroke" />
                    <path d="M0 166 C35 155 55 160 88 150 S145 143 176 150 S235 130 264 139 S320 125 352 132 S410 115 440 120 S495 100 528 110 S585 95 620 90" fill="none" stroke="#66716a" strokeWidth="2" strokeDasharray="5 6" vectorEffect="non-scaling-stroke" />
                    <circle cx="620" cy="20" r="5" fill="#d9a31a" stroke="#1c2922" strokeWidth="3" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <div className="chart-x-labels"><span>Jun</span><span>Jul</span><span>Ago</span><span>Set</span><span>Out</span><span>Nov</span><span>Dez</span></div>
                </div>
              </div>
            </article>

            <article className="panel goal-panel">
              <div className="panel-header"><div><h2>Meta do mês</h2><p>Seu progresso em dezembro.</p></div><span className="goal-menu">···</span></div>
              <div className="goal-chart-wrap">
                <div className="goal-chart"><div className="goal-chart-inner"><strong>76,9%</strong><span>da meta</span></div></div>
              </div>
              <div className="goal-total"><strong>R$ 38.450,00</strong><span>de R$ 50.000,00</span></div>
              <div className="goal-remaining"><span>Faltam</span><strong>R$ 11.550,00</strong></div>
              <div className="goal-note"><span>✳</span> Mantendo o ritmo atual, você está próximo de atingir sua meta.</div>
            </article>
          </section>

          <section className="bottom-grid">
            <article className="panel agenda-panel">
              <SectionTitle title="Agenda de hoje" action="Ver agenda" />
              <div className="agenda-date"><span className="date-number">07</span><div><strong>Segunda-feira</strong><span>Dezembro de 2026</span></div><span className="agenda-total">4 atividades</span></div>
              <div className="activity-list">
                {activities.map((activity) => (
                  <div className="activity-item" key={activity.time}>
                    <span className="activity-time">{activity.time}</span>
                    <span className={`activity-line ${activity.color}`} />
                    <div className="activity-details"><strong>{activity.title}</strong><span>{activity.type}</span></div>
                    <button className="activity-more" aria-label="Mais opções">···</button>
                  </div>
                ))}
              </div>
            </article>

            <article className="panel radar-panel">
              <div className="radar-heading">
                <div className="radar-symbol">✳</div>
                <div><h2>Radar Comercial</h2><p>Oportunidades identificadas para você.</p></div>
                <span className="radar-badge">5 novas</span>
              </div>
              <div className="radar-highlight"><div className="radar-highlight-top"><span>OPORTUNIDADE DE RECUPERAÇÃO</span><span className="priority-high">ALTA PRIORIDADE</span></div><strong>Clientes com redução de compras</strong><p>3 clientes apresentaram queda no volume de compras nos últimos 60 dias.</p><button>Ver oportunidades <span>→</span></button></div>
              <div className="radar-footer"><span>Última atualização: hoje, 08:15</span><button>Explorar Radar →</button></div>
            </article>
          </section>

          <section className="panel opportunities-panel">
            <SectionTitle title="Oportunidades em destaque" action="Ver todas" />
            <div className="table-wrap">
              <table>
                <thead><tr><th>CLIENTE</th><th>OPORTUNIDADE</th><th>VALOR POTENCIAL</th><th>PRIORIDADE</th><th /></tr></thead>
                <tbody>{opportunities.map((item) => (
                  <tr key={item.name}>
                    <td><strong>{item.name}</strong></td><td>{item.detail}</td><td className="table-value">{item.value}</td>
                    <td><span className={`priority-pill ${item.color}`}>{item.priority}</span></td><td><button className="row-arrow">→</button></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </section>

          <footer className="dashboard-footer"><span>© 2026 NEXORA · Inteligência Comercial</span><span>Todos os dados exibidos são ilustrativos.</span></footer>
        </div>
      </main>
    </div>
  );
}
