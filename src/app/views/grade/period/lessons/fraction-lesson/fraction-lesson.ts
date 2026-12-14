import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { AppCallout, AppStepPlayer, AppVideoEmbed, FractionBar } from "@core/ui";
import { formatNumber, FRACTION_MAX, gcd, readFraction, simplifyFraction } from "@core/utils";

import { PageSection } from "../../components";

type Reading = { fraction: string; label: string };

type ButterflyOperation = "+" | "-";

/** Passo do método borboleta: o que aparece na tela e o texto que explica. */
type ButterflyStep = { show: "start" | "left" | "right" | "body" | "antennas" | "simplify"; title: string; text: string };

const BUTTERFLY_MAX = 20;

type LabResult = {
    error: string | null;
    numerator: number;
    denominator: number;
    reading: string;
    simplified: string;
    decimal: string;
    percent: string;
};

const EMPTY_LAB: Omit<LabResult, "error"> = { numerator: 0, denominator: 1, reading: "", simplified: "", decimal: "", percent: "" };

@Component({
    selector: "app-fraction-lesson",
    imports: [AppCallout, AppStepPlayer, AppVideoEmbed, FractionBar, PageSection],
    templateUrl: "./fraction-lesson.html",
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FractionLesson {
    protected readonly readings: Reading[] = [
        { fraction: "1/2", label: "um meio" },
        { fraction: "1/3", label: "um terço" },
        { fraction: "1/4", label: "um quarto" },
        { fraction: "1/5", label: "um quinto" },
        { fraction: "1/6", label: "um sexto" },
        { fraction: "1/7", label: "um sétimo" },
        { fraction: "1/8", label: "um oitavo" },
        { fraction: "1/9", label: "um nono" },
        { fraction: "1/10", label: "um décimo" },
        { fraction: "1/100", label: "um centésimo" },
    ];
    protected readonly twenty = [1, 2, 3, 4];
    protected readonly allowance = [1, 2, 3, 4, 5];
    protected readonly max = FRACTION_MAX;

    protected readonly numerator = signal(3);
    protected readonly denominator = signal(4);

    protected readonly lab = computed<LabResult>(() => {
        const numerator = this.numerator();
        const denominator = this.denominator();
        if (!Number.isInteger(numerator) || !Number.isInteger(denominator) || denominator < 1 || denominator > FRACTION_MAX || numerator < 0) {
            return { ...EMPTY_LAB, error: `Use numerador de 0 a ${FRACTION_MAX} e denominador de 1 a ${FRACTION_MAX}.` };
        }
        if (numerator > denominator) {
            return { ...EMPTY_LAB, error: `Numerador maior que o denominador passa de um inteiro. Neste laboratório, use até ${denominator}.` };
        }
        const [simpleNumerator, simpleDenominator] = simplifyFraction(numerator, denominator);
        const value = numerator / denominator;
        const percent = value * 100;
        const exact = Number.isInteger(Math.round(percent * 1000) / 100);
        return {
            error: null,
            numerator,
            denominator,
            reading: readFraction(numerator, denominator),
            simplified: numerator === 0 ? "0" : simpleDenominator === denominator ? "já está simplificada" : `${simpleNumerator}/${simpleDenominator}`,
            decimal: `${exact ? "" : "≈ "}${formatNumber(value)}`,
            percent: `${exact ? "" : "≈ "}${formatNumber(percent, 1)}%`,
        };
    });

    protected setNumerator(event: Event): void {
        this.numerator.set(Number((event.target as HTMLInputElement).value));
    }

    protected setDenominator(event: Event): void {
        this.denominator.set(Number((event.target as HTMLInputElement).value));
    }

    // ── Método borboleta ──────────────────────────────────────────────
    protected readonly butterflyMax = BUTTERFLY_MAX;
    protected readonly bfA = signal(2);
    protected readonly bfB = signal(3);
    protected readonly bfC = signal(1);
    protected readonly bfD = signal(4);
    protected readonly bfOp = signal<ButterflyOperation>("+");
    protected readonly bfStep = signal(0);

    protected readonly butterfly = computed(() => {
        const [a, b, c, d, op] = [this.bfA(), this.bfB(), this.bfC(), this.bfD(), this.bfOp()];
        const valid = [a, b, c, d].every(value => Number.isInteger(value) && value >= 0 && value <= BUTTERFLY_MAX) && b > 0 && d > 0;
        if (!valid) return { error: `Use números inteiros de 0 a ${BUTTERFLY_MAX} (denominadores a partir de 1).`, steps: [] as ButterflyStep[] };
        const left = a * d;
        const right = c * b;
        const body = b * d;
        const top = op === "+" ? left + right : left - right;
        if (top < 0) return { error: "Nessa subtração o resultado fica negativo. Coloque a fração maior primeiro.", steps: [] as ButterflyStep[] };
        const divisor = gcd(top, body) || 1;
        const [simpleTop, simpleBody] = [top / divisor, body / divisor];
        const steps: ButterflyStep[] = [
            { show: "start", title: "A conta", text: `Vamos calcular ${a}/${b} ${op} ${c}/${d}. Os denominadores são diferentes, então usamos a borboleta.` },
            { show: "left", title: "Asa da esquerda", text: `Multiplique cruzado: o numerador da 1ª (${a}) vezes o denominador da 2ª (${d}). ${a} × ${d} = ${left}.` },
            { show: "right", title: "Asa da direita", text: `Agora o outro lado: o numerador da 2ª (${c}) vezes o denominador da 1ª (${b}). ${c} × ${b} = ${right}.` },
            { show: "body", title: "Corpo", text: `Multiplique os denominadores: ${b} × ${d} = ${body}. Esse é o novo denominador.` },
            {
                show: "antennas",
                title: "Antenas",
                text: `Faça a conta com as asas, respeitando o sinal: ${left} ${op} ${right} = ${top}. Resultado: ${top}/${body}.`,
            },
            {
                show: "simplify",
                title: "Simplificar",
                text:
                    divisor > 1
                        ? `${top} e ${body} podem ser divididos por ${divisor}. ${top}/${body} = ${simpleTop}/${simpleBody}.`
                        : top === 0
                          ? "O resultado é zero."
                          : `${top}/${body} não dá para simplificar: essa é a resposta final.`,
            },
        ];
        return { error: null, a, b, c, d, op, left, right, body, top, simpleTop, simpleBody, divisor, steps };
    });

    protected readonly bfShow = computed(() => {
        const order = ["start", "left", "right", "body", "antennas", "simplify"];
        const current = this.butterfly().steps[this.bfStep()]?.show ?? "start";
        const reached = order.indexOf(current);
        return { left: reached >= 1, right: reached >= 2, body: reached >= 3, antennas: reached >= 4, simplify: reached >= 5, current };
    });

    protected setButterfly(field: "a" | "b" | "c" | "d", event: Event): void {
        const value = Number((event.target as HTMLInputElement).value);
        const target = { a: this.bfA, b: this.bfB, c: this.bfC, d: this.bfD }[field];
        target.set(value);
        this.bfStep.set(0);
    }

    protected setButterflyOp(op: ButterflyOperation): void {
        this.bfOp.set(op);
        this.bfStep.set(0);
    }
}
