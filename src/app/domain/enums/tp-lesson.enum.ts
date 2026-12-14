import type { AiIconType } from "@aiandralves/ai-ui";

export enum TpLesson {
    Fraction = "fraction",
    RomanNumeral = "roman-numeral",
    BeforeChrist = "before-christ",
    Mixtures = "mixtures",
}

export const tpLessonMap = new Map<TpLesson, { label: string; icon: AiIconType }>([
    [TpLesson.Fraction, { label: "Frações", icon: "pie-chart" }],
    [TpLesson.RomanNumeral, { label: "Números romanos", icon: "numbers" }],
    [TpLesson.BeforeChrist, { label: "Datas a.C.", icon: "history" }],
    [TpLesson.Mixtures, { label: "Misturas", icon: "flask" }],
]);
