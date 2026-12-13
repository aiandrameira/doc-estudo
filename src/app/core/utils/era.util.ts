import { toRoman } from "./roman-numeral.util";

export type Era = "a.C." | "d.C.";

export type EraDate = {
    year: number;
    era: Era;
};

export type EraComparison = {
    older: EraDate;
    newer: EraDate;
    years: number;
    operation: "sum" | "subtract";
};

export function toTimeline({ year, era }: EraDate): number {
    return era === "a.C." ? -year : year;
}

export function formatEraDate({ year, era }: EraDate): string {
    return `${year.toLocaleString("pt-BR")} ${era}`;
}

export function centuryOf({ year, era }: EraDate): string {
    return `século ${toRoman(Math.ceil(year / 100))} ${era}`;
}

export function compareEraDates(first: EraDate, second: EraDate): EraComparison {
    const [older, newer] = toTimeline(first) <= toTimeline(second) ? [first, second] : [second, first];
    const sameEra = first.era === second.era;
    return {
        older,
        newer,
        years: sameEra ? Math.abs(first.year - second.year) : first.year + second.year,
        operation: sameEra ? "subtract" : "sum",
    };
}
