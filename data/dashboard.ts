type MenuItem = {
  icon: string;
  label: string;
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
    items: [{ icon: "⌂", label: "Visão geral", active: true }],
  },
  {
    section: "RELACIONAMENTO",
    items: [
      { icon: "♧", label: "Clientes" },
      { icon: "▦", label: "Agenda e atividades" },
      { icon: "⌖", label: "Rotas e visitas" },
    ],
  },
  {
    section: "COMERCIAL",
    items: [
      { icon: "◎", label: "Oportunidades", count: "8" },
      { icon: "▤", label: "Orçamentos" },
      { icon: "↗", label: "Vendas e devoluções" },
    ],
  },
  {
    section: "INTELIGÊNCIA",
    items: [
      { icon: "✳", label: "Radar Comercial", count: "5" },
      { icon: "◇", label: "Produtos" },
      { icon: "▥", label: "Relatórios" },
    ],
  },
  {
    section: "GESTÃO",
    items: [
      { icon: "◷", label: "Metas e comissões" },
      { icon: "⇧", label: "Central de importação" },
      { icon: "⚙", label: "Configurações" },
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
