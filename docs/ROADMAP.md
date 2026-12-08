# NEXORA — Roadmap de Desenvolvimento

**Versão:** 1.0
**Status:** Planejamento aprovado
**Objetivo:** Organizar a evolução da NEXORA em fases, com entregas verificáveis, dependências e critérios de conclusão.

---

## 1. Diretrizes de desenvolvimento

- Desenvolver uma fase por vez, validando suas entregas antes de avançar.
- Preservar funcionalidades já existentes durante a evolução.
- Priorizar estrutura, segurança e integridade dos dados antes de funcionalidades avançadas.
- Evitar antecipar funcionalidades de fases futuras.
- Não considerar uma funcionalidade concluída apenas porque sua interface está pronta.
- Toda entrega deverá contemplar validação, tratamento de erros e persistência quando aplicável.
- Atualizar a documentação quando decisões ou estruturas forem alteradas.
- Não estabelecer prazos artificiais: o avanço será determinado pela conclusão dos critérios de cada fase.

## 2. Fase 1 — Fundação técnica, autenticação e segurança

**Objetivo:** Preparar a estrutura necessária para desenvolver a aplicação com segurança e consistência.

### Entregas

1. Revisar e consolidar a estrutura de diretórios.
2. Definir padrões de nomenclatura, organização e importação.
3. Configurar variáveis de ambiente e proteção de credenciais.
4. Preparar a integração com Supabase.
5. Definir o modelo inicial de usuários e isolamento de dados.
6. Implementar autenticação por e-mail e senha.
7. Implementar Google OAuth.
8. Implementar recuperação de senha e persistência de sessão.
9. Criar perfil e preferências básicas do usuário.
10. Implementar políticas RLS e validações no servidor.
11. Consolidar a identidade visual e os componentes compartilhados.
12. Preservar o funcionamento do dashboard atual.

### Critérios de conclusão

- Aplicação conectada ao Supabase.
- Login, logout e recuperação de senha funcionais.
- Google OAuth funcional.
- Sessões persistentes.
- Dados isolados por usuário.
- Credenciais protegidas.
- Estrutura técnica documentada.
- Dashboard atual funcionando.

## 3. Fase 2 — Clientes e produtos

**Objetivo:** Construir a base de informações comerciais.

### Entregas

**Clientes**

- Cadastro, consulta, edição e arquivamento.
- Pessoas físicas e jurídicas.
- Contatos e endereços.
- Segmentação e classificação.
- Potencial comercial e prioridade.
- Histórico cronológico.
- Identificação de possíveis duplicidades.
- Lixeira e restauração.

**Produtos**

- Cadastro, consulta, edição e arquivamento.
- Categorias e subcategorias.
- Marcas e códigos.
- Códigos alternativos.
- Associação com registros comerciais.

### Critérios de conclusão

- Operações de cadastro persistidas no banco.
- Validações funcionando.
- Relacionamentos consistentes.
- Isolamento de dados validado.
- Histórico preservado.
- Interface responsiva.

## 4. Fase 3 — Vendas, importações e devoluções

**Objetivo:** Implementar o registro e o controle das movimentações comerciais.

### Entregas

**Vendas**

- Cadastro manual.
- Vendas com múltiplos itens.
- Vendas sem cliente identificado.
- Associação com clientes e produtos.
- Histórico e correções auditáveis.

**Importações**

- Importação de clientes, produtos e vendas.
- Suporte a CSV e Excel.
- Mapeamento de colunas.
- Validação e prévia.
- Identificação de duplicidades.
- Confirmação e relatório de processamento.

**Devoluções**

- Devoluções parciais e totais.
- Associação com vendas anteriores.
- Controle de quantidades e valores.
- Histórico de alterações.

### Critérios de conclusão

- Vendas com múltiplos itens contabilizadas corretamente.
- Vendas sem cliente permitidas.
- Reimportações sem duplicidade.
- Devoluções sem desconto duplicado no faturamento.
- Correções auditáveis.
- Integridade financeira validada.

## 5. Fase 4 — Operação comercial

**Objetivo:** Organizar o acompanhamento de clientes, negociações e atividades.

### Entregas

**Agenda e atividades**

- Ligações, mensagens, visitas e reuniões.
- Tarefas e lembretes.
- Retornos e pós-venda.
- Visualizações diária, semanal e mensal.
- Reagendamentos com histórico.
- Identificação de conflitos.

**Oportunidades**

- Pipeline comercial.
- Etapas e probabilidades.
- Valor potencial e prioridade.
- Próxima ação.
- Motivos padronizados de perda.
- Concorrente escolhido e potencial de recuperação.
- Histórico e possibilidade de reabertura.

**Orçamentos**

- Cadastro manual.
- Produtos, quantidades e valores.
- Validade e situação.
- Acompanhamento de retorno.
- Associação opcional com oportunidades.
- Conversão parcial ou total em vendas.
- Controle de saldo restante.

**Rotas e visitas**

- Seleção individual ou por filtros.
- Montagem e otimização de roteiros.
- Visualização em mapa.
- Compromissos com horário fixo.
- Reordenação manual.
- Registro de resultados.

### Critérios de conclusão

- Atividades vinculadas corretamente aos clientes.
- Histórico de reagendamentos preservado.
- Oportunidades com fluxo completo.
- Motivos de perda obrigatórios.
- Conversões de orçamento com saldo correto.
- Rotas respeitando compromissos fixos.
- Visitas com registro de resultado.

## 6. Fase 5 — Inteligência comercial, metas e comissões

**Objetivo:** Transformar os dados registrados em informações úteis para decisões comerciais.

### Entregas

**Radar Comercial**

- Cruzamento de histórico de compras, produtos e perfil dos clientes.
- Identificação de oportunidades potenciais.
- Justificativas para cada sugestão.
- Perguntas para diagnóstico.
- Próximas ações sugeridas.
- Níveis de confiança e limitações.

**Clientes para agir**

- Identificação de clientes que merecem atenção.
- Análise de frequência e recência de compras.
- Identificação de queda de faturamento.
- Orçamentos sem retorno.
- Oportunidades e atividades pendentes.
- Justificativas para cada recomendação.

**Metas e comissões**

- Configuração de metas.
- Acompanhamento de faturamento.
- Cálculo de comissões.
- Premiações e projeções.
- Fechamentos mensais.
- Ajustes e retificações auditáveis.

### Critérios de conclusão

- Recomendações baseadas em dados disponíveis.
- Justificativas apresentadas ao usuário.
- Nenhuma oportunidade criada automaticamente pelo Radar.
- Cálculos financeiros centralizados.
- Comissões e premiações validadas.
- Fechamentos com rastreabilidade.

## 7. Fase 6 — Dashboard, relatórios e experiência

**Objetivo:** Consolidar a experiência de gestão e visualização dos dados comerciais.

### Entregas

**Dashboard**

- Conectar os componentes existentes aos dados reais.
- Indicadores financeiros.
- Evolução de vendas.
- Clientes prioritários.
- Agenda e oportunidades.
- Orçamentos.
- Radar Comercial.
- Metas e comissões.

**Relatórios**

- Vendas e faturamento.
- Clientes e produtos.
- Cidades e segmentos.
- Devoluções.
- Oportunidades e orçamentos.
- Visitas.
- Comissões e premiações.
- Exportação para Excel e PDF.

**Experiência**

- Revisão da navegação.
- Consistência visual entre módulos.
- Responsividade.
- Acessibilidade.
- Estados de carregamento, erro e ausência de dados.
- Revisão de desempenho.

### Critérios de conclusão

- Dashboard alimentado por dados reais.
- Indicadores compatíveis com as regras comerciais.
- Relatórios consistentes.
- Exportações funcionais.
- Navegação uniforme.
- Experiência validada em desktop e dispositivos móveis.

## 8. Fase 7 — PWA, testes, otimização e produção

**Objetivo:** Preparar a aplicação para uso estável em ambiente de produção.

### Entregas

- Configuração PWA.
- Instalação em dispositivos compatíveis.
- Revisão de desempenho.
- Testes unitários.
- Testes de integração.
- Testes de fluxos completos.
- Testes de isolamento e segurança.
- Revisão de acessibilidade.
- Tratamento de erros e registros.
- Configuração de produção.
- Publicação e validação do ambiente.
- Documentação operacional.

### Critérios de conclusão

- Testes essenciais aprovados.
- Segurança e isolamento validados.
- Desempenho revisado.
- Aplicação publicada.
- Fluxos principais funcionando em produção.
- Documentação atualizada.

## 9. Dependências entre fases

A sequência de desenvolvimento deverá respeitar as seguintes dependências:

- A Fase 1 estabelece a fundação para todas as demais.
- A Fase 2 fornece os cadastros necessários às movimentações comerciais.
- A Fase 3 depende dos clientes e produtos para manter integridade nos registros.
- A Fase 4 utiliza clientes, produtos, vendas e orçamentos.
- A Fase 5 depende de histórico comercial consistente.
- A Fase 6 consolida informações produzidas pelos módulos anteriores.
- A Fase 7 valida e prepara o conjunto da aplicação para produção.

As fases poderão ter pequenas atividades sobrepostas quando isso não comprometer as dependências ou a estabilidade do sistema.

## 10. Controle de progresso

O andamento deverá ser atualizado neste documento conforme as entregas forem concluídas.

Estados permitidos:

- **Não iniciado:** entrega ainda não começou.
- **Em andamento:** implementação em execução.
- **Em validação:** implementação concluída, aguardando testes.
- **Concluído:** critérios de aceitação atendidos.
- **Bloqueado:** depende de decisão ou entrega pendente.

Uma fase só deverá ser considerada concluída quando seus critérios de conclusão forem atendidos.

---

**Documentos relacionados:** `PRD.md`, `ARCHITECTURE.md`, `DECISIONS.md`, `BUSINESS_RULES.md`, `DATABASE.md` e `SECURITY.md`.
