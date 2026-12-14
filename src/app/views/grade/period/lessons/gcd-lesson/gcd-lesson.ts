import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { AppCallout, AppStepPlayer, AppVideoEmbed } from "@core/ui";
import { divisorsOf, GCD_MAX, gcdEuclid, gcdSimultaneous } from "@core/utils";

import { PageSection } from "../../components";

type SolvedProblem = { title: string; statement: string; steps: string[]; answer: string };

const EMPTY_RESULT = {
    a: 0,
    b: 0,
    divisorsA: [] as number[],
    divisorsB: [] as number[],
    common: [] as number[],
    simultaneous: { rows: [], primes: [], result: 1 } as ReturnType<typeof gcdSimultaneous>,
    euclid: { steps: [], result: 1 } as ReturnType<typeof gcdEuclid>,
    gcd: 1,
};

@Component({
    selector: "app-gcd-lesson",
    imports: [AppCallout, AppStepPlayer, AppVideoEmbed, PageSection],
    templateUrl: "./gcd-lesson.html",
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GcdLesson {
    protected readonly max = GCD_MAX;
    protected readonly first = signal(24);
    protected readonly second = signal(36);
    protected readonly step = signal(0);

    protected readonly result = computed(() => {
        const [a, b] = [this.first(), this.second()];
        if (![a, b].every(value => Number.isInteger(value) && value >= 2 && value <= GCD_MAX)) {
            return { ...EMPTY_RESULT, error: `Use números inteiros de 2 a ${GCD_MAX}.` };
        }
        const divisorsA = divisorsOf(a);
        const divisorsB = divisorsOf(b);
        const common = divisorsA.filter(value => divisorsB.includes(value));
        const simultaneous = gcdSimultaneous(a, b);
        const euclid = gcdEuclid(a, b);
        return { error: null as string | null, a, b, divisorsA, divisorsB, common, simultaneous, euclid, gcd: simultaneous.result };
    });

    /** Passos da animação da decomposição simultânea. */
    protected readonly animation = computed(() => {
        const result = this.result();
        if (result.error) return [];
        const { a, b, simultaneous } = result;
        const steps = [{ rows: 0, text: `Coloque os dois números lado a lado: ${a} e ${b}. Vamos dividir os DOIS ao mesmo tempo, só por números primos (2, 3, 5, 7…).` }];
        simultaneous.rows.forEach((row, index) => {
            if (row.prime === null) {
                steps.push({
                    rows: index + 1,
                    text:
                        simultaneous.primes.length === 0
                            ? `Nenhum primo divide ${row.values[0]} e ${row.values[1]} ao mesmo tempo. Então o MDC é 1.`
                            : `Nenhum primo divide ${row.values[0]} e ${row.values[1]} ao mesmo tempo. Paramos aqui.`,
                });
                return;
            }
            const [x, y] = row.values;
            steps.push({ rows: index + 1, text: `${row.prime} divide os dois: ${x} ÷ ${row.prime} = ${x / row.prime} e ${y} ÷ ${row.prime} = ${y / row.prime}.` });
        });
        if (simultaneous.primes.length) {
            steps.push({
                rows: simultaneous.rows.length,
                text: `MDC = multiplique os primos da direita: ${simultaneous.primes.join(" × ")} = ${simultaneous.result}.`,
            });
        }
        return steps;
    });

    protected readonly visibleRows = computed(() => this.animation()[this.step()]?.rows ?? 0);
    protected readonly showProduct = computed(() => {
        const result = this.result();
        return !result.error && result.simultaneous.primes.length > 0 && this.step() === this.animation().length - 1;
    });

    protected readonly problems: SolvedProblem[] = [
        {
            title: "Saquinhos de doces",
            statement: "Tenho 24 balas e 36 chocolates. Quero montar saquinhos iguais, o maior número possível, sem sobrar nada. Quantos saquinhos e o que vai em cada um?",
            steps: ["“Maior número possível de grupos iguais, sem sobrar” → é MDC.", "MDC(24, 36) = 12 saquinhos.", "Cada um: 24 ÷ 12 = 2 balas e 36 ÷ 12 = 3 chocolates."],
            answer: "12 saquinhos, cada um com 2 balas e 3 chocolates.",
        },
        {
            title: "Cortando fitas",
            statement:
                "Duas fitas medem 60 cm e 84 cm. Quero cortá-las em pedaços iguais, do maior tamanho possível, sem sobra. Qual o tamanho de cada pedaço? Quantos pedaços saem?",
            steps: [
                "“Pedaços iguais do maior tamanho, sem sobra” → MDC.",
                "MDC(60, 84): 60 e 84 ÷ 2 → 30 e 42 ÷ 2 → 15 e 21 ÷ 3 → 5 e 7. MDC = 2 × 2 × 3 = 12.",
                "Pedaços: 60 ÷ 12 = 5 e 84 ÷ 12 = 7, total 12.",
            ],
            answer: "Pedaços de 12 cm; saem 12 pedaços (5 + 7).",
        },
        {
            title: "Times para o torneio",
            statement: "Na escola há 18 meninas e 27 meninos. Quero formar o maior número de times com a mesma quantidade de meninas e de meninos em cada. Quantos times?",
            steps: ["Mesmo número de meninas e meninos em cada time, o maior número de times → MDC.", "MDC(18, 27) = 9.", "Cada time: 18 ÷ 9 = 2 meninas e 27 ÷ 9 = 3 meninos."],
            answer: "9 times, com 2 meninas e 3 meninos em cada.",
        },
    ];

    protected setFirst(event: Event): void {
        this.first.set(Number((event.target as HTMLInputElement).value));
        this.step.set(0);
    }

    protected setSecond(event: Event): void {
        this.second.set(Number((event.target as HTMLInputElement).value));
        this.step.set(0);
    }
}
