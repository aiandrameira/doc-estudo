import type { AiIconType } from "@aiandralves/ai-ui";

export enum TpLesson {
    Fraction = "fraction",
    RomanNumeral = "roman-numeral",
    BeforeChrist = "before-christ",
    Mixtures = "mixtures",
    Gcd = "gcd",
    LengthPerimeter = "length-perimeter",
}

export const tpLessonMap = new Map<TpLesson, { label: string; icon: AiIconType }>([
    [TpLesson.Fraction, { label: "Frações", icon: "pie-chart" }],
    [TpLesson.RomanNumeral, { label: "Números romanos", icon: "numbers" }],
    [TpLesson.BeforeChrist, { label: "Datas a.C.", icon: "history" }],
    [TpLesson.Mixtures, { label: "Misturas", icon: "flask" }],
    [TpLesson.Gcd, { label: "MDC", icon: "calculator" }],
    [TpLesson.LengthPerimeter, { label: "Comprimento e perímetro", icon: "ruler" }],
]);
