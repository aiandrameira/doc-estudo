import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { centuryOf, compareEraDates, Era, formatEraDate } from "@core/utils";

import { PageSection } from "../../components";

type TimelineEvent = { year: number; label: string; approximate: boolean };

@Component({
    selector: "app-before-christ-lesson",
    imports: [PageSection],
    templateUrl: "./before-christ-lesson.html",
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BeforeChristLesson {
    protected readonly eras: Era[] = ["a.C.", "d.C."];
    protected readonly ruler = [
        { value: "200", era: "a.C." },
        { value: "100", era: "a.C." },
        { value: "1", era: "a.C." },
        { value: "1", era: "d.C." },
        { value: "100", era: "d.C." },
        { value: "200", era: "d.C." },
    ];
    protected readonly centuries = [
        { date: "450 a.C.", century: "século V a.C." },
        { date: "776 a.C.", century: "século VIII a.C." },
        { date: "300 a.C.", century: "século III a.C." },
        { date: "27 a.C.", century: "século I a.C." },
        { date: "1750 a.C.", century: "século XVIII a.C." },
    ];
    protected readonly beforeChrist: TimelineEvent[] = [
        { year: 3500, label: "Escrita cuneiforme na Mesopotâmia", approximate: true },
        { year: 2560, label: "Grande Pirâmide de Gizé, no Egito", approximate: true },
        { year: 1750, label: "Código de Hamurábi, na Mesopotâmia", approximate: true },
        { year: 776, label: "Primeiros Jogos Olímpicos, na Grécia", approximate: false },
        { year: 753, label: "Fundação de Roma, segundo a lenda", approximate: false },
        { year: 509, label: "Começa a República Romana", approximate: false },
        { year: 508, label: "Democracia em Atenas", approximate: true },
        { year: 27, label: "Começa o Império Romano, com Augusto", approximate: false },
    ];
    protected readonly afterChrist: TimelineEvent[] = [
        { year: 476, label: "Queda do Império Romano do Ocidente", approximate: false },
        { year: 1500, label: "Chegada dos portugueses ao Brasil", approximate: false },
        { year: 2026, label: "Hoje", approximate: false },
    ];
    protected readonly mistakes = [
        { wrong: "500 a.C. é mais recente que 200 a.C.", right: "500 a.C. é mais antigo" },
        { wrong: "De 500 a.C. a 200 a.C. = 700 anos", right: "500 − 200 = 300 anos" },
        { wrong: "De 100 a.C. a 200 d.C. = 100 anos", right: "100 + 200 = 300 anos" },
        { wrong: "O século V a.C. vai de 401 a 500", right: "De 500 a.C. a 401 a.C." },
        { wrong: "Depois de 1 a.C. vem o ano 0", right: "Vem 1 d.C." },
    ];

    protected readonly firstYear = signal(753);
    protected readonly firstEra = signal<Era>("a.C.");
    protected readonly secondYear = signal(476);
    protected readonly secondEra = signal<Era>("d.C.");

    protected readonly result = computed(() => {
        const first = { year: this.firstYear(), era: this.firstEra() };
        const second = { year: this.secondYear(), era: this.secondEra() };
        if (![first.year, second.year].every(year => Number.isInteger(year) && year >= 1 && year <= 9999)) return null;
        const comparison = compareEraDates(first, second);
        const sameEra = comparison.operation === "subtract";
        const bigger = Math.max(first.year, second.year).toLocaleString("pt-BR");
        const smaller = Math.min(first.year, second.year).toLocaleString("pt-BR");
        return {
            same: first.year === second.year && first.era === second.era,
            older: formatEraDate(comparison.older),
            newer: formatEraDate(comparison.newer),
            rule: sameEra
                ? `As duas são ${first.era}, então subtraímos: ${bigger} − ${smaller}`
                : `Uma é a.C. e a outra é d.C., então somamos: ${first.year.toLocaleString("pt-BR")} + ${second.year.toLocaleString("pt-BR")}`,
            years: comparison.years.toLocaleString("pt-BR"),
            exact: sameEra ? "" : `Como não existe ano zero, a conta exata dá ${(comparison.years - 1).toLocaleString("pt-BR")}; na escola, usamos a soma.`,
            centuries: `${formatEraDate(first)} é do ${centuryOf(first)}; ${formatEraDate(second)} é do ${centuryOf(second)}`,
        };
    });

    protected formatYear(event: TimelineEvent, era: Era): string {
        return `${event.approximate ? "c. " : ""}${event.year.toLocaleString("pt-BR")} ${era}`;
    }

    protected setYear(target: "first" | "second", event: Event): void {
        const value = Number((event.target as HTMLInputElement).value);
        if (target === "first") this.firstYear.set(value);
        else this.secondYear.set(value);
    }

    protected setEra(target: "first" | "second", event: Event): void {
        const value = (event.target as HTMLSelectElement).value as Era;
        if (target === "first") this.firstEra.set(value);
        else this.secondEra.set(value);
    }
}
