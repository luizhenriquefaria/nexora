# NEXORA — Modelo de Dados

**Versão:** 1.0
**Banco:** PostgreSQL
**Plataforma:** Supabase
**Identificadores:** UUID
**Status:** Modelo conceitual aprovado para revisão

---

## 1. Objetivo

Definir a estrutura lógica do banco de dados da NEXORA, suas entidades, relacionamentos, restrições e regras de integridade.

Este documento será a referência para a criação das migrações SQL.

O modelo deverá garantir:
- Integridade dos dados.
- Isolamento entre usuários.
- Histórico comercial e financeiro.
- Rastreabilidade de alterações.
- Consistência dos cálculos.
- Capacidade de evolução.

## 2. Princípios do banco

1. PostgreSQL como banco relacional.
2. UUID como identificador primário.
3. Banco compartilhado com isolamento lógico por usuário.
4. RLS obrigatório para dados privados.
5. Chaves estrangeiras para garantir relacionamentos.
6. Índices nas consultas frequentes.
7. Exclusão lógica quando houver necessidade de preservar histórico.
8. Auditoria de operações críticas.
9. Integridade financeira.
10. Evitar duplicação desnecessária de informações.

## 3. Convenções

### Identificadores

- Chaves primárias: `id UUID`.
- Relacionamentos: UUID com chave estrangeira.
- Identificadores externos nunca substituirão o UUID interno.

### Datas

- `created_at`: criação.
- `updated_at`: última atualização.
- `deleted_at`: exclusão lógica, quando aplicável.
- Datas e horários armazenados de maneira consistente, utilizando `timestamptz` quando representarem instantes.

A aplicação utilizará o fuso horário configurado pelo usuário, inicialmente `America/Sao_Paulo`.

### Usuários

Tabelas privadas deverão possuir `user_id UUID` associado ao usuário proprietário, salvo entidades auxiliares justificadamente globais.

### Valores financeiros

- Valores monetários serão armazenados em centavos utilizando `BIGINT` ou estratégia decimal equivalente devidamente justificada.
- Percentuais terão precisão definida.
- Cálculos e arredondamentos serão centralizados.
- Não utilizar `FLOAT` ou `REAL` para valores monetários.

### Exclusão

A exclusão física não será utilizada indiscriminadamente.

Registros financeiros, históricos e auditorias deverão preservar sua integridade.

Relacionamentos não deverão utilizar `ON DELETE CASCADE` sem justificativa explícita.

## 4. Núcleo 1 — Usuários e segurança

### 4.1. profiles

Finalidade: armazenar informações complementares do usuário autenticado.

Campos principais:
- id UUID, associado ao identificador de autenticação.
- display_name.
- avatar_url.
- phone.
- created_at.
- updated_at.

### 4.2. user_preferences

Finalidade: preferências individuais.

Campos:
- id.
- user_id.
- theme.
- timezone.
- locale.
- date_format.
- time_format.
- text_size.
- contrast_preference.
- created_at.
- updated_at.

### 4.3. user_settings

Finalidade: configurações comerciais e operacionais.

Campos:
- id.
- user_id.
- default_goal_amount.
- default_commission_rate.
- work_schedule.
- notification_settings.
- created_at.
- updated_at.

### 4.4. user_sessions

Finalidade: informações complementares de gerenciamento de sessões e dispositivos, quando suportadas pela integração de autenticação.

Não substituirá os mecanismos de segurança e revogação de sessão do provedor de autenticação.

### 4.5. security_events

Finalidade: registrar eventos relevantes de segurança.

Campos:
- id.
- user_id.
- event_type.
- description.
- metadata limitada e não sensível.
- created_at.

Não armazenar senhas, tokens ou credenciais.

## 5. Núcleo 2 — Clientes

### 5.1. customers

Finalidade: cadastro principal de clientes.

Campos:
- id.
- user_id.
- person_type: individual ou business.
- document_number, quando informado.
- name.
- trade_name.
- commercial_segment_id.
- status.
- estimated_potential.
- preferred_brands.
- payment_preferences.
- credit_limit.
- notes.
- purchase_frequency_days.
- frequency_adjusted_manually.
- created_at.
- updated_at.
- deleted_at.

O limite de crédito será apenas uma informação comercial. Não representa controle financeiro ou concessão de crédito.

### 5.2. commercial_segments

Finalidade: classificação comercial dos clientes.

Segmentos iniciais:
- Oficina.
- Funilaria e pintura.
- Indústria.
- Loja de tintas.
- Revendedor.
- Pintor ou autônomo.
- Consumidor final.
- Outros.

A classificação de pessoa física ou jurídica será independente do segmento.

### 5.3. customer_contacts

Finalidade: armazenar múltiplos contatos por cliente.

Campos:
- id.
- user_id.
- customer_id.
- name.
- role.
- phone.
- email.
- is_primary.
- notes.
- created_at.
- updated_at.

### 5.4. customer_addresses

Finalidade: armazenar múltiplos endereços.

Campos:
- id.
- user_id.
- customer_id.
- label.
- postal_code.
- street.
- number.
- complement.
- neighborhood.
- city.
- state.
- country.
- latitude.
- longitude.
- is_primary.
- created_at.
- updated_at.

### 5.5. customer_status_history

Finalidade: preservar alterações relevantes de situação do cliente.

Campos:
- id.
- user_id.
- customer_id.
- previous_status.
- new_status.
- reason.
- changed_at.

### 5.6. customer_merge_history

Finalidade: registrar uniões manuais de cadastros duplicados.

Campos:
- id.
- user_id.
- source_customer_id.
- target_customer_id.
- reason.
- merged_by.
- merged_at.

Nenhuma união será automática.

Históricos e vínculos deverão ser preservados.

## 6. Núcleo 3 — Produtos

### 6.1. product_categories

Finalidade: categorias personalizáveis.

Campos:
- id.
- user_id.
- name.
- description.
- status.
- created_at.
- updated_at.

### 6.2. product_subcategories

Finalidade: subcategorias vinculadas às categorias.

Campos:
- id.
- user_id.
- category_id.
- name.
- description.
- status.
- created_at.
- updated_at.

### 6.3. products

Finalidade: catálogo de produtos.

Campos:
- id.
- user_id.
- category_id.
- subcategory_id.
- brand.
- primary_code.
- description.
- unit.
- additional_data.
- status.
- created_at.
- updated_at.
- deleted_at.

### 6.4. product_codes

Finalidade: códigos alternativos e suas origens.

Campos:
- id.
- user_id.
- product_id.
- code.
- origin.
- is_primary.
- created_at.

Conflitos de códigos deverão exigir confirmação.

Produtos descontinuados serão arquivados, preservando seus vínculos históricos.

## 7. Núcleo 4 — Vendas e devoluções

### 7.1. sales

Finalidade: cabeçalho da venda.

Campos:
- id.
- user_id.
- customer_id, opcional.
- sale_date.
- original_document_number.
- source_company.
- source_system.
- source_seller.
- gross_amount_cents.
- discount_amount_cents.
- net_amount_cents.
- status.
- import_batch_id.
- source_record_id.
- created_at.
- updated_at.

Uma venda poderá existir sem cliente identificado e sem itens detalhados.

Não deverá existir um cliente fictício compartilhado para representar todas as vendas sem identificação.

### 7.2. sale_items

Finalidade: produtos e quantidades pertencentes a uma venda.

Campos:
- id.
- user_id.
- sale_id.
- product_id, opcional.
- original_product_code.
- description.
- quantity.
- unit_price_cents.
- discount_amount_cents.
- total_amount_cents.
- created_at.
- updated_at.

Uma venda poderá possuir vários itens.

O número de vendas será calculado pela quantidade de registros em sales, nunca pela quantidade de linhas em sale_items.

### 7.3. sale_corrections

Finalidade: registrar correções sem perder os valores originais.

Campos:
- id.
- user_id.
- sale_id.
- field_name.
- original_value.
- corrected_value.
- reason.
- corrected_by.
- corrected_at.

Relatórios utilizarão o valor vigente. A auditoria preservará o histórico.

### 7.4. returns

Finalidade: representar ocorrências de devolução.

Campos:
- id.
- user_id.
- customer_id, quando identificado.
- return_date.
- status.
- notes.
- created_at.
- updated_at.

### 7.5. return_items

Finalidade: representar cada item devolvido.

Campos:
- id.
- user_id.
- return_id.
- sale_id, opcional.
- sale_item_id, opcional.
- product_id, opcional.
- quantity.
- amount_cents.
- reason.
- other_reason_description.
- identification_status.
- created_at.

Motivos permitidos:
- Produto incorreto.
- Cor diferente da esperada.
- Problema de qualidade.
- Erro no pedido.
- Desistência.
- Quantidade maior que necessária.
- Problema na aplicação.
- Outros, com descrição obrigatória.

Uma devolução poderá ser parcial ou total.

A associação com venda anterior será sugerida, mas dependerá de confirmação humana.

A quantidade devolvida não poderá ultrapassar a quantidade vendida, salvo correção autorizada e auditada.

## 8. Núcleo 5 — Gestão comercial

### 8.1. opportunities

Finalidade: registrar possibilidades comerciais.

Campos:
- id.
- user_id.
- customer_id.
- product_id, opcional.
- category_id, opcional.
- title.
- need_description.
- potential_amount_cents.
- probability.
- stage.
- priority.
- next_action.
- next_action_date.
- loss_reason.
- loss_description.
- created_at.
- updated_at.
- deleted_at.

Uma oportunidade sempre deverá estar vinculada a um cliente cadastrado.

### 8.2. opportunity_history

Finalidade: preservar mudanças nas oportunidades.

Campos:
- id.
- user_id.
- opportunity_id.
- previous_stage.
- new_stage.
- previous_priority.
- new_priority.
- reason.
- changed_at.

### 8.3. quotes

Finalidade: cabeçalho dos orçamentos.

Campos:
- id.
- user_id.
- customer_id.
- opportunity_id, opcional.
- reference_number.
- issue_date.
- expiration_date.
- total_amount_cents.
- status.
- notes.
- created_at.
- updated_at.

### 8.4. quote_items

Finalidade: itens de cada orçamento.

Campos:
- id.
- user_id.
- quote_id.
- product_id, opcional.
- description.
- quantity.
- unit_price_cents.
- discount_amount_cents.
- total_amount_cents.
- created_at.
- updated_at.

### 8.5. quote_versions

Finalidade: preservar versões e atualizações de orçamentos.

Campos:
- id.
- user_id.
- quote_id.
- version_number.
- snapshot_data.
- total_amount_cents.
- created_at.

### 8.6. quote_sale_allocations

Finalidade: relacionar orçamentos e vendas.

Campos:
- id.
- user_id.
- quote_id.
- sale_id.
- allocated_amount_cents.
- created_at.

Uma venda poderá corresponder a vários orçamentos.

Um orçamento poderá ser convertido em várias vendas.

O saldo deverá ser controlado para evitar conversões acima do valor disponível, respeitando as regras de negócio.

## 9. Núcleo 6 — Relacionamento e agenda

### 9.1. activities

Finalidade: registrar atividades comerciais.

Campos:
- id.
- user_id.
- customer_id, opcional conforme o tipo.
- contact_id, opcional.
- activity_type.
- title.
- description.
- scheduled_start.
- scheduled_end.
- completed_at.
- result.
- status.
- next_action.
- created_at.
- updated_at.

Tipos:
- Ligação.
- WhatsApp.
- Visita.
- Reunião.
- Retorno de orçamento.
- Pós-venda.
- Outro.

### 9.2. activity_reminders

Finalidade: armazenar lembretes.

Campos:
- id.
- user_id.
- activity_id.
- reminder_at.
- status.
- created_at.

### 9.3. activity_reschedules

Finalidade: registrar reagendamentos.

Campos:
- id.
- user_id.
- activity_id.
- previous_start.
- new_start.
- previous_end.
- new_end.
- reason.
- changed_at.

### 9.4. routes

Finalidade: roteiros de visitas.

Campos:
- id.
- user_id.
- title.
- route_date.
- start_address.
- end_address.
- status.
- created_at.
- updated_at.

### 9.5. route_stops

Finalidade: paradas de cada roteiro.

Campos:
- id.
- user_id.
- route_id.
- customer_id.
- address_id.
- sequence_number.
- estimated_arrival.
- status.
- visit_result.
- notes.

A organização de rotas deverá preservar a sequência escolhida pelo usuário e permitir alterações durante o dia.

## 10. Núcleo 7 — Inteligência e financeiro

### 10.1. monthly_goals

Finalidade: metas mensais individuais.

Campos:
- id.
- user_id.
- reference_month.
- goal_amount_cents.
- created_at.
- updated_at.

Alterações de meta não deverão modificar meses anteriores.

### 10.2. commission_rules

Finalidade: regras de comissão e premiação.

Campos:
- id.
- user_id.
- name.
- effective_from.
- effective_until.
- configuration.
- status.
- created_at.

As faixas e condições serão documentadas em BUSINESS_RULES.md.

### 10.3. monthly_closings

Finalidade: fechamento mensal.

Campos:
- id.
- user_id.
- reference_month.
- gross_amount_cents.
- discounts_amount_cents.
- returns_amount_cents.
- net_amount_cents.
- commission_base_cents.
- estimated_commission_cents.
- confirmed_commission_cents.
- prize_amount_cents.
- status.
- closed_at.
- created_at.
- updated_at.

Estados:
- Aberto.
- Em conferência.
- Fechado.

### 10.4. closing_adjustments

Finalidade: registrar retificações posteriores ao fechamento.

Campos:
- id.
- user_id.
- closing_id.
- adjustment_type.
- amount_cents.
- reason.
- created_at.
- created_by.

Fechamentos não poderão ser alterados silenciosamente.

### 10.5. radar_suggestions

Finalidade: registrar sugestões comerciais do Radar.

Campos:
- id.
- user_id.
- customer_id.
- product_id, opcional.
- category_id, opcional.
- title.
- explanation.
- suggested_action.
- confidence_level.
- status.
- context_snapshot.
- created_at.
- updated_at.

### 10.6. radar_feedback

Finalidade: registrar avaliação das sugestões.

Campos:
- id.
- user_id.
- suggestion_id.
- feedback_type.
- comment.
- created_at.

### 10.7. priority_evaluations

Finalidade: registrar avaliações de prioridade dos clientes e oportunidades.

Campos:
- id.
- user_id.
- customer_id, opcional.
- opportunity_id, opcional.
- score.
- priority.
- reasons.
- evaluated_at.

### 10.8. sales_forecasts

Finalidade: registrar projeções comerciais.

Campos:
- id.
- user_id.
- reference_month.
- projected_amount_cents.
- confidence_level.
- assumptions.
- generated_at.

## 11. Núcleo 8 — Governança e importações

### 11.1. import_batches

Finalidade: controlar lotes de importação.

Campos:
- id.
- user_id.
- import_type.
- file_name.
- file_hash.
- status.
- total_records.
- processed_records.
- error_records.
- started_at.
- finished_at.

### 11.2. import_records

Finalidade: controlar cada registro importado.

Campos:
- id.
- user_id.
- import_batch_id.
- source_record_id.
- target_record_id.
- status.
- original_data.
- processed_data.
- error_description.
- created_at.

### 11.3. import_conflicts

Finalidade: registrar conflitos encontrados durante importações e reimportações.

Campos:
- id.
- user_id.
- import_batch_id.
- import_record_id.
- conflict_type.
- existing_data.
- incoming_data.
- resolution.
- resolved_by.
- resolved_at.

### 11.4. audit_logs

Finalidade: registrar operações relevantes.

Campos:
- id.
- user_id.
- actor_id.
- entity_type.
- entity_id.
- action.
- previous_data.
- new_data.
- reason.
- created_at.

Acesso à auditoria deverá ser controlado e registros não poderão ser alterados pelo fluxo normal da aplicação.

### 11.5. notifications

Finalidade: central de notificações.

Campos:
- id.
- user_id.
- category.
- priority.
- title.
- message.
- entity_type.
- entity_id.
- read_at.
- dismissed_at.
- remind_at.
- created_at.

Remover uma notificação da central não deverá apagar o registro comercial associado.

### 11.6. notification_preferences

Finalidade: preferências de recebimento de notificações.

Campos:
- id.
- user_id.
- category.
- enabled.
- quiet_hours.
- created_at.
- updated_at.

Alertas críticos de segurança não poderão ser desativados.

### 11.7. trash_records

Finalidade: controlar itens excluídos logicamente.

Campos:
- id.
- user_id.
- entity_type.
- entity_id.
- original_data.
- deleted_at.
- expires_at.
- restored_at.

A lixeira deverá respeitar o período de 30 dias, observadas as obrigações de preservação de dados.

## 12. Relacionamentos principais

- profiles 1:1 auth.users.
- customers 1:N customer_contacts.
- customers 1:N customer_addresses.
- customers 1:N sales.
- sales 1:N sale_items.
- returns 1:N return_items.
- customers 1:N opportunities.
- opportunities 1:N opportunity_history.
- customers 1:N quotes.
- quotes 1:N quote_items.
- quotes N:N sales, por quote_sale_allocations.
- customers 1:N activities.
- routes 1:N route_stops.
- customers 1:N radar_suggestions.
- import_batches 1:N import_records.
- usuários 1:N registros privados dos módulos.

Relacionamentos opcionais deverão aceitar ausência de vínculo quando previsto nas regras comerciais.

## 13. Integridade e restrições

O modelo deverá implementar, conforme aplicável:

- Chaves primárias e estrangeiras.
- Campos obrigatórios.
- Restrições de valores positivos ou não negativos.
- Unicidade por usuário para identificadores que exigem unicidade.
- Índices compostos para consultas frequentes.
- Integridade de relacionamentos.
- Proteção contra exclusões indevidas.
- Controle de quantidades devolvidas.
- Controle de saldos de conversão.
- Integridade de fechamentos financeiros.

A unicidade de documentos, códigos e telefones deverá considerar as regras de cada entidade e não poderá bloquear registros legítimos de maneira indiscriminada.

## 14. Segurança e RLS

Todas as tabelas privadas deverão possuir políticas de Row Level Security.

Regras:

1. O usuário somente poderá consultar registros próprios.
2. O usuário somente poderá inserir registros associados à própria identidade.
3. Atualizações deverão verificar a propriedade do registro.
4. Exclusões deverão respeitar as regras de preservação.
5. Relacionamentos deverão validar também o `user_id`.
6. Políticas deverão ser testadas com usuários distintos.
7. Operações privilegiadas deverão ocorrer exclusivamente no servidor.

A autorização não dependerá somente da interface.

## 15. Índices

Índices deverão ser planejados para:

- user_id.
- customer_id.
- product_id.
- sale_date.
- reference_month.
- status.
- document_number.
- códigos de produtos.
- datas de atividades.
- relacionamentos usados em relatórios.

Índices compostos deverão refletir consultas reais.

Não criar índices indiscriminadamente.

## 16. Estratégia de migrações

Toda alteração estrutural deverá ser registrada em migração SQL versionada.

As migrações deverão:
- Ser reproduzíveis.
- Preservar dados existentes.
- Incluir políticas RLS.
- Incluir índices e restrições.
- Ser testadas antes da aplicação em produção.
- Possuir documentação quando alterarem regras importantes.

Não realizar alterações manuais não documentadas no banco de produção.

## 17. Estratégia de implementação

A criação do banco será dividida:

1. Usuários, perfis, configurações e segurança.
2. Clientes, contatos e endereços.
3. Produtos, categorias e códigos.
4. Vendas, itens, importações e devoluções.
5. Oportunidades e orçamentos.
6. Atividades, agenda e rotas.
7. Metas, comissões e inteligência.
8. Auditoria, notificações e lixeira.

Cada grupo será validado antes de avançar.

## 18. Pontos técnicos que exigem validação antes do SQL

- Estratégia definitiva de armazenamento monetário.
- Precisão e arredondamento de quantidades.
- Restrições de unicidade por usuário.
- Modelagem de versões de orçamento.
- Estratégia de transações de conversão e devolução.
- Retenção e proteção de auditoria.
- Políticas RLS de cada tabela.
- Estratégia de exclusão e restauração.

Nenhuma migração deverá ser criada antes da revisão desses pontos.

---

**Documentos relacionados:** ARCHITECTURE.md, BUSINESS_RULES.md e SECURITY.md.

## 7.1. Cancelamentos de vendas

### sale_cancellations

Finalidade: registrar cada evento de cancelamento total ou parcial de uma venda.

Campos:
- id.
- user_id.
- sale_id.
- cancellation_date.
- reason.
- status.
- created_by.
- created_at.

### sale_cancellation_items

Finalidade: registrar os itens e quantidades afetados por cada cancelamento.

Campos:
- id.
- user_id.
- sale_cancellation_id.
- sale_item_id.
- quantity.
- amount_cents.
- reason.
- created_at.

Uma venda poderá possuir vários eventos de cancelamento.

O controle deverá impedir que a soma das quantidades canceladas ultrapasse a quantidade original de cada item, considerando também as devoluções quando aplicável.

Os registros de cancelamento não deverão apagar nem sobrescrever os itens originais da venda.


## 7.2. Concorrência nas operações financeiras

Cancelamentos e devoluções deverão ser processados em transações atômicas no PostgreSQL.

O mecanismo deverá:
- Bloquear os itens envolvidos durante a operação.
- Revalidar os saldos dentro da transação.
- Impedir quantidades canceladas ou devolvidas acima do permitido.
- Reverter todas as alterações em caso de falha.
- Evitar operações duplicadas após repetição de requisições.

A implementação deverá avaliar `SELECT ... FOR UPDATE`, índices adequados e idempotência das operações.


## 8.1. Complementos ao modelo de orçamentos

### quote_versions

Cada versão deverá possuir:
- id.
- user_id.
- quote_id.
- version_number.
- status.
- snapshot_data.
- total_amount_cents.
- sent_at.
- accepted_at.
- acceptance_method.
- created_at.

A aceitação deverá ser registrada explicitamente. Não presumir aprovação apenas pelo status geral do orçamento.

### quote_version_items

Finalidade: preservar os itens e condições comerciais de cada versão.

Campos:
- id.
- user_id.
- quote_version_id.
- product_id, opcional.
- description.
- quantity.
- unit_price_cents.
- discount_amount_cents.
- total_amount_cents.
- created_at.

Cada versão terá seus próprios itens e quantidades.

### quote_sale_allocations

Complementar a estrutura inicialmente proposta para registrar:
- id.
- user_id.
- quote_id.
- quote_version_id.
- sale_id.
- allocated_amount_cents.
- created_at.

### quote_sale_item_allocations

Finalidade: relacionar os itens de uma versão do orçamento aos itens efetivamente vendidos.

Campos:
- id.
- user_id.
- quote_version_item_id.
- sale_item_id.
- allocated_quantity.
- allocated_amount_cents.
- created_at.

As alocações deverão controlar os saldos convertidos por item e versão.

Uma mesma venda poderá possuir alocações provenientes de vários orçamentos.

Um mesmo item de orçamento poderá ser convertido em várias vendas, respeitando o saldo disponível.

A implementação deverá impedir conversões duplicadas ou acima do saldo, inclusive em operações simultâneas.

### quote_version_acceptances

Finalidade: preservar o histórico de aceitação das versões.

Campos:
- id.
- user_id.
- quote_version_id.
- accepted_at.
- acceptance_method.
- evidence_reference, opcional.
- recorded_by.
- created_at.

### quote_balance_closures

Finalidade: registrar encerramento de saldo não convertido.

Campos:
- id.
- user_id.
- quote_id.
- quote_version_id.
- reason.
- closed_amount_cents.
- closed_at.
- created_by.

O encerramento do saldo não deverá apagar conversões anteriores.

