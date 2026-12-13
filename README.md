# Doc Estudo

App de estudos da escola: resumos, questionários com gabarito explicado, aulas interativas, simulado cronometrado com pausa e revisão de erros. O conteúdo é organizado por **ano → período → matéria** e fica em memória, sem backend.

Primeiro conteúdo: **6º ano · Prova de dezembro de 2026** (cronograma de 3 dias, 5 matérias, 3 aulas de reforço, simulado de 50 questões e 6 rodadas de treino extra, com 435 questões no total).

## Stack

- Angular 21 (standalone, signals, OnPush, zoneless)
- Tailwind CSS 4 + [`@aiandralves/ai-ui`](https://www.npmjs.com/package/@aiandralves/ai-ui)
- Zod 4 para os schemas do conteúdo
- ESLint + Prettier + Husky/lint-staged

## Scripts

```bash
npm install
npm run dev      # http://localhost:4215
npm run lint
npm run build    # gera dist/doc-estudo/browser
```

## Estrutura

```text
src/app/
├── core/                       # utils puros, pipes, UI atômica e layout (sidenav + header)
├── domain/                     # enums tp-*, schemas zod, ContentRepository
├── infra/
│   ├── data/                   # conteúdo em memória
│   │   └── grade-6/
│   │       └── december-exam/  # período: cronograma, matérias, aulas, simulado, rodadas
│   ├── services/               # content, progress (localStorage), theme
│   ├── facades/                # home, period, exam
│   ├── tokens/                 # PERIOD_CONTEXT
│   └── config/                 # sidenav gerado a partir do conteúdo
└── views/
    ├── home/                   # módulo: lista de anos e períodos
    └── grade/                  # módulo: ano
        └── period/             # submódulo: período
            ├── pages/          # visão geral, cronograma, matéria, aula, simulado, treino, revisão
            ├── components/     # quiz, question-card, result-card, subject-card...
            ├── lessons/        # aulas interativas (frações, números romanos, datas a.C.)
            └── period.routes.ts
```

As rotas (`/grade/<ano>/<periodo>/...`) e o menu lateral são gerados a partir dos dados: um período novo aparece no app sem mexer em rotas.

## Como adicionar conteúdo

Exemplo: uma semana do 7º ano.

1. Crie `src/app/infra/data/grade-7/week-01/` com os arquivos do período, no mesmo formato de `grade-6/december-exam/`:
    - `schedule.data.ts`: dias e atividades (`ScheduleDayDto[]`);
    - `subject.data.ts`: matérias com tópicos e questionário (`PeriodSubjectDto[]`);
    - opcionais: `exam.data.ts` (`ExamDto`), `practice/` (`PracticeRoundDto`), `lesson/` (questões das aulas).
2. Monte o período em `week-01/index.ts` (`PeriodDto`), com `type: TpPeriod.Week`.
3. Crie `grade-7/index.ts` (`GradeDto`) e registre em `src/app/infra/data/index.ts`.

Cada questão segue o schema `questionSchema`: enunciado, 4 alternativas, letra da resposta e explicação. Um texto de leitura vai em `passage` na primeira questão que o usa. O conteúdo é validado pelos schemas zod quando o app carrega.

## Deploy

| Workflow | Quando roda | O que faz |
| --- | --- | --- |
| `ci.yml` | pull request para `main` | lint e build |
| `deploy-netlify.yml` | push na `main` (e manual) | lint, build e publica no Netlify |
| `deploy-hostinger.yml` | manual | build e envia por FTP para a Hostinger |

Secrets em **Settings → Secrets and variables → Actions**:

- Netlify: `NETLIFY_AUTH_TOKEN` (User settings → Applications → Personal access tokens) e `NETLIFY_SITE_ID` (Site configuration → Site ID). Sem eles, o workflow faz o build e pula a publicação.
- Hostinger: `HOSTINGER_FTP_SERVER`, `HOSTINGER_FTP_USERNAME`, `HOSTINGER_FTP_PASSWORD` e, opcionalmente, `HOSTINGER_FTP_SERVER_DIR` (padrão `/public_html/`).

O roteamento SPA já está configurado: `public/_redirects` e `netlify.toml` para o Netlify, `public/.htaccess` para a Hostinger.
