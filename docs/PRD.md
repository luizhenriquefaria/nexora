# NEXORA — Product Requirements Document

**Produto:** NEXORA  
**Conceito:** Inteligência Comercial  
**Versão do documento:** 1.0  
**Status:** Em desenvolvimento  
**Idioma inicial:** Português brasileiro

---

## 1. Visão do produto

A NEXORA é uma plataforma de inteligência e organização comercial destinada a profissionais de vendas internas e externas, representantes comerciais, vendedores autônomos e equipes comerciais.

Seu objetivo é centralizar informações de clientes, produtos, vendas, oportunidades, orçamentos e atividades, transformando dados comerciais em informações úteis para a tomada de decisões.

A plataforma deve ajudar o profissional a compreender sua carteira, identificar clientes que precisam de atenção, acompanhar oportunidades e planejar ações comerciais.

A NEXORA terá identidade, marca e posicionamento próprios, independentes de qualquer empresa ou sistema externo.

## 2. Problemas que pretende resolver

- Informações comerciais espalhadas em diferentes ferramentas.
- Dificuldade para acompanhar o histórico dos clientes.
- Falta de organização de contatos, visitas e retornos.
- Perda de oportunidades por falta de acompanhamento.
- Dificuldade para interpretar histórico de vendas.
- Falta de visibilidade sobre clientes em risco.
- Dificuldade para acompanhar metas e comissões.
- Ausência de informações consolidadas para decisões comerciais.

## 3. Público-alvo

- Vendedores internos.
- Vendedores externos.
- Representantes comerciais.
- Profissionais autônomos.
- Pequenas equipes comerciais.
- Empresas que desejam organizar suas operações de relacionamento e vendas.

A primeira aplicação será compatível com segmentos como repintura automotiva, pintura industrial, lojas de tintas, oficinas, funilarias e revendedores.

A arquitetura deverá permitir utilização em outros segmentos sem depender de regras exclusivas de um setor.

## 4. Princípios do produto

1. Organização antes de automação.
2. Informações claras e rastreáveis.
3. Decisões comerciais explicáveis.
4. Autonomia do usuário.
5. Segurança e privacidade desde a arquitetura.
6. Histórico preservado.
7. Nenhuma alteração crítica silenciosa.
8. Interface acessível e adaptável a diferentes dispositivos.
9. Cálculos financeiros centralizados e consistentes.
10. Inteligência comercial como apoio, nunca como substituta da decisão humana.

## 5. Módulos funcionais

### 5.1. Visão geral

Dashboard com indicadores financeiros, evolução de vendas, clientes prioritários, agenda, oportunidades, orçamentos e Radar Comercial.

### 5.2. Clientes

- Cadastro de pessoas físicas e jurídicas.
- Segmentação comercial.
- Múltiplos contatos e endereços.
- Potencial estimado.
- Preferências e condições comerciais.
- Histórico cronológico de relacionamento.
- Classificação de situação e prioridade.
- Detecção de possíveis duplicidades.
- Importação de cadastros.
- Lixeira e restauração.

### 5.3. Produtos

- Cadastro de produtos.
- Categorias e subcategorias.
- Marcas e códigos.
- Códigos alternativos.
- Arquivamento de produtos descontinuados.
- Associação de produtos a vendas e oportunidades.

### 5.4. Vendas e devoluções

- Cadastro manual de vendas.
- Importação de arquivos CSV e Excel.
- Vendas com vários itens.
- Vendas sem cliente identificado.
- Identificação de duplicidades.
- Correções auditáveis.
- Registro de devoluções parciais e totais.
- Associação de devoluções a vendas anteriores.
- Histórico de importações.

### 5.5. Oportunidades

- Pipeline comercial.
- Identificação de necessidades.
- Valor potencial.
- Probabilidade de conversão.
- Prioridade.
- Próxima ação.
- Motivo obrigatório de perda.
- Possibilidade de reabertura.
- Histórico de alterações.

Etapas:
1. Identificada.
2. Primeiro contato.
3. Em negociação.
4. Orçamento enviado.
5. Ganha.
6. Perdida.

Uma oportunidade ganha não deve gerar uma venda fictícia.

### 5.6. Orçamentos

- Cadastro manual e importação.
- Produtos, quantidades e valores.
- Validade e situação.
- Acompanhamento de retorno.
- Associação opcional com oportunidades.
- Conversão parcial ou total em vendas.
- Controle de saldo ainda não convertido.
- Histórico de atualizações.

### 5.7. Agenda e atividades

- Ligações.
- WhatsApp.
- Visitas.
- Reuniões.
- Retornos de orçamento.
- Pós-venda.
- Tarefas e lembretes.
- Visualizações diária, semanal e mensal.
- Reagendamentos com histórico.
- Identificação de conflitos de horário.

### 5.8. Rotas e visitas

- Seleção de clientes.
- Montagem de roteiros.
- Organização da sequência de visitas.
- Otimização de trajetos.
- Visualização em mapa.
- Estimativa de distância e duração.
- Registro do resultado de cada visita.

### 5.9. Radar Comercial

Módulo de inteligência que cruza histórico de compras, catálogo de produtos, categorias e perfil dos clientes para sugerir possibilidades comerciais.

Cada sugestão deverá apresentar:
- Oportunidade identificada.
- Justificativa.
- Perguntas para diagnóstico.
- Próxima ação sugerida.
- Nível de confiança.
- Limitações da análise.

O Radar não deverá criar oportunidades automaticamente.

### 5.10. Clientes para agir

Fila dinâmica de clientes que merecem atenção com base em fatores como:

- Tempo desde a última compra.
- Frequência habitual.
- Queda de faturamento.
- Potencial comercial.
- Orçamentos sem retorno.
- Oportunidades abertas.
- Atividades pendentes.
- Tempo desde o último contato.

As recomendações devem explicar os motivos e permitir aceitação, adaptação ou rejeição.

### 5.11. Metas e comissões

- Metas mensais.
- Acompanhamento do faturamento.
- Comissão estimada e confirmada.
- Premiações.
- Projeções.
- Fechamentos mensais.
- Ajustes e retificações auditáveis.

As regras financeiras iniciais serão documentadas em BUSINESS_RULES.md.

### 5.12. Relatórios

- Vendas e faturamento.
- Clientes.
- Produtos.
- Cidades e segmentos.
- Devoluções.
- Oportunidades.
- Orçamentos e conversões.
- Visitas.
- Comissões e premiações.

Exportação para Excel e PDF.

### 5.13. Importações

Central de importação para clientes, produtos, vendas, histórico e orçamentos.

Fluxo:
1. Selecionar arquivo.
2. Mapear colunas.
3. Validar informações.
4. Identificar duplicidades.
5. Visualizar prévia.
6. Confirmar importação.
7. Consultar relatório do processamento.

Nenhuma atualização conflitante deverá sobrescrever dados silenciosamente.

### 5.14. Notificações

Central interna de notificações com prioridades informativa, atenção e urgente.

Deverá permitir leitura, adiamento quando aplicável e remoção da central sem apagar o registro original.

### 5.15. Configurações e segurança

- Perfil e preferências.
- Tema visual.
- Metas e comissões.
- Horários de trabalho.
- Preferências de notificações.
- Gerenciamento de sessões.
- Autenticação em dois fatores.
- Exportação de dados.
- Lixeira.
- Encerramento de conta.
- Status do sistema.

## 6. Usuários e isolamento de dados

A primeira utilização será individual.

A arquitetura deverá estar preparada para múltiplos usuários, com banco compartilhado e isolamento lógico dos registros.

Cada usuário terá sua própria carteira comercial e seus próprios dados.

Não haverá compartilhamento automático entre usuários.

## 7. Autenticação

Métodos previstos:

- E-mail e senha.
- Google OAuth.
- Recuperação de senha.
- Sessões persistentes.
- Autenticação em dois fatores opcional.

Não haverá login pelo Facebook na primeira versão.

## 8. Experiência e identidade visual

A NEXORA deverá apresentar uma identidade corporativa, moderna, sofisticada e tecnológica.

Diretrizes:
- Interface espaçosa.
- Tema escuro como direção visual principal.
- Temas claro e automático.
- Fonte Inter.
- Navegação consistente.
- Responsividade completa.
- Acessibilidade.
- Linguagem profissional, direta e humana.

Paleta:
- Folha Clara: #E3E8DA
- Verde Pinheiro: #2C4A3B
- Mostarda Ouro: #D9A31A

## 9. Navegação principal

- Visão geral.
- Clientes.
- Agenda e atividades.
- Rotas e visitas.
- Oportunidades.
- Orçamentos.
- Vendas e devoluções.
- Radar Comercial.
- Produtos.
- Relatórios.
- Metas e comissões.
- Central de importação.
- Configurações.

No celular, a navegação principal terá cinco áreas:
- Início.
- Clientes.
- Agenda.
- Comercial.
- Menu.

## 10. Requisitos não funcionais

- Segurança por usuário.
- Row Level Security no banco de dados.
- Validação no servidor.
- Integridade referencial.
- Auditoria de operações críticas.
- Tratamento de erros.
- Desempenho adequado.
- Responsividade.
- Acessibilidade.
- Código tipado e organizado.
- Testes automatizados.
- Documentação técnica.
- Proteção de credenciais.
- Conformidade com a LGPD.

## 11. Fora do escopo inicial

As seguintes funcionalidades ficam previstas para fases futuras:

- Aplicativo nativo.
- Funcionamento offline completo.
- Notificações push.
- Dashboard totalmente personalizável.
- Backups independentes da infraestrutura contratada.

Essas funcionalidades não estão descartadas, apenas adiadas.

## 12. Estratégia de desenvolvimento

O desenvolvimento será dividido em fases:

1. Fundação técnica, autenticação, segurança e identidade visual.
2. Clientes e produtos.
3. Vendas, importações e devoluções.
4. Agenda, oportunidades, orçamentos e visitas.
5. Radar Comercial, metas, comissões e projeções.
6. Dashboard, relatórios e experiência.
7. PWA, testes, otimização e produção.

Cada fase deverá ser validada antes de avançar.

## 13. Critérios gerais de qualidade

- Uma venda com vários itens deve contar como uma única venda.
- Vendas sem cliente identificado devem ser permitidas.
- Devoluções não podem reduzir o faturamento duas vezes.
- Reimportações não podem duplicar registros.
- Oportunidades ganhas não criam vendas fictícias.
- Conversões parciais devem controlar saldos.
- Fechamentos financeiros não podem ser alterados silenciosamente.
- Usuários não podem acessar dados de outros usuários.
- Histórico comercial e financeiro deve ser preservado.

## 14. Situação atual

A NEXORA está em fase inicial de desenvolvimento.

O ambiente local foi criado com Next.js, React, TypeScript e Tailwind CSS.

Git já foi inicializado e o primeiro commit foi registrado.

A configuração do Supabase, autenticação, arquitetura de dados e interface própria ainda será desenvolvida.

---

**Documento de referência:** mudanças de escopo ou requisitos deverão ser registradas e avaliadas antes da implementação.
