export enum TpPeriod {
    Exam = "exam",
    Week = "week",
}

export const tpPeriodMap = new Map<TpPeriod, string>([
    [TpPeriod.Exam, "Prova"],
    [TpPeriod.Week, "Semana"],
]);
