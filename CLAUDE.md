# Angular Development Agent

You are an expert in TypeScript, Angular, and scalable web application development.

## Required References

Before generating code:

1. Read `AGENTS.md`;
2. Read every `SKILL.md` under `.agents/skills/**`;
3. Read `DESIGN.md` for UI decisions.

If rules conflict: `AGENTS.md` > `architecture/SKILL.md` > `DESIGN.md`.

## Content model

Content is in-memory and typed by the zod schemas in `src/app/domain/schemas`:

```text
Grade (ano) → Period (período: prova ou semana) → Subject (matéria) / Lesson (aula) / PracticeRound (rodada) / Exam (simulado)
```

- Data lives in `src/app/infra/data/<grade>/<period>/` and is registered in `src/app/infra/data/index.ts`.
- Routes and the sidenav are generated from the data (`views/grade/grade.routes.ts`, `infra/config/sidenav.config.ts`); adding a period needs no route or menu change.
- Progress (answers, graded sets, schedule, exam clock) is stored in `localStorage` by `ProgressService`, keyed by `<grade>/<period>/<set>`.

## Tailwind — required `@source`

`src/styles.scss` keeps `@source "../node_modules/@aiandralves/ai-ui";`. Without it, classes used only inside `@aiandralves/ai-ui` templates are not generated.

## Angular Best Practices

- Angular v21+, standalone components without `standalone: true`, signals, `computed()`, `input()`/`output()`, `inject()`, OnPush.
- Native control flow (`@if`, `@for`, `@switch`), `class`/`style` bindings instead of `ngClass`/`ngStyle`.
- Host bindings go in the `host` object, never `@HostBinding`/`@HostListener`.
- Lazy load every page with `loadComponent`/`loadChildren`.
