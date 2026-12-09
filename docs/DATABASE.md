# NEXORA — Modelo de Dados

**Versão:** 2.0  
**Banco:** PostgreSQL  
**Plataforma:** Supabase  
**Identificadores:** UUID  
**Status:** Modelo conceitual consolidado — pendente de implementação e validação técnica

---

## 1. Objetivo

Definir a estrutura lógica do banco de dados da NEXORA, estabelecendo entidades, relacionamentos, regras de integridade, isolamento entre usuários, segurança e preservação histórica.

Este documento orienta a implementação futura do banco PostgreSQL no Supabase.

Não representa ainda um conjunto de migrations ou scripts SQL.

## 2. Princípios do banco

- PostgreSQL como banco principal.
- UUID como identificador padrão.
- Isolamento dos dados privados por usuário.
- Integridade referencial garantida pelo banco.
- Valores financeiros armazenados em centavos.
- Quantidades armazenadas com precisão decimal.
- Histórico preservado em operações relevantes.
- Exclusões lógicas para cadastros comuns.
- Operações financeiras corrigidas por eventos auditáveis.
- Regras críticas validadas no servidor e no PostgreSQL.
- RLS habilitado nas tabelas privadas.
- Nenhuma credencial ou segredo armazenado em logs.
- Dados originais importados preservados.

## 3. Convenções

### 3.1. Identificadores e relacionamentos

- `id`: UUID, chave primária.
- `user_id`: UUID do proprietário dos dados privados.
- Relacionamentos privados devem considerar o usuário proprietário.
- Chaves estrangeiras compostas devem impedir referências entre usuários diferentes.

### 3.2. Datas

- `created_at`: criação.
- `updated_at`: última atualização.
- `deleted_at`: exclusão lógica, quando aplicável.
- Datas e horários devem considerar o fuso configurado pelo usuário.
- Registros históricos devem preservar o momento real da operação.

### 3.3. Valores financeiros

- Valores monetários em centavos, utilizando tipos inteiros adequados.
- Não utilizar `FLOAT` ou `REAL` para valores financeiros.
- Cálculos devem utilizar precisão decimal.
- Arredondamento convencional de meio para cima, na etapa definida pela regra financeira.
- Total de documentos calculado pela soma dos itens já arredondados.
- A regra de cálculo deve ser centralizada no servidor.

### 3.4. Quantidades

Utilizar `NUMERIC(18,4)` para quantidades.

Não utilizar `FLOAT` ou `REAL`.

### 3.5. Exclusões

Cadastros comuns podem utilizar exclusão lógica e lixeira de 30 dias.

Vendas, devoluções, cancelamentos e fechamentos financeiros não devem ser excluídos pela lixeira comum.

---

## 4. Usuários e segurança

### 4.1. `profiles`

Perfil associado ao Supabase Auth.

Campos:
- `id`: UUID, PK e FK para `auth.users.id`.
- `display_name`.
- `avatar_url`.
- `phone`.
- `created_at`.
- `updated_at`.

### 4.2. `user_preferences`

Preferências visuais e regionais.

Campos:
- `user_id`: UUID, PK e FK para `auth.users.id`.
- `theme`.
- `timezone`.
- `locale`.
- `date_format`.
- `time_format`.
- `text_size`.
- `contrast_preference`.
- `created_at`.
- `updated_at`.

Um registro por usuário.

### 4.3. `user_settings`

Configurações comerciais pessoais.

Campos:
- `user_id`: UUID, PK e FK para `auth.users.id`.
- `default_goal_amount`.
- `default_commission_rate`.
- `work_schedule`.
- `notification_settings`.
- `created_at`.
- `updated_at`.

Os valores padrão não substituem as metas e regras de comissão mensais.

### 4.4. `security_events`

Eventos relevantes de segurança.

Campos:
- `id`.
- `user_id`.
- `event_type`.
- `description`.
- `metadata`.
- `created_at`.

A metadata deve ser limitada e não poderá armazenar senhas, tokens ou credenciais.

### 4.5. Sessões

O gerenciamento de sessões ficará sob responsabilidade do Supabase Auth.

A tabela personalizada `user_sessions` não fará parte do modelo inicial.

Caso futuramente seja necessário armazenar metadados de dispositivos, isso deverá ocorrer sem copiar tokens ou credenciais de sessão.

---

## 5. Clientes

### 5.1. `commercial_segments`

Segmentos comerciais globais e personalizados.

Campos:
- `id`.
- `user_id`: nulo para segmentos globais; preenchido para personalizados.
- `name`.
- `normalized_name`.
- `is_system`.
- `status`.
- `created_at`.
- `updated_at`.

Segmentos globais iniciais:
- Oficina.
- Funilaria e pintura.
- Indústria.
- Loja de tintas.
- Revendedor.
- Pintor ou autônomo.
- Consumidor final.
- Outros.

Regras:
- Segmentos globais podem ser utilizados por qualquer usuário.
- Segmentos personalizados pertencem exclusivamente ao usuário criador.
- Segmentos globais protegidos não podem ser modificados por usuários comuns.
- O banco deve impedir referências a segmentos personalizados de outros usuários.
- A unicidade dos nomes deve respeitar o escopo global ou individual.

### 5.2. `customers`

Cadastro principal de clientes.

Campos:
- `id`.
- `user_id`.
- `person_type`.
- `document_number`.
- `name`.
- `trade_name`.
- `commercial_segment_id`.
- `status`.
- `estimated_potential`.
- `preferred_brands`.
- `payment_preferences`.
- `credit_limit`.
- `notes`.
- `purchase_frequency_days`.
- `frequency_adjusted_manually`.
- `merged_into_customer_id`.
- `created_at`.
- `updated_at`.
- `deleted_at`.

Regras:
- Cliente pode ser pessoa física ou jurídica.
- Documentos devem ser armazenados de forma padronizada.
- `credit_limit` é informação comercial, não mecanismo automático de bloqueio de crédito.
- Clientes podem existir sem documento.
- O cliente de origem de uma mesclagem permanece identificado como mesclado.
- Cadastros mesclados não podem ser tratados como exclusões comuns.

### 5.3. `customer_contacts`

Contatos associados aos clientes.

Campos:
- `id`.
- `user_id`.
- `customer_id`.
- `name`.
- `role`.
- `phone`.
- `email`.
- `is_primary`.
- `notes`.
- `created_at`.
- `updated_at`.

Um cliente pode possuir vários contatos.

### 5.4. `customer_addresses`

Endereços dos clientes.

Campos:
- `id`.
- `user_id`.
- `customer_id`.
- `label`.
- `postal_code`.
- `street`.
- `number`.
- `complement`.
- `neighborhood`.
- `city`.
- `state`.
- `country`.
- `latitude`.
- `longitude`.
- `is_primary`.
- `created_at`.
- `updated_at`.

Um cliente pode possuir vários endereços.

### 5.5. `customer_status_history`

Histórico de alterações de status.

Campos:
- `id`.
- `user_id`.
- `customer_id`.
- `previous_status`.
- `new_status`.
- `reason`.
- `changed_by`.
- `changed_at`.

### 5.6. `customer_merge_history`

Histórico de mesclagem de clientes.

Campos:
- `id`.
- `user_id`.
- `source_customer_id`.
- `target_customer_id`.
- `reason`.
- `merged_by`.
- `merged_at`.

Regras:
- Mesclagem manual e auditável.
- Cadastro de origem marcado como mesclado.
- Relacionamentos transferidos para o cadastro de destino.
- Histórico original preservado.
- Operação realizada atomicamente.
- Reversão não será feita pela lixeira comum.
- Uma reversão futura exigirá operação específica, auditada e com validação dos vínculos.

---

## 6. Produtos e marcas

### 6.1. `brands`

Cadastro de marcas globais e personalizadas.

Campos:
- `id`.
- `user_id`: nulo para marcas globais; preenchido para marcas personalizadas.
- `name`.
- `normalized_name`.
- `created_at`.
- `updated_at`.

Regras:
- Marcas globais podem ser utilizadas por qualquer usuário.
- Marcas personalizadas são exclusivas do proprietário.
- O banco deve impedir referências cruzadas.
- Duplicidades devem ser controladas conforme o escopo.

### 6.2. `product_categories`

Categorias de produtos.

Campos:
- `id`.
- `user_id`.
- `name`.
- `description`.
- `status`.
- `created_at`.
- `updated_at`.

### 6.3. `product_subcategories`

Subcategorias vinculadas às categorias.

Campos:
- `id`.
- `user_id`.
- `category_id`.
- `name`.
- `description`.
- `status`.
- `created_at`.
- `updated_at`.

### 6.4. `products`

Cadastro principal de produtos.

Campos:
- `id`.
- `user_id`.
- `category_id`.
- `subcategory_id`.
- `brand_id`.
- `primary_code`.
- `description`.
- `unit`.
- `additional_data`.
- `status`.
- `created_at`.
- `updated_at`.
- `deleted_at`.

Regras:
- Produto pode existir sem marca.
- Produto pode possuir vários códigos.
- Produtos descontinuados preservam vínculos históricos.
- Alterações de identificação não devem modificar documentos de vendas anteriores.

### 6.5. `product_codes`

Códigos adicionais de produtos.

Campos:
- `id`.
- `user_id`.
- `product_id`.
- `code`.
- `normalized_code`.
- `is_primary`.
- `created_at`.

Regras:
- Um produto pode possuir vários códigos.
- Códigos duplicados devem gerar conflito para análise.
- Correspondências automáticas devem ser confirmadas quando houver ambiguidade.
- A identificação de um produto não deve alterar registros históricos.

---

## 7. Vendas, itens, devoluções e cancelamentos

### 7.1. `sales`

Registro principal de vendas.

Campos:
- `id`.
- `user_id`.
- `customer_id`: opcional.
- `sale_date`.
- `original_document_number`.
- `source_company`.
- `source_system`.
- `source_seller`.
- `original_document_amount_cents`.
- `original_amount_basis`.
- `gross_amount_cents`.
- `discount_amount_cents`.
- `net_amount_cents`.
- `amount_verification_status`.
- `status`.
- `import_batch_id`.
- `source_record_id`.
- `created_at`.
- `updated_at`.

Valores de `original_amount_basis`:
- `unknown`.
- `gross`.
- `net`.

Valores de `amount_verification_status`:
- `pending`.
- `confirmed`.
- `corrected`.

Regras financeiras:
- `original_document_amount_cents` preserva exatamente o valor recebido.
- O valor original não pode ser sobrescrito por correções.
- Não presumir que o valor original representa o bruto ou o líquido.
- Valores brutos, descontos e líquidos somente serão considerados definitivos quando confirmados.
- Quando a composição for incerta, o registro permanece sinalizado para conferência.
- Venda pode existir sem cliente.
- Registros sem identificação completa não devem ser associados artificialmente a um cliente compartilhado.

### 7.2. `sale_items`

Itens de cada venda.

Campos:
- `id`.
- `user_id`.
- `sale_id`.
- `product_id`: opcional.
- `original_product_code`.
- `description`.
- `quantity`.
- `original_unit_amount_cents`.
- `original_line_amount_cents`.
- `unit_price_cents`.
- `discount_amount_cents`.
- `total_amount_cents`.
- `amount_verification_status`.
- `created_at`.
- `updated_at`.

Regras:
- Valores originais disponíveis devem ser preservados.
- Valores confirmados e corrigidos ficam separados dos originais.
- Não estimar valores quando a informação for insuficiente.
- A soma dos itens não precisa coincidir automaticamente com o valor original do documento.
- Divergências devem ser sinalizadas para conferência.

### 7.3. `sale_corrections`

Histórico especializado de correções financeiras de vendas.

Campos:
- `id`.
- `user_id`.
- `sale_id`.
- `field_name`.
- `original_value`.
- `corrected_value`.
- `reason`.
- `corrected_by`.
- `corrected_at`.

Regras:
- Toda correção deve possuir justificativa.
- Valores anteriores e novos devem ser preservados.
- Correções não apagam o valor original importado.
- Registros não podem ser alterados pelo fluxo normal da aplicação.
- A operação correspondente também deve gerar um registro em `audit_logs`.
- Ambas as gravações devem ocorrer na mesma transação.

### 7.4. `returns`

Registro principal de devoluções.

Campos:
- `id`.
- `user_id`.
- `customer_id`: opcional.
- `return_date`.
- `status`.
- `notes`.
- `created_at`.
- `updated_at`.

Cada devolução possui identificador próprio.

### 7.5. `return_items`

Itens ou componentes financeiros de uma devolução.

Campos:
- `id`.
- `user_id`.
- `return_id`.
- `sale_id`: opcional.
- `sale_item_id`: opcional.
- `product_id`: opcional.
- `quantity`: opcional quando desconhecida.
- `amount_cents`.
- `reason`.
- `other_reason_description`.
- `identification_status`.
- `created_at`.

Motivos:
- Produto incorreto.
- Cor diferente.
- Qualidade.
- Erro no pedido.
- Desistência.
- Quantidade maior que necessária.
- Problema de aplicação.
- Outros, com descrição obrigatória.

Regras:
- Devolução parcial ou total.
- Associação com venda e item pode ser realizada posteriormente.
- Devoluções sem vínculo são permitidas.
- Valor financeiro confirmado é obrigatório.
- Quantidade pode permanecer desconhecida.
- A identificação posterior não cria novo evento financeiro.
- O vínculo posterior não pode gerar dedução duplicada.
- O histórico de identificação deve ser preservado.
- Quando vinculada a uma venda, a quantidade devolvida não pode exceder o saldo disponível.

### 7.6. `sale_cancellations`

Eventos de cancelamento de vendas.

Campos:
- `id`.
- `user_id`.
- `sale_id`.
- `cancellation_date`.
- `status`.
- `reason`.
- `notes`.
- `created_by`.
- `created_at`.

### 7.7. `sale_cancellation_items`

Itens cancelados.

Campos:
- `id`.
- `user_id`.
- `sale_cancellation_id`.
- `sale_item_id`.
- `quantity`.
- `amount_cents`.
- `created_at`.

Regras:
- Cancelamento pode ser parcial ou total.
- Cancelamento é evento distinto de devolução.
- Quantidade cancelada não pode ultrapassar o saldo disponível após considerar devoluções anteriores.
- O controle deve ocorrer por item.
- Operações simultâneas devem ser protegidas por transação e bloqueio adequado no PostgreSQL.
- Cancelamentos não são excluídos fisicamente.

### 7.8. Controle de saldo de itens vendidos

A quantidade disponível para novas operações será derivada de:

`Quantidade original − quantidade cancelada − quantidade devolvida`

Regras:
- Devoluções e cancelamentos vinculados compartilham a mesma validação de saldo.
- Devoluções sem vínculo não consomem saldo de uma venda específica.
- Operações concorrentes não podem ultrapassar o saldo.
- A validação deve ocorrer dentro de uma transação PostgreSQL.
- Em caso de falha, a operação inteira deve sofrer rollback.

---

## 8. Gestão comercial, oportunidades e orçamentos

### 8.1. `opportunities`

Oportunidades comerciais.

Campos:
- `id`.
- `user_id`.
- `customer_id`.
- `product_id`: opcional.
- `category_id`: opcional.
- `title`.
- `need_description`.
- `potential_amount_cents`.
- `probability`.
- `stage`.
- `priority`.
- `next_action`.
- `next_action_date`.
- `loss_reason`.
- `loss_description`.
- `competitor_name`.
- `recovery_potential`.
- `recovery_notes`.
- `created_at`.
- `updated_at`.
- `deleted_at`.

Regras:
- Oportunidade ganha não cria venda automaticamente.
- Oportunidade perdida exige motivo padronizado.
- Motivo “outro” exige descrição.
- Concorrente é registrado inicialmente como texto livre.
- Potencial de recuperação e observações são opcionais.

### 8.2. `opportunity_history`

Histórico das alterações de oportunidades.

Campos:
- `id`.
- `user_id`.
- `opportunity_id`.
- `previous_stage`.
- `new_stage`.
- `change_reason`.
- `changed_by`.
- `changed_at`.

### 8.3. `quotes`

Orçamentos em elaboração.

Campos:
- `id`.
- `user_id`.
- `customer_id`.
- `status`.
- `notes`.
- `created_at`.
- `updated_at`.
- `deleted_at`.

### 8.4. `quote_items`

Itens editáveis do orçamento em elaboração.

Campos:
- `id`.
- `user_id`.
- `quote_id`.
- `product_id`: opcional.
- `description`.
- `quantity`.
- `unit_price_cents`.
- `discount_amount_cents`.
- `total_amount_cents`.
- `created_at`.
- `updated_at`.

### 8.5. `quote_versions`

Versões emitidas do orçamento.

Campos:
- `id`.
- `user_id`.
- `quote_id`.
- `version_number`.
- `snapshot_data`.
- `total_amount_cents`.
- `status`.
- `created_at`.

Regras:
- Cada emissão cria uma versão.
- Versões emitidas são imutáveis.
- Alterações posteriores geram nova versão.
- A versão anterior permanece disponível para consulta.
- A proteção contra alterações indevidas deve existir também no banco.
- Apenas versões aceitas podem ser convertidas em vendas.

### 8.6. `quote_version_items`

Fotografia dos itens de cada versão emitida.

Campos:
- `id`.
- `user_id`.
- `quote_version_id`.
- `product_id`: opcional.
- `description`.
- `quantity`.
- `unit_price_cents`.
- `discount_amount_cents`.
- `total_amount_cents`.
- `created_at`.

Esses registros representam a fonte de verdade para o controle de saldo por item e versão.

### 8.7. `quote_version_acceptances`

Histórico oficial de aceitação.

Campos:
- `id`.
- `user_id`.
- `quote_version_id`.
- `acceptance_method`.
- `accepted_by`.
- `accepted_at`.
- `metadata`.

Regras:
- A aceitação pertence a uma versão específica.
- O registro é histórico e não substitui o status atual da versão.
- A versão aceita deve ser identificável sem duplicar os dados de aceitação em `quote_versions`.

### 8.8. `quote_sale_allocations`

Relacionamento entre orçamento e venda no nível do cabeçalho, quando necessário.

Campos:
- `id`.
- `user_id`.
- `quote_id`.
- `quote_version_id`.
- `sale_id`.
- `created_at`.

Não deve armazenar um segundo saldo independente nem duplicar valores derivados das alocações por item.

### 8.9. `quote_sale_item_allocations`

Conversões por item da versão em vendas.

Campos:
- `id`.
- `user_id`.
- `quote_version_id`.
- `quote_version_item_id`.
- `sale_id`.
- `sale_item_id`.
- `quantity_allocated`.
- `amount_allocated_cents`.
- `created_at`.

Regras:
- Uma versão aceita pode ser convertida parcialmente.
- Cada conversão registra quantidade e valor por item.
- A soma das conversões não pode ultrapassar a quantidade aceita.
- Conversões simultâneas devem ser protegidas por transação e bloqueio no PostgreSQL.
- A alocação deve pertencer ao usuário e à versão corretos.

### 8.10. `quote_balance_closures`

Registro de encerramento de saldo de orçamento.

Campos:
- `id`.
- `user_id`.
- `quote_version_id`.
- `reason`.
- `closed_by`.
- `closed_at`.

### 8.11. `quote_balance_closure_items`

Encerramento detalhado por item.

Campos:
- `id`.
- `user_id`.
- `quote_balance_closure_id`.
- `quote_version_item_id`.
- `quantity_closed`.
- `amount_closed_cents`.
- `created_at`.

Regras:
- Encerramentos são registrados por item e versão.
- Quantidade e valor encerrados devem ser preservados.
- O saldo disponível será derivado das quantidades originais, conversões e encerramentos.
- Não haverá edição manual de saldo.
- Conversões e encerramentos não podem consumir a mesma quantidade.
- O banco deve proteger operações concorrentes.

---

## 9. Relacionamento e agenda

### 9.1. `activities`

Atividades e tarefas.

Campos:
- `id`.
- `user_id`.
- `customer_id`: opcional.
- `contact_id`: opcional.
- `activity_type`.
- `title`.
- `description`.
- `scheduled_at`.
- `completed_at`.
- `status`.
- `priority`.
- `recurrence_rule`.
- `recurrence_end_date`.
- `created_at`.
- `updated_at`.

Regras:
- Atividades podem existir sem cliente.
- Atividades internas são permitidas.
- Quando houver contato, ele deve pertencer ao cliente informado.
- Cada atividade pertence a um usuário.
- Atividades vencidas permanecem pendentes.
- Não haverá reagendamento ou cancelamento automático de atividades vencidas.
- Recorrências podem ser diárias, semanais, mensais ou personalizadas.
- Edições de recorrência devem permitir ocorrência atual, futuras ou série completa.
- Ocorrências concluídas não devem ser alteradas retroativamente por mudanças na série.

### 9.2. `activity_reminders`

Lembretes das atividades.

Campos:
- `id`.
- `user_id`.
- `activity_id`.
- `reminder_at`.
- `status`.
- `created_at`.

### 9.3. `activity_reschedules`

Histórico de reagendamentos.

Campos:
- `id`.
- `user_id`.
- `activity_id`.
- `previous_date`.
- `new_date`.
- `reason`.
- `rescheduled_by`.
- `rescheduled_at`.

### 9.4. `routes`

Rotas comerciais.

Campos:
- `id`.
- `user_id`.
- `title`.
- `route_date`.
- `origin_address`.
- `return_to_origin`.
- `status`.
- `optimization_preferences`.
- `created_at`.
- `updated_at`.

### 9.5. `route_stops`

Paradas de uma rota.

Campos:
- `id`.
- `user_id`.
- `route_id`.
- `customer_id`.
- `customer_address_id`.
- `sequence_number`.
- `scheduled_at`.
- `visited_address`.
- `visit_status`.
- `visit_notes`.
- `created_at`.
- `updated_at`.

Regras:
- Seleção manual ou por filtros.
- Possibilidade de otimização por distância, tempo e trânsito, quando disponível.
- Horários fixos devem ser respeitados.
- Reordenação manual permitida.
- Endereço principal utilizado por padrão, com possibilidade de selecionar outro.
- Endereço efetivamente visitado deve ser registrado.
- Não haverá rastreamento contínuo de localização.

---

## 10. Inteligência comercial e financeiro

### 10.1. `monthly_goals`

Metas mensais.

Campos:
- `id`.
- `user_id`.
- `reference_month`.
- `goal_amount_cents`.
- `status`.
- `created_at`.
- `updated_at`.

### 10.2. `commission_rules`

Regras de comissão.

Campos:
- `id`.
- `user_id`.
- `name`.
- `commission_rate`.
- `minimum_sales_amount_cents`.
- `bonus_rules`.
- `valid_from`.
- `valid_until`.
- `created_at`.
- `updated_at`.

### 10.3. `monthly_closings`

Fechamentos mensais.

Campos:
- `id`.
- `user_id`.
- `reference_month`.
- `snapshot_data`.
- `original_document_amount_cents`.
- `confirmed_gross_amount_cents`.
- `confirmed_discount_amount_cents`.
- `confirmed_net_amount_cents`.
- `cancellations_amount_cents`.
- `returns_amount_cents`.
- `net_amount_cents`.
- `status`.
- `closed_by`.
- `closed_at`.
- `created_at`.

Regras:
- O fechamento preserva uma fotografia dos valores, documentos e critérios utilizados.
- Valor original, bruto confirmado, descontos confirmados e líquido confirmado devem permanecer separados.
- Cancelamentos e devoluções devem aparecer separadamente.
- Valores não confirmados não podem ser tratados como definitivos.
- Fechamentos confirmados não são recalculados silenciosamente.
- O snapshot original é preservado.

### 10.4. `closing_adjustments`

Ajustes posteriores ao fechamento.

Campos:
- `id`.
- `user_id`.
- `monthly_closing_id`.
- `adjustment_type`.
- `amount_cents`.
- `reason`.
- `created_by`.
- `created_at`.

Regras:
- Ajustes posteriores não reescrevem o snapshot original.
- Toda alteração exige justificativa.
- Histórico preservado.

### 10.5. `radar_suggestions`

Sugestões do Radar Comercial.

Campos:
- `id`.
- `user_id`.
- `customer_id`.
- `opportunity_id`.
- `suggestion_type`.
- `reason`.
- `priority`.
- `status`.
- `created_at`.
- `updated_at`.

### 10.6. `radar_feedback`

Feedback das sugestões.

Campos:
- `id`.
- `user_id`.
- `radar_suggestion_id`.
- `feedback_type`.
- `notes`.
- `created_at`.

### 10.7. `priority_evaluations`

Avaliações de prioridade.

Campos:
- `id`.
- `user_id`.
- `customer_id`: opcional.
- `opportunity_id`: opcional.
- `score`.
- `evaluation_data`.
- `evaluated_at`.

Restrição obrigatória:
- Exatamente um entre `customer_id` e `opportunity_id` deve estar preenchido.
- Nunca ambos.
- Nunca nenhum.
- A regra deve ser garantida por `CHECK` no PostgreSQL.

### 10.8. `sales_forecasts`

Projeções comerciais.

Campos:
- `id`.
- `user_id`.
- `reference_month`.
- `projected_amount_cents`.
- `calculation_data`.
- `created_at`.

---

## 11. Governança, importações e notificações

### 11.1. `import_batches`

Lotes de importação.

Campos:
- `id`.
- `user_id`.
- `source_system`.
- `source_company`.
- `file_name`.
- `file_hash`.
- `status`.
- `total_records`.
- `processed_records`.
- `error_records`.
- `created_at`.
- `completed_at`.

Regras:
- Hash identifica arquivos repetidos.
- Reimportação do mesmo arquivo gera alerta.
- Hash repetido não bloqueia automaticamente uma nova tentativa.
- A identificação de registros impede duplicidade de vendas.

### 11.2. `import_records`

Registros individuais importados.

Campos:
- `id`.
- `user_id`.
- `import_batch_id`.
- `source_record_id`.
- `record_type`.
- `status`.
- `original_data`.
- `processed_at`.
- `created_at`.

### 11.3. `import_conflicts`

Conflitos identificados durante importações.

Campos:
- `id`.
- `user_id`.
- `import_batch_id`.
- `import_record_id`.
- `conflict_type`.
- `description`.
- `resolution_status`.
- `resolution_data`.
- `resolved_by`.
- `resolved_at`.
- `created_at`.

Regra de idempotência das vendas:

A chave de identificação de uma venda deverá considerar:

- Usuário.
- Sistema de origem.
- Empresa de origem.
- Identificador original do registro.

Duplicidades devem ser sinalizadas e não criar vendas automaticamente.

### 11.4. `audit_logs`

Trilha geral de auditoria.

Campos:
- `id`.
- `user_id`.
- `actor_id`.
- `operation`.
- `entity_type`.
- `entity_id`.
- `previous_values`.
- `new_values`.
- `reason`.
- `metadata`.
- `created_at`.

Regras:
- Registros criados pelo servidor.
- Usuário comum não pode editar ou excluir.
- Registrar autor, operação, entidade e valores anteriores e posteriores.
- Operações críticas exigem justificativa.
- Não armazenar segredos, credenciais ou tokens.
- Correções devem gerar novos eventos, sem apagar o histórico.
- Correções financeiras especializadas também são registradas em `sale_corrections`.

### 11.5. `notifications`

Notificações da aplicação.

Campos:
- `id`.
- `user_id`.
- `notification_type`.
- `title`.
- `message`.
- `reference_type`.
- `reference_id`.
- `read_at`.
- `created_at`.

### 11.6. `notification_preferences`

Preferências de notificações.

Campos:
- `id`.
- `user_id`.
- `notification_type`.
- `enabled`.
- `delivery_preferences`.
- `created_at`.
- `updated_at`.

### 11.7. `trash_records`

Registro de itens enviados à lixeira.

Campos:
- `id`.
- `user_id`.
- `entity_type`.
- `entity_id`.
- `snapshot_data`.
- `deleted_at`.
- `expires_at`.
- `restored_at`.
- `restored_by`.

Regras:
- Lixeira comum com prazo de 30 dias.
- Aplicável a cadastros comuns.
- Vendas, devoluções, cancelamentos e fechamentos financeiros não entram na lixeira.
- Registros financeiros são preservados e corrigidos ou cancelados por eventos auditáveis.
- Exclusão definitiva depende de obrigações legais e políticas de retenção.
- Restauração deve validar relacionamentos e permissões.
- Cadastros mesclados não podem ser restaurados como cadastros comuns.

---

## 12. Relacionamentos principais

- `profiles` → `auth.users`.
- `user_preferences` → `auth.users`.
- `user_settings` → `auth.users`.
- `customers` → `commercial_segments`.
- `customer_contacts` → `customers`.
- `customer_addresses` → `customers`.
- `customer_status_history` → `customers`.
- `customer_merge_history` → clientes de origem e destino.
- `products` → categorias, subcategorias e marcas.
- `product_codes` → `products`.
- `sales` → `customers`, opcionalmente.
- `sale_items` → `sales` e produtos, opcionalmente.
- `sale_corrections` → `sales`.
- `returns` → clientes, opcionalmente.
- `return_items` → devoluções, vendas e itens de venda, conforme identificação.
- `sale_cancellations` → `sales`.
- `sale_cancellation_items` → cancelamentos e itens vendidos.
- `opportunities` → clientes e produtos, quando aplicável.
- `opportunity_history` → oportunidades.
- `quotes` → clientes.
- `quote_items` → orçamentos.
- `quote_versions` → orçamentos.
- `quote_version_items` → versões.
- `quote_version_acceptances` → versões.
- `quote_sale_allocations` → orçamento, versão e venda.
- `quote_sale_item_allocations` → itens da versão e itens da venda.
- `quote_balance_closures` → versões.
- `quote_balance_closure_items` → encerramentos e itens da versão.
- `activities` → clientes e contatos, opcionalmente.
- `activity_reminders` → atividades.
- `activity_reschedules` → atividades.
- `routes` → usuários.
- `route_stops` → rotas, clientes e endereços.
- Metas, comissões e fechamentos → usuários.
- Ajustes → fechamentos.
- Sugestões e feedback → Radar Comercial.
- Importações → lotes, registros e conflitos.
- Auditoria e notificações → usuários e entidades correspondentes.

---

## 13. Integridade e restrições

### 13.1. Isolamento entre usuários

Todas as tabelas privadas devem possuir `user_id`.

Relacionamentos privados devem utilizar chaves estrangeiras compostas que considerem o proprietário dos registros.

O banco deve impedir:
- Cliente vinculado a segmento personalizado de outro usuário.
- Produto vinculado a marca personalizada de outro usuário.
- Atividade vinculada a contato de outro cliente.
- Venda vinculada a cliente de outro usuário.
- Conversão vinculada a orçamento de outro usuário.
- Qualquer referência cruzada entre usuários.

Tabelas globais devem possuir tratamento específico para registros sem `user_id`.

### 13.2. Segmentos e marcas globais

Registros globais devem ser distinguíveis dos registros personalizados.

A validação de propriedade e disponibilidade deve ocorrer no PostgreSQL.

A implementação deverá definir a estratégia técnica adequada para chaves estrangeiras e unicidade envolvendo registros globais e personalizados.

### 13.3. Quantidades financeiras e comerciais

- Quantidades com `NUMERIC(18,4)`.
- Valores financeiros em centavos.
- Nenhuma operação poderá consumir quantidade acima do saldo disponível.
- Conversões de orçamento e operações de cancelamento/devolução devem validar concorrência.
- Validações críticas devem ocorrer em transações.

### 13.4. Orçamentos

- Versões emitidas imutáveis.
- Somente versões aceitas podem ser convertidas.
- Saldo controlado por item e versão.
- Conversões e encerramentos consomem o mesmo saldo disponível.
- Cabeçalhos não mantêm saldo independente.
- O saldo é derivado dos registros de origem.

### 13.5. Vendas e devoluções

- Valor original do documento imutável.
- Valores confirmados separados dos originais.
- Divergências não corrigidas automaticamente.
- Devoluções sem vínculo permitidas.
- Vínculo posterior não duplica o efeito financeiro.
- Cancelamentos e devoluções são eventos distintos.
- A quantidade disponível considera cancelamentos e devoluções vinculados.

### 13.6. Auditoria

- Correções financeiras justificadas.
- Logs gerais criados pelo servidor.
- Histórico não editável pelo usuário comum.
- Operações críticas registradas atomicamente quando houver múltiplas gravações relacionadas.

### 13.7. Unicidade

Devem ser definidas restrições para:
- Identificação de vendas importadas.
- Numeração de versões de orçamento.
- Sequência de paradas de rotas.
- Preferências únicas por usuário e tipo.
- Avaliações de prioridade conforme alvo.
- Códigos de produtos dentro do escopo permitido.
- Nomes de marcas e segmentos conforme escopo.

---

## 14. Segurança e RLS

### 14.1. Row Level Security

RLS será habilitado em todas as tabelas privadas.

As políticas devem assegurar que:
- Usuários visualizem somente seus próprios registros.
- Usuários alterem somente dados permitidos de sua propriedade.
- Usuários não acessem registros privados de outros usuários.
- Registros globais possam ser consultados conforme as regras específicas.
- Registros globais protegidos não possam ser modificados por usuários comuns.

### 14.2. Operações privilegiadas

Operações críticas devem ser executadas por funções ou serviços controlados no servidor.

A chave `service_role` nunca poderá ser exposta no navegador.

### 14.3. Validação

A interface não será considerada camada de segurança.

Regras de propriedade, integridade financeira, concorrência e autorização devem ser verificadas no servidor e no banco.

### 14.4. Auditoria

A criação de registros de auditoria deve ocorrer por mecanismos controlados no servidor ou no banco, sem permissão de edição pelo usuário comum.

---

## 15. Índices

Os índices deverão ser definidos conforme consultas reais e relacionamentos.

Áreas prioritárias:

- `user_id` nas tabelas privadas.
- Clientes por nome, documento e segmento.
- Contatos por cliente.
- Endereços por cliente.
- Produtos por código, marca e categoria.
- Códigos adicionais por código normalizado.
- Vendas por usuário e data.
- Vendas por cliente.
- Vendas por origem e identificador externo.
- Itens por venda.
- Devoluções por venda e data.
- Cancelamentos por venda.
- Oportunidades por cliente, etapa e prioridade.
- Orçamentos por cliente e status.
- Versões por orçamento e número de versão.
- Conversões por versão e item.
- Atividades por usuário, data e status.
- Rotas por usuário e data.
- Fechamentos por usuário e mês.
- Importações por usuário, origem e hash.
- Auditoria por usuário, entidade e data.
- Notificações por usuário e data de leitura.

Índices únicos e parciais deverão respeitar as regras de escopo e registros globais.

---

## 16. Estratégia de migrações

- Utilizar migrations versionadas.
- Não realizar alterações manuais não documentadas no banco de produção.
- Toda alteração de estrutura deve ser rastreável.
- Migrations devem ser revisadas antes de aplicação.
- Mudanças destrutivas exigem análise de impacto e estratégia de preservação.
- Restrições e políticas RLS devem ser testadas.
- Alterações financeiras precisam considerar registros históricos existentes.

---

## 17. Estratégia de implementação

A implementação seguirá as fases definidas no `ROADMAP.md`.

Ordem geral:

1. Fundação técnica, autenticação e segurança.
2. Clientes e produtos.
3. Vendas, importações e devoluções.
4. Operação comercial.
5. Inteligência comercial, metas e comissões.
6. Dashboard e relatórios.
7. PWA, testes, otimização e produção.

Regras:
- Não criar todas as tabelas de uma vez.
- Implementar cada módulo conforme suas dependências.
- Criar e testar migrations por etapa.
- Implementar RLS junto com as tabelas privadas.
- Centralizar cálculos financeiros no servidor.
- Testar concorrência nas operações críticas.
- Preservar o dashboard existente e conectar os módulos gradualmente.

---

## 18. Pontos técnicos que exigem validação antes do SQL

Os seguintes detalhes deverão ser definidos durante a implementação:

1. Estratégia de chaves estrangeiras compostas para tabelas globais e privadas.
2. Estratégia de unicidade para segmentos e marcas globais e personalizados.
3. Tipos e limites definitivos dos campos financeiros.
4. Estratégia de bloqueio e transações para devoluções, cancelamentos e conversões.
5. Implementação de imutabilidade das versões de orçamento.
6. Implementação de funções e políticas RLS.
7. Estratégia de retenção e exclusão definitiva conforme obrigações legais.
8. Estrutura final de snapshots e metadados JSONB.
9. Estratégia de identificação de registros importados e idempotência.
10. Estratégia de auditoria e proteção contra alterações indevidas.
11. Índices definitivos após avaliação das consultas.
12. Testes de integridade, isolamento e concorrência.

Esses pontos não representam decisões de negócio pendentes. São definições técnicas a serem detalhadas antes da implementação SQL.

---

**Fim do documento.**