# NEXORA — Registro de Decisões

**Versão:** 1.0
**Status:** Decisões aprovadas
**Objetivo:** Manter um registro centralizado das decisões que orientam o desenvolvimento da NEXORA.

---

## 1. Identidade e posicionamento

- O produto se chama **NEXORA**.
- Seu conceito é **Inteligência Comercial**.
- Terá identidade visual, marca e posicionamento próprios, independentes da MP Tintas ou de qualquer outra empresa.
- A direção visual será corporativa, moderna, sofisticada e tecnológica.
- A interface terá tema escuro como direção principal, além de temas claro e automático.
- A fonte principal será Inter.
- A paleta aprovada utiliza:
  - Folha Clara: `#E3E8DA`
  - Verde Pinheiro: `#2C4A3B`
  - Mostarda Ouro: `#D9A31A`

## 2. Arquitetura e tecnologias

- Utilizar arquitetura modular em camadas.
- Organizar funcionalidades por domínio comercial.
- Utilizar Next.js com App Router, React e TypeScript.
- Utilizar Supabase e PostgreSQL como backend e banco de dados.
- Utilizar Git e GitHub para versionamento.
- Utilizar Vercel para hospedagem.
- Manter a pasta `app/` na raiz do projeto.
- Não migrar para `src/app/` apenas por preferência estética.
- Separar apresentação, aplicação, domínio e infraestrutura.
- Manter regras de negócio independentes da interface.
- Centralizar o acesso à persistência.
- Evitar abstrações, pastas e arquivos sem necessidade real.

## 3. Organização do código

- Os módulos comerciais serão organizados em `src/modules/`.
- Cada módulo terá apenas as pastas necessárias à sua responsabilidade.
- Componentes compartilhados não deverão depender de módulos comerciais específicos.
- Serviços compartilhados deverão conter somente responsabilidades transversais.
- O domínio não poderá depender diretamente de React ou Supabase.
- A expansão não deverá exigir reescrever módulos que já funcionam corretamente.
- A estrutura existente deverá ser preservada quando estiver adequada.

## 4. Usuários e autenticação

- A primeira utilização será individual.
- A arquitetura deverá permitir expansão para múltiplos usuários.
- Cada usuário terá sua própria carteira e seus próprios dados.
- Os dados não serão compartilhados automaticamente entre usuários.
- Os métodos de autenticação previstos são e-mail e senha e Google OAuth.
- Recuperação de senha e sessões persistentes serão suportadas.
- Autenticação em dois fatores será opcional.
- Login pelo Facebook não fará parte da primeira versão.

## 5. Segurança e privacidade

- O banco será compartilhado, com isolamento lógico por usuário.
- RLS será obrigatório em todas as tabelas privadas.
- A interface não será considerada uma barreira de segurança.
- Operações sensíveis deverão ser validadas no servidor.
- A chave `service_role` nunca poderá ser exposta ao navegador.
- Operações críticas deverão possuir rastreabilidade e auditoria.
- O desenvolvimento deverá observar a LGPD.
- O usuário deverá ter recursos de exportação e gerenciamento dos próprios dados.

## 6. Regras comerciais e financeiras

- Cálculos financeiros deverão ser centralizados.
- Valores monetários deverão utilizar centavos ou representação decimal segura.
- Arredondamentos deverão seguir critérios consistentes.
- Vendas, devoluções, metas e comissões deverão preservar integridade e histórico.
- Correções financeiras deverão ser auditáveis.
- Fechamentos não poderão ser alterados silenciosamente.
- Uma oportunidade ganha não deverá gerar uma venda fictícia.
- Devoluções não poderão reduzir o faturamento duas vezes.
- Conversões parciais de orçamentos deverão controlar o saldo restante.

## 7. Oportunidades

- O motivo de perda será obrigatório e padronizado.
- A opção "Outro" exigirá uma descrição.
- Ao perder uma oportunidade, será possível registrar o concorrente escolhido.
- Também será possível registrar potencial de recuperação futura.
- O histórico de alterações deverá ser preservado.

## 8. Rotas e visitas

- O usuário poderá selecionar clientes individualmente, por filtros ou combinar os dois métodos.
- A otimização deverá considerar distância, tempo estimado e trânsito quando disponível.
- Compromissos com horário fixo deverão ser respeitados.
- O usuário poderá reorganizar manualmente a sequência.
- O roteiro poderá considerar saída e retorno à loja.
- Visitas deverão permitir registro de resultado.
- Não haverá rastreamento contínuo da localização do usuário.

## 9. Experiência e funcionamento

- A aplicação deverá ser responsiva.
- A navegação deverá ser adaptada para desktop e dispositivos móveis.
- Server Components serão o padrão no Next.js.
- Client Components serão utilizados quando houver necessidade de interação no navegador.
- A interface não deverá concentrar regras comerciais ou cálculos financeiros.
- A inteligência comercial deverá apoiar decisões humanas, sem agir silenciosamente em nome do usuário.

## 10. Estratégia de evolução

- O desenvolvimento será realizado em fases.
- Cada fase deverá ser validada antes de avançar.
- O dashboard atual deverá continuar funcionando durante a evolução.
- Funcionalidades futuras não deverão ser antecipadas sem necessidade.
- Documentação técnica deverá acompanhar mudanças relevantes.
- Decisões que alterem escopo ou arquitetura deverão ser registradas neste documento.

---

**Documentos relacionados:** `ARCHITECTURE.md`, `PRD.md`, `BUSINESS_RULES.md`, `DATABASE.md`, `SECURITY.md` e `ROADMAP.md`.
