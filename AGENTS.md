# Angular Development Agent

Antes de alterar `src/**`, leia `.agents/skills/web-frontend-development/SKILL.md`, `.agents/skills/architecture/SKILL.md` e `DESIGN.md` quando houver impacto visual.

- Preserve as camadas `core → domain → infra → views`.
- Use Angular standalone, signals, `inject()`, `input()`/`output()` e `ChangeDetectionStrategy.OnPush`.
- Use control flow nativo; evite `ngClass`, `ngStyle` e lógica complexa em templates.
- Componentes não acessam services de dados diretamente quando há facade; use `PeriodFacade`, `ExamFacade` e `HomeFacade`.
- Conteúdo de estudo fica em memória, em `src/app/infra/data/<ano>/<periodo>/`. Para adicionar conteúdo, siga a seção "Como adicionar conteúdo" do `README.md`.
- Use nomes de código em inglês; só o texto exibido ao usuário é em português do Brasil.
- Nomes sempre no singular: páginas, rotas, services, views, componentes.
- Sem comentários no código; use `index.ts` para reexportar; extraia funções reutilizáveis para `core/utils`; tipos fixos viram `enum` prefixado `tp`.
- Execute lint e build antes de concluir.
