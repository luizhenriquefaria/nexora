# NEXORA — Regras de Negócio

**Versão:** 1.1
**Status:** Regras aprovadas para implementação

---

## 1. Princípios financeiros

1. Preservar os valores originais recebidos nas importações.
2. Não corrigir divergências automaticamente.
3. Centralizar cálculos financeiros para manter consistência entre módulos.
4. Registrar alterações relevantes com histórico e justificativa.
5. Não permitir que cancelamentos e devoluções reduzam o faturamento duas vezes.
6. Diferenciar valores originais, valores calculados e valores efetivamente considerados nos indicadores.
7. Quando houver dúvida sobre a composição de um valor, preservar o original e solicitar conferência manual.

## 2. Vendas

### 2.1. Estrutura

- Uma venda possui um registro principal.
- Uma venda pode possuir vários itens.
- Uma venda pode existir sem itens detalhados.
- Uma venda pode existir sem cliente identificado.
- O número de vendas será contado pelos registros de vendas, não pela quantidade de itens.

### 2.2. Valor original e itens

- Preservar exatamente o valor total informado no documento original.
- Calcular separadamente a soma dos itens.
- Sinalizar divergências entre os valores.
- Nunca corrigir automaticamente o valor original.
- Em vendas manuais, calcular o total pelos itens.
- Permitir ajuste manual justificado quando necessário.
- Diferenciar o valor original informado do valor calculado pelo sistema.
- Não presumir que o valor original corresponde ao total bruto dos produtos.

### 2.3. Descontos

- Descontos individuais serão registrados nos respectivos itens.
- Descontos gerais serão registrados no cabeçalho da venda.
- Quando não houver informação sobre a distribuição do desconto geral, não realizar rateio artificial entre produtos.
- Preservar o valor original do documento mesmo quando ele já incluir descontos.
- Não subtrair novamente descontos que já estejam incorporados ao valor original.
- Quando não for possível determinar se um desconto já está incluído no total, manter o valor original como referência e não aplicar desconto adicional automaticamente.
- Divergências ou dúvidas sobre a composição dos valores deverão ser sinalizadas para conferência manual.
- Nenhuma correção ou redistribuição financeira deverá ocorrer silenciosamente.

### 2.4. Correções

Toda correção deverá preservar:

- Valor original.
- Valor corrigido.
- Campo alterado.
- Motivo obrigatório.
- Responsável.
- Data e horário.

Os relatórios utilizarão os valores vigentes. A auditoria preservará os valores anteriores.

## 3. Cancelamentos

### 3.1. Cancelamento total

- Uma venda totalmente cancelada não poderá compor o faturamento líquido.
- O cancelamento deverá preservar o registro original.
- O motivo e o histórico da operação deverão ser registrados.

### 3.2. Cancelamento parcial

- Será permitido cancelar apenas parte dos itens de uma venda.
- Uma mesma venda poderá receber vários cancelamentos parciais.
- O controle será realizado individualmente por item.
- O sistema deverá registrar quantidade original, quantidade cancelada e saldo válido.
- Não será permitido cancelar quantidade superior ao saldo disponível.
- Cada cancelamento deverá possuir histórico próprio.

### 3.3. Integridade

O cancelamento deverá atualizar os valores vigentes sem apagar o documento original ou os registros anteriores.

## 4. Devoluções

- Cada devolução terá registro próprio.
- Uma devolução poderá estar vinculada a uma venda original ou permanecer sem vínculo.
- Será permitido registrar devoluções parciais e totais.
- Uma venda poderá possuir várias devoluções.
- A identificação da venda original poderá ser feita posteriormente.
- Sugestões de vínculo serão apresentadas para confirmação humana.
- Devoluções sem vínculo poderão entrar nos indicadores financeiros quando o valor estiver confirmado.
- Devoluções sem vínculo deverão aparecer identificadas separadamente nos indicadores.
- Quando a venda original for identificada posteriormente, o vínculo deverá ser registrado sem gerar uma segunda dedução financeira.
- A identificação posterior não deverá apagar o histórico da devolução.

### 4.1. Limites

- O sistema bloqueará devoluções acima da quantidade vendida ainda disponível.
- Exceções exigirão correção autorizada, justificativa e auditoria.
- O controle deverá considerar devoluções anteriores e cancelamentos dos mesmos itens.

### 4.2. Motivos

- Produto incorreto.
- Cor diferente da esperada.
- Problema de qualidade.
- Erro no pedido.
- Desistência.
- Quantidade maior que necessária.
- Problema na aplicação.
- Outros, com descrição obrigatória.

## 5. Faturamento líquido

O faturamento líquido deverá considerar vendas válidas, descontos, devoluções e cancelamentos, conforme os valores disponíveis e sem contabilizar duas vezes a mesma redução.

Regras:

- O valor original do documento deverá permanecer preservado.
- Descontos já incorporados ao valor original não poderão ser subtraídos novamente.
- Quando não for possível determinar se um desconto está incluído, não aplicar desconto adicional automaticamente.
- Divergências deverão ser sinalizadas para conferência.
- Devoluções com valores confirmados poderão ser consideradas mesmo sem vínculo com uma venda, desde que identificadas separadamente.
- Uma devolução posteriormente vinculada não poderá gerar nova dedução.
- Cancelamentos e devoluções serão eventos distintos.

Cancelamento representa a invalidação total ou parcial de uma venda.

Devolução representa o retorno de produto ou valor após uma venda.

Quando uma operação já tiver sido refletida no valor vigente da venda, não poderá ser deduzida novamente.

A implementação deverá distinguir os valores originais, os valores vigentes e os ajustes financeiros para garantir que cada evento seja contabilizado uma única vez.

## 6. Reimportação

Ao importar novamente um arquivo, o sistema deverá comparar os registros existentes.

Classificações:

- Sem alterações.
- Com alterações.
- Novos registros.
- Registros ausentes no novo arquivo.

Regras:

- Registros sem alterações serão mantidos.
- Alterações serão apresentadas para revisão.
- Novos registros serão apresentados para inclusão.
- Registros ausentes serão sinalizados como divergência.
- Ausência no arquivo não significa cancelamento ou exclusão.
- Nenhuma alteração financeira será aplicada silenciosamente.
- A confirmação das alterações será manual.

A comparação deverá considerar mais de um identificador quando necessário, como empresa de origem, documento, data, vendedor e itens.

## 7. Fechamento mensal

Estados:

- Aberto.
- Em conferência.
- Fechado.

Enquanto estiver aberto, o período aceitará importações, correções, devoluções e cancelamentos.

O fechamento deverá preservar os valores consolidados.

Alterações posteriores exigirão retificação:

- Preservar o fechamento original.
- Registrar o ajuste.
- Exigir motivo.
- Registrar responsável e data.
- Não alterar silenciosamente os resultados anteriores.

## 8. Consistência entre módulos

Alterações financeiras deverão refletir corretamente em:

- Faturamento líquido.
- Base de comissão.
- Comissão estimada.
- Metas.
- Projeções.
- Indicadores.
- Relatórios.
- Histórico do cliente.

Os cálculos deverão utilizar regras centralizadas, sem duplicação de lógica em componentes da interface.

## 9. Auditoria

Operações críticas deverão registrar:

- Usuário responsável.
- Tipo de operação.
- Registro afetado.
- Valores anteriores e novos, quando aplicável.
- Justificativa.
- Data e horário.

A auditoria deverá preservar o histórico e possuir acesso controlado.

## 10. Testes obrigatórios

- Venda com vários itens conta como uma venda.
- Venda sem cliente é permitida.
- Divergência entre total e itens é sinalizada.
- Desconto geral não é distribuído artificialmente.
- Desconto já incluído no valor original não é descontado novamente.
- Dúvida sobre inclusão de desconto mantém o valor original como referência.
- Devolução sem vínculo com valor confirmado entra nos indicadores e aparece separadamente.
- Vinculação posterior de devolução não gera dedução duplicada.
- Devolução não excede o saldo disponível.
- Cancelamento parcial não invalida itens restantes.
- Vários cancelamentos parciais respeitam o saldo.
- Cancelamento e devolução não reduzem o faturamento duas vezes.
- Correção preserva o valor original.
- Reimportação não duplica vendas.
- Registros ausentes não são excluídos automaticamente.
- Fechamento mensal não é alterado silenciosamente.

## 11. Concorrência e integridade financeira

Operações de cancelamento e devolução deverão utilizar transações PostgreSQL.

Quando duas ou mais operações tentarem alterar simultaneamente o saldo de um mesmo item:

1. Bloquear a linha correspondente durante a operação.
2. Consultar novamente as quantidades já canceladas e devolvidas.
3. Calcular o saldo disponível.
4. Validar a quantidade solicitada.
5. Confirmar a operação somente se houver saldo suficiente.
6. Reverter integralmente a transação em caso de erro.

Implementar bloqueio de linha utilizando `SELECT ... FOR UPDATE`, ou mecanismo equivalente devidamente justificado.

As validações deverão ocorrer no banco, não apenas na interface.

## 12. Orçamentos e conversões

### 12.1. Aprovação e geração de vendas

- Aprovar um orçamento não cria uma venda automaticamente.
- A venda somente será registrada quando a operação comercial realmente acontecer.
- A venda poderá ser vinculada posteriormente ao orçamento correspondente.

### 12.2. Conversões

- Uma venda poderá converter vários orçamentos.
- Um orçamento poderá ser convertido em várias vendas.
- Conversões parciais serão permitidas.
- O controle deverá considerar valores, produtos e quantidades.
- O sistema deverá impedir conversões acima do saldo disponível.
- Cada conversão deverá identificar o orçamento, a versão e os itens correspondentes.
- O saldo deverá ser controlado individualmente por item, produto e quantidade.
- A validação deverá ocorrer no banco de dados, dentro de uma operação transacional.
- Operações simultâneas não poderão consumir o mesmo saldo disponível.

Exemplo:

Um orçamento possui 10 unidades de determinado produto. Uma primeira venda converte 6 unidades. O saldo disponível passa a ser de 4 unidades.

Uma segunda conversão não poderá ultrapassar essas 4 unidades, mesmo que outra operação esteja sendo executada simultaneamente.

### 12.3. Diferenças de preço

- O preço original do orçamento será preservado.
- A venda registrará o preço efetivamente praticado.
- Diferenças serão sinalizadas para conferência.
- A conversão não alterará automaticamente os preços do orçamento.

### 12.4. Validade

- Orçamentos vencidos poderão ser convertidos mediante confirmação.
- O sistema registrará que a conversão ocorreu após o vencimento.
- A validade vencida não bloqueará uma venda real.

### 12.5. Saldo não convertido

- O saldo restante poderá ser encerrado como não convertido.
- O encerramento exigirá motivo.
- Conversões anteriores permanecerão preservadas.
- O orçamento não será considerado totalmente convertido quando houver saldo encerrado sem conversão.

### 12.6. Recusa e reabertura

- Orçamentos recusados poderão ser reabertos manualmente.
- O motivo da recusa será preservado.
- O histórico de etapas e alterações não será apagado.

### 12.7. Controle de versões

- Alterações durante a elaboração não exigem nova versão.
- Após o envio, alterações comerciais relevantes gerarão nova versão.
- Versões anteriores permanecerão preservadas.
- O sistema registrará qual versão foi enviada e qual foi aceita pelo cliente.
- Somente versões aceitas poderão ser convertidas.
- Cada conversão deverá apontar para a versão correspondente.

### 12.8. Alterações após conversão parcial

- Vendas já realizadas permanecerão vinculadas às versões originais.
- Uma nova versão poderá alterar somente o saldo ainda não convertido.
- Produtos e quantidades já convertidos não poderão ser convertidos novamente.
- O histórico das versões anteriores será preservado.

---

**Documento relacionado:** `DATABASE.md`.
