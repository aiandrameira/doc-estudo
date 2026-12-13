---
name: web-frontend-development
description: Padrões para implementar e revisar o frontend Angular do Doc Estudo.
---

# Desenvolvimento do frontend

Antes de editar, leia `AGENTS.md`, examine um módulo equivalente e preserve a separação:

```text
core → domain → infra → views
```

- `core`: utils puros, pipes, componentes atômicos e o layout (sidenav + header).
- `domain`: enums `tp-*`, schemas zod com tipos inferidos e o contrato `ContentRepository`.
- `infra`: dados em memória (`data/`), services (`content`, `progress`, `theme`), facades, tokens e configuração do sidenav.
- `views`: módulo `grade` → submódulo `period` com `pages/`, `components/`, `lessons/` e `period.routes.ts`; módulo `home`.

Use Angular 21+, componentes standalone sem declarar `standalone: true`, `inject()`, signals, `computed()`, `input()`/`output()` e `OnPush`. Arquivos em `kebab-case`; páginas terminam em `.page.ts`; rotas em `.routes.ts`; schemas em `.schema.ts`; dados em `.data.ts`. Código em inglês; interface e documentação em português do Brasil.

Ao concluir, execute:

```bash
npm run lint
npm run build
```
