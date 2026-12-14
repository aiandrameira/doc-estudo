import type { SidenavGroup, SidenavItem } from "@core/ui";
import { TpSubject, tpLessonMap, tpSubjectMap } from "@domain/enums";
import type { GradeDto, PeriodDto } from "@domain/schemas";

import { GRADES } from "../data";

function periodItem(grade: GradeDto, period: PeriodDto): SidenavItem {
    const base = `/grade/${grade.id}/${period.id}`;
    const lessonItem = (lesson: PeriodDto["lessons"][number]): SidenavItem => ({
        icon: tpLessonMap.get(lesson.id)?.icon ?? "lightbulb",
        label: lesson.title,
        path: `${base}/lesson/${lesson.id}`,
    });
    const lessonItems = (subject: TpSubject): SidenavItem[] => period.lessons.filter(lesson => lesson.subject === subject).map(lessonItem);
    // Aulas de matérias que não estão no período ficam num submenu próprio.
    const looseLessons = period.lessons.filter(lesson => !period.subjects.some(item => item.subject === lesson.subject)).map(lessonItem);

    // Cada matéria leva junto as suas aulas; sem aulas, vira um link direto.
    const subjects: SidenavItem[] = period.subjects.map(item => {
        const meta = tpSubjectMap.get(item.subject);
        const path = `${base}/subject/${item.subject}`;
        const lessons = lessonItems(item.subject);
        const label = meta?.label ?? item.subject;
        const icon = meta?.icon ?? "book-open";
        return lessons.length ? { icon, label, children: [{ icon: "book-open" as const, label: "Resumo e questões", path }, ...lessons] } : { icon, label, path };
    });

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

/** Menu gerado a partir dos dados: Ano → Período → páginas, com cada matéria agrupando as suas aulas. */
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
