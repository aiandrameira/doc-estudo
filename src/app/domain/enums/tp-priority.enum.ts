export enum TpPriority {
    High = "high",
    Medium = "medium",
    Low = "low",
}

export const tpPriorityMap = new Map<TpPriority, { label: string; classes: string }>([
    [TpPriority.High, { label: "Alta", classes: "bg-red-500/10 text-red-700 dark:text-red-300" }],
    [TpPriority.Medium, { label: "Média", classes: "bg-amber-500/10 text-amber-700 dark:text-amber-300" }],
    [TpPriority.Low, { label: "Baixa", classes: "bg-sky-500/10 text-sky-700 dark:text-sky-300" }],
]);
