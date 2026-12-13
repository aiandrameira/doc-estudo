import type { AiIconType } from "@aiandralves/ai-ui";

export enum TpSubject {
    Math = "math",
    Portuguese = "portuguese",
    Science = "science",
    History = "history",
    Geography = "geography",
}

export type SubjectTone = {
    text: string;
    soft: string;
    border: string;
    solid: string;
};

export type SubjectMeta = {
    label: string;
    icon: AiIconType;
    tone: SubjectTone;
};

export const tpSubjectMap = new Map<TpSubject, SubjectMeta>([
    [
        TpSubject.Math,
        {
            label: "Matemática",
            icon: "calculator",
            tone: { text: "text-blue-600 dark:text-blue-400", soft: "bg-blue-500/10", border: "border-blue-500/40", solid: "bg-blue-600" },
        },
    ],
    [
        TpSubject.Portuguese,
        {
            label: "Português",
            icon: "book-2",
            tone: { text: "text-orange-600 dark:text-orange-400", soft: "bg-orange-500/10", border: "border-orange-500/40", solid: "bg-orange-600" },
        },
    ],
    [
        TpSubject.Science,
        {
            label: "Ciências",
            icon: "flask",
            tone: { text: "text-emerald-600 dark:text-emerald-400", soft: "bg-emerald-500/10", border: "border-emerald-500/40", solid: "bg-emerald-600" },
        },
    ],
    [
        TpSubject.History,
        {
            label: "História",
            icon: "ancient-gate",
            tone: { text: "text-violet-600 dark:text-violet-400", soft: "bg-violet-500/10", border: "border-violet-500/40", solid: "bg-violet-600" },
        },
    ],
    [
        TpSubject.Geography,
        {
            label: "Geografia",
            icon: "earth",
            tone: { text: "text-rose-600 dark:text-rose-400", soft: "bg-rose-500/10", border: "border-rose-500/40", solid: "bg-rose-600" },
        },
    ],
]);
