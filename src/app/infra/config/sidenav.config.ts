import type { SidenavGroup } from "@core/ui";
import { tpLessonMap, tpSubjectMap } from "@domain/enums";
import type { GradeDto } from "@domain/schemas";

import { GRADES } from "../data";

function periodGroup(grade: GradeDto, periodIndex: number): SidenavGroup {
    const period = grade.periods[periodIndex];
    const base = `/grade/${grade.id}/${period.id}`;
    return {
        label: `${grade.title} · ${period.title}`,
        items: [
            { icon: "dashboard", label: "Visão geral", path: base, exact: true },
            { icon: "calendar-check", label: "Cronograma", path: `${base}/schedule` },
            ...period.subjects.map(item => ({
                icon: tpSubjectMap.get(item.subject)?.icon ?? "book-open",
                label: tpSubjectMap.get(item.subject)?.label ?? item.subject,
                path: `${base}/subject/${item.subject}`,
            })),
            ...period.lessons.map(lesson => ({ icon: tpLessonMap.get(lesson.id)?.icon ?? "lightbulb", label: lesson.title, path: `${base}/lesson/${lesson.id}` })),
            ...(period.exam ? [{ icon: "timer" as const, label: "Simulado", path: `${base}/exam` }] : []),
            ...(period.practices.length ? [{ icon: "sparkling" as const, label: "Treino extra", path: `${base}/practice` }] : []),
            { icon: "error-warning", label: "Revisar erros", path: `${base}/review` },
        ],
    };
}

export const SIDENAV_MODULES: SidenavGroup[] = [
    { label: "Geral", items: [{ icon: "home", label: "Início", path: "/", exact: true }] },
    ...GRADES.flatMap(grade => grade.periods.map((_, index) => periodGroup(grade, index))),
];
