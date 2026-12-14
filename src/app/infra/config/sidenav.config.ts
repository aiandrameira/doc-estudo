import type { SidenavGroup, SidenavItem } from "@core/ui";
import { lessonPath } from "@core/utils";
import { tpLessonMap, tpSubjectMap } from "@domain/enums";
import type { GradeDto, PeriodDto } from "@domain/schemas";

import { GRADES } from "../data";

function periodItem(grade: GradeDto, period: PeriodDto): SidenavItem {
    const base = `/grade/${grade.id}/${period.id}`;
    const subjects: SidenavItem[] = period.subjects.map(item => ({
        icon: tpSubjectMap.get(item.subject)?.icon ?? "book-open",
        label: tpSubjectMap.get(item.subject)?.label ?? item.subject,
        path: `${base}/subject/${item.subject}`,
    }));
    // As aulas ficam dentro de "Conteúdos" da matéria; só as que não estão ligadas a nenhum tópico vão para o menu.
    const linked = new Set(period.subjects.flatMap(item => item.topics.map(topic => topic.lesson)));
    const looseLessons: SidenavItem[] = period.lessons
        .filter(lesson => !linked.has(lesson.id))
        .map(lesson => ({
            icon: tpLessonMap.get(lesson.id)?.icon ?? "lightbulb",
            label: lesson.title,
            path: lessonPath(
                base,
                period.subjects.map(item => item.subject),
                lesson,
            ),
        }));

    return {
        icon: "calendar",
        label: period.title,
        children: [
            { icon: "dashboard", label: "Visão geral", path: base, exact: true },
            { icon: "calendar-check", label: "Cronograma", path: `${base}/schedule` },
            ...(subjects.length ? [{ icon: "book-open" as const, label: "Matérias", children: subjects }] : []),
            ...(looseLessons.length ? [{ icon: "lightbulb" as const, label: "Aulas", children: looseLessons }] : []),
            ...(period.exam ? [{ icon: "timer" as const, label: "Simulado", path: `${base}/exam` }] : []),
            ...(period.practices.length ? [{ icon: "sparkling" as const, label: "Treino extra", path: `${base}/practice` }] : []),
            { icon: "error-warning", label: "Revisar erros", path: `${base}/review` },
        ],
    };
}

/** Menu gerado a partir dos dados: Ano → Período → páginas. */
export const SIDENAV_MODULES: SidenavGroup[] = [
    { label: "Geral", items: [{ icon: "home", label: "Início", path: "/", exact: true }] },
    {
        label: "Estudos",
        items: GRADES.map(grade => ({
            icon: "graduation-cap" as const,
            label: grade.title,
            children: grade.periods.map(period => periodItem(grade, period)),
        })),
    },
];
