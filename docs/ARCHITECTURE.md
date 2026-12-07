# NEXORA — Arquitetura do Sistema

**Versão:** 1.0
**Status:** Arquitetura aprovada
**Stack:** Next.js, React, TypeScript, Supabase e PostgreSQL

---

## 1. Objetivo

Definir uma arquitetura modular, organizada, segura e preparada para evolução da NEXORA.

A arquitetura deve facilitar manutenção, testes, reutilização de código e desenvolvimento independente dos módulos comerciais.

O sistema não deverá depender de uma estrutura excessivamente complexa para funcionar.

## 2. Princípios arquiteturais

1. Separação clara de responsabilidades.
2. Organização por domínio de negócio.
3. Baixo acoplamento entre módulos.
4. Alta coesão dentro de cada módulo.
5. Reutilização de componentes e serviços realmente compartilhados.
6. Regras de negócio independentes da interface.
7. Acesso ao banco centralizado.
8. Segurança aplicada no servidor e no banco.
9. Tipagem forte com TypeScript.
10. Testabilidade e documentação.

## 3. Stack tecnológica

### Aplicação
- Next.js 16.
- React 19.
- TypeScript.
- App Router.

### Interface
- Tailwind CSS.
- Componentes reutilizáveis.
- Design system próprio.
- Fonte Inter.

### Backend e dados
- Supabase.
- PostgreSQL.
- Supabase Auth.
- Row Level Security (RLS).

### Infraestrutura
- Git e GitHub.
- Vercel.
- PWA em fase posterior.

As versões das dependências deverão ser controladas e atualizadas conscientemente.

## 4. Organização geral

A estrutura de referência será:

```text
nexora/
│
├── app/                         # Rotas e páginas Next.js
│   ├── (auth)/                  # Rotas de autenticação
│   ├── (dashboard)/             # Área autenticada
│   ├── api/                     # Endpoints necessários
│   ├── layout.tsx
│   └── globals.css
│
├── src/
│   ├── modules/
│   │   ├── customers/
│   │   ├── products/
│   │   ├── sales/
│   │   ├── returns/
│   │   ├── opportunities/
│   │   ├── quotes/
│   │   ├── activities/
│   │   ├── routes/
│   │   ├── radar/
│   │   ├── goals/
│   │   ├── commissions/
│   │   ├── reports/
│   │   └── imports/
│   │
│   ├── components/              # Componentes compartilhados
│   ├── services/                # Serviços transversais
│   ├── lib/
│   │   ├── supabase/
│   │   ├── auth/
│   │   ├── validation/
│   │   ├── errors/
│   │   └── utils/
│   │
│   ├── hooks/                   # Hooks compartilhados
│   ├── types/                   # Tipos globais
│   ├── config/                  # Configurações
│   └── styles/                  # Tokens e estilos
│
├── docs/
├── public/
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

A pasta `app` permanecerá na raiz do projeto na estrutura inicial.

Não será movida para `src/app` apenas por preferência estética.

A estrutura poderá evoluir conforme a necessidade real do produto.

## 5. Organização interna dos módulos

Cada módulo deverá conter apenas as responsabilidades pertinentes ao seu domínio.

Estrutura de referência:

```text
customers/
├── components/       # Interface específica
├── services/         # Casos de uso e regras
├── repositories/     # Acesso aos dados
├── schemas/          # Validações
├── types/            # Tipos do módulo
└── index.ts           # Interface pública do módulo
```

Nem todo módulo precisará obrigatoriamente de todas essas pastas.

Arquivos simples não deverão ser separados artificialmente.

## 6. Camadas e responsabilidades

### 6.1. Apresentação

Responsável por:
- Páginas.
- Componentes.
- Formulários.
- Navegação.
- Estados de carregamento.
- Exibição de erros.
- Interação com o usuário.

A apresentação não deverá concentrar regras comerciais ou cálculos financeiros.

### 6.2. Aplicação e serviços

Responsável por:
- Executar casos de uso.
- Coordenar operações.
- Aplicar regras de negócio.
- Verificar condições.
- Coordenar transações quando necessário.
- Retornar resultados estruturados.

### 6.3. Domínio

Responsável por:
- Entidades.
- Regras comerciais.
- Estados e transições.
- Validações de negócio.
- Cálculos.
- Restrições e invariantes.

As regras centrais deverão ser testáveis sem depender de componentes visuais.

### 6.4. Infraestrutura e persistência

Responsável por:
- Comunicação com Supabase.
- Consultas PostgreSQL.
- Persistência.
- Autenticação.
- Integrações externas.
- Conversão entre dados persistidos e estruturas internas.

O acesso ao banco deverá ser centralizado nos repositórios ou serviços de infraestrutura apropriados.

## 7. Direção das dependências

A direção das dependências deverá respeitar as seguintes regras:

- A interface pode chamar serviços de aplicação.
- Os serviços podem utilizar regras de domínio.
- Os repositórios implementam o acesso à persistência.
- O domínio não depende de componentes React.
- O domínio não depende diretamente do Supabase.
- Componentes compartilhados não dependem de módulos comerciais específicos.
- Módulos não devem importar arquivos internos uns dos outros sem necessidade.

Quando um módulo precisar de informações de outro, a comunicação deverá ocorrer por interfaces e serviços definidos.

## 8. Next.js e renderização

A aplicação utilizará App Router.

Diretrizes:

- Server Components serão o padrão.
- Client Components serão utilizados quando houver necessidade de interação no navegador.
- Operações sensíveis deverão ocorrer no servidor.
- Server Actions ou Route Handlers serão utilizados conforme o tipo de operação.
- Acesso a dados privados deverá respeitar a sessão autenticada.
- Dados comerciais não deverão ser expostos desnecessariamente ao navegador.
- A lógica de negócio não deverá ficar concentrada em páginas ou componentes.

Antes de implementar recursos específicos do Next.js, consultar a documentação correspondente à versão instalada.

## 9. Supabase e persistência

O Supabase será responsável por:

- PostgreSQL.
- Autenticação.
- Row Level Security.
- Armazenamento futuro de arquivos, quando necessário.

Diretrizes:

1. Cada registro privado deverá pertencer ao usuário correto.
2. O isolamento será implementado com RLS.
3. A interface não será considerada uma barreira de segurança.
4. Consultas e alterações deverão validar o contexto do usuário.
5. A chave service_role nunca poderá ser exposta ao navegador.
6. Restrições e relacionamentos deverão ser garantidos também pelo banco.
7. Operações financeiras críticas deverão preservar integridade e auditoria.

## 10. Serviços compartilhados

Serviços transversais poderão ser utilizados por diferentes módulos.

Exemplos:

- Autenticação e autorização.
- Auditoria.
- Notificações.
- Importações.
- Exportações.
- Cálculos financeiros.
- Registro de eventos.
- Gestão de arquivos.
- Formatação e tratamento de valores.

Serviços compartilhados não deverão acumular regras específicas de todos os módulos.

## 11. Validação e erros

As validações serão divididas em:

- Validação de formato e estrutura.
- Validação de regras de negócio.
- Validação de permissões.
- Validação de integridade no banco.

Operações importantes deverão ser validadas no servidor.

Os erros deverão possuir tratamento consistente, sem expor informações internas ou credenciais.

## 12. Regras financeiras

Os cálculos financeiros deverão ser centralizados.

Diretrizes:

- Não utilizar ponto flutuante binário como representação financeira sem estratégia de precisão.
- Utilizar valores em centavos ou tipos decimais adequados.
- Centralizar arredondamentos.
- Evitar duplicação de fórmulas.
- Preservar valores originais e correções.
- Manter consistência entre vendas, devoluções, metas, comissões e relatórios.

As regras detalhadas serão mantidas em BUSINESS_RULES.md.

## 13. Segurança

- RLS em todas as tabelas privadas.
- Validação de autorização no servidor.
- Proteção de variáveis de ambiente.
- Auditoria de operações críticas.
- Sessões protegidas.
- Princípio do menor privilégio.
- Tratamento seguro de erros.
- Proteção contra acesso indevido entre usuários.

Detalhamento em SECURITY.md.

## 14. Testes

A estratégia deverá incluir:

### Testes unitários
Para regras de domínio, cálculos, validações e funções isoladas.

### Testes de integração
Para serviços, repositórios, banco e operações que envolvem múltiplas partes.

### Testes de ponta a ponta
Para fluxos completos, como autenticação, cadastro, vendas e importações.

### Testes de segurança
Para isolamento entre usuários e permissões.

As regras críticas deverão possuir testes antes da liberação para produção.

## 15. Padrões de código

- TypeScript com tipagem rigorosa.
- Componentes pequenos e reutilizáveis.
- Nomes claros e consistentes.
- Funções com responsabilidades definidas.
- Evitar duplicação.
- Evitar arquivos excessivamente grandes.
- Evitar dependências desnecessárias.
- Não utilizar `any` sem justificativa.
- Manter padrões consistentes de tratamento de erros.
- Documentar decisões não óbvias.

## 16. Evolução da arquitetura

A arquitetura deverá permitir:

- Inclusão de novos módulos.
- Crescimento da base de usuários.
- Novas integrações.
- Novos setores comerciais.
- Expansão das funcionalidades de inteligência.
- Evolução para aplicativo instalável.

A expansão não deverá exigir reescrever módulos que já funcionam corretamente.

## 17. Decisões aprovadas

- Arquitetura modular em camadas.
- Organização por domínio comercial.
- Next.js com App Router.
- Supabase como backend e banco.
- GitHub para versionamento.
- Vercel para hospedagem.
- Banco compartilhado com isolamento lógico por usuário.
- RLS como camada obrigatória de segurança.
- Interface separada das regras de negócio.
- Cálculos financeiros centralizados.
- Documentação técnica mantida durante o desenvolvimento.

---

**Documento relacionado:** PRD.md, DATABASE.md, BUSINESS_RULES.md e SECURITY.md.
