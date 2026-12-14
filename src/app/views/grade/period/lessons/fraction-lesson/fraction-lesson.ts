import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { AppCallout, FractionBar } from "@core/ui";
import { formatNumber, FRACTION_MAX, readFraction, simplifyFraction } from "@core/utils";

import { PageSection } from "../../components";

type Reading = { fraction: string; label: string };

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
    imports: [AppCallout, FractionBar, PageSection],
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
}
