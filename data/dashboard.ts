
type MenuItem = {
  icon: string;
  label: string;
  href: string;
  active?: boolean;
  count?: string;
};

type MenuGroup = {
  section: string;
  items: MenuItem[];
};

export const menu: MenuGroup[] = [
  {
    section: "WORKSPACE",
    items: [
      { icon: "⌂", label: "Visão geral", href: "/", active: true },
    ],
  },
  {
    section: "RELACIONAMENTO",
    items: [
      { icon: "♧", label: "Clientes", href: "/clientes" },
      { icon: "▦", label: "Agenda e atividades", href: "/agenda" },
      { icon: "⌖", label: "Rotas e visitas", href: "/rotas" },
    ],
  },
  {
    section: "COMERCIAL",
    items: [
      { icon: "◎", label: "Oportunidades", href: "/oportunidades", count: "8" },
      { icon: "▤", label: "Orçamentos", href: "/orcamentos" },
      { icon: "↗", label: "Vendas e devoluções", href: "/vendas" },
    ],
  },
  {
    section: "INTELIGÊNCIA",
    items: [
      { icon: "✳", label: "Radar Comercial", href: "/radar", count: "5" },
      { icon: "◇", label: "Produtos", href: "/produtos" },
      { icon: "▥", label: "Relatórios", href: "/relatorios" },
    ],
  },
  {
    section: "GESTÃO",
    items: [
      { icon: "◷", label: "Metas e comissões", href: "/metas" },
      { icon: "⇧", label: "Central de importação", href: "/importacoes" },
      { icon: "⚙", label: "Configurações", href: "/configuracoes" },
    ],
  },
];

export const activities = [
  {
    time: "09:00",
    title: "Retorno — Auto Center São Paulo",
    type: "Ligação",
    color: "gold",
  },
  {
    time: "10:30",
    title: "Visita — Oficina do Marcos",
    type: "Visita",
    color: "green",
  },
  {
    time: "14:00",
    title: "Negociação — Tintas Oliveira",
    type: "Reunião",
    color: "blue",
  },
  {
    time: "15:30",
    title: "Pós-venda — Funilaria Central",
    type: "Retorno",
    color: "purple",
  },
];

export const opportunities = [
  {
    name: "Auto Center São Paulo",
    detail: "Linha de primers e complementos",
    value: "R$ 8.500",
    priority: "Alta",
    color: "red",
  },
  {
    name: "Oficina do Marcos",
    detail: "Ampliação da linha de produtos",
    value: "R$ 5.200",
    priority: "Média",
    color: "gold",
  },
  {
    name: "Tintas Oliveira",
    detail: "Nova negociação comercial",
    value: "R$ 3.800",
    priority: "Média",
    color: "gold",
  },
];
