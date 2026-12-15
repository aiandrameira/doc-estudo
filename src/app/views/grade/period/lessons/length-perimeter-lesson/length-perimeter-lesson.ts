import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { AppCallout, AppStepPlayer } from "@core/ui";
import { formatNumber } from "@core/utils";

import { PageSection } from "../../components";

/** Unidades de comprimento, da maior para a menor: cada degrau vale 10 vezes o de baixo. */
const UNITS = [
    { id: "km", name: "quilômetro" },
    { id: "hm", name: "hectômetro" },
    { id: "dam", name: "decâmetro" },
    { id: "m", name: "metro" },
    { id: "dm", name: "decímetro" },
    { id: "cm", name: "centímetro" },
    { id: "mm", name: "milímetro" },
] as const;

type UnitId = (typeof UNITS)[number]["id"];

/** Lado de uma figura: de onde a onde vai no desenho e quanto mede. */
type Side = { x1: number; y1: number; x2: number; y2: number; size: number; label: string; lx: number; ly: number };

type Shape = { id: string; name: string; unit: string; sides: Side[]; note: string };

const side = (x1: number, y1: number, x2: number, y2: number, size: number, lx: number, ly: number, unit = "cm"): Side => ({
    x1,
    y1,
    x2,
    y2,
    size,
    label: `${formatNumber(size)} ${unit}`,
    lx,
    ly,
});

const SHAPES: Shape[] = [
    {
        id: "rectangle",
        name: "Retângulo",
        unit: "cm",
        note: "No retângulo, os lados de frente são iguais: 8 + 5 + 8 + 5.",
        sides: [side(60, 40, 300, 40, 8, 180, 28), side(300, 40, 300, 190, 5, 326, 120), side(300, 190, 60, 190, 8, 180, 214), side(60, 190, 60, 40, 5, 34, 120)],
    },
    {
        id: "square",
        name: "Quadrado",
        unit: "cm",
        note: "No quadrado, os 4 lados são iguais: dá para fazer 4 × 6.",
        sides: [side(105, 30, 255, 30, 6, 180, 20), side(255, 30, 255, 180, 6, 282, 110), side(255, 180, 105, 180, 6, 180, 204), side(105, 180, 105, 30, 6, 78, 110)],
    },
    {
        id: "triangle",
        name: "Triângulo",
        unit: "cm",
        note: "Some os 3 lados, mesmo que dois sejam iguais.",
        sides: [side(80, 190, 180, 30, 6, 112, 104), side(180, 30, 280, 190, 6, 250, 104), side(280, 190, 80, 190, 8, 180, 214)],
    },
    {
        id: "l-shape",
        name: "Figura em L",
        unit: "m",
        note: "Na figura em L há 6 lados. Os que não estão escritos se descobrem pelos lados de frente: 12 − 5 = 7 e 8 − 3 = 5.",
        sides: [
            side(50, 30, 125, 30, 5, 88, 20, "m"),
            side(125, 30, 125, 75, 3, 145, 58, "m"),
            side(125, 75, 230, 75, 7, 178, 66, "m"),
            side(230, 75, 230, 150, 5, 252, 116, "m"),
            side(230, 150, 50, 150, 12, 140, 174, "m"),
            side(50, 150, 50, 30, 8, 26, 94, "m"),
        ],
    },
];

@Component({
    selector: "app-length-perimeter-lesson",
    imports: [AppCallout, AppStepPlayer, PageSection],
    templateUrl: "./length-perimeter-lesson.html",
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LengthPerimeterLesson {
    protected readonly units = UNITS;
    protected readonly formatNumber = formatNumber;

    // ── Conversor ──────────────────────────────────────────────────────
    protected readonly value = signal(2.5);
    protected readonly from = signal<UnitId>("km");
    protected readonly to = signal<UnitId>("m");

    protected readonly conversion = computed(() => {
        const value = this.value();
        if (!Number.isFinite(value) || value < 0 || value > 1_000_000) return null;
        const fromIndex = UNITS.findIndex(unit => unit.id === this.from());
        const toIndex = UNITS.findIndex(unit => unit.id === this.to());
        const steps = toIndex - fromIndex;
        const factor = 10 ** Math.abs(steps);
        const result = Number((steps >= 0 ? value * factor : value / factor).toFixed(6));
        const direction = steps > 0 ? "down" : steps < 0 ? "up" : "same";
        const operation = steps === 0 ? "" : `${steps > 0 ? "×" : "÷"} ${factor.toLocaleString("pt-BR")}`;
        return { value, result, steps: Math.abs(steps), direction, operation, fromIndex, toIndex };
    });

    protected inRange(index: number): boolean {
        const conversion = this.conversion();
        if (!conversion) return false;
        const [start, end] = [Math.min(conversion.fromIndex, conversion.toIndex), Math.max(conversion.fromIndex, conversion.toIndex)];
        return index >= start && index <= end;
    }

    protected setValue(event: Event): void {
        this.value.set(Number((event.target as HTMLInputElement).value.replace(",", ".")));
    }

    protected setFrom(event: Event): void {
        this.from.set((event.target as HTMLSelectElement).value as UnitId);
    }

    protected setTo(event: Event): void {
        this.to.set((event.target as HTMLSelectElement).value as UnitId);
    }

    protected swap(): void {
        const [from, to] = [this.from(), this.to()];
        this.from.set(to);
        this.to.set(from);
    }

    // ── Perímetro animado ──────────────────────────────────────────────
    protected readonly shapes = SHAPES;
    protected readonly shapeId = signal(SHAPES[0].id);
    protected readonly shapeStep = signal(0);
    protected readonly shape = computed(() => SHAPES.find(item => item.id === this.shapeId()) ?? SHAPES[0]);
    /** Passos: 0 = figura; 1..n = soma lado a lado; n + 1 = resultado. */
    protected readonly shapeSteps = computed(() => this.shape().sides.length + 2);
    protected readonly partial = computed(() =>
        this.shape()
            .sides.slice(0, Math.min(this.shapeStep(), this.shape().sides.length))
            .reduce((sum, item) => sum + item.size, 0),
    );
    protected readonly total = computed(() => this.shape().sides.reduce((sum, item) => sum + item.size, 0));
    protected readonly shapeText = computed(() => {
        const shape = this.shape();
        const step = this.shapeStep();
        if (step === 0) return `Este é um ${shape.name.toLowerCase()}. Perímetro é a medida do contorno: vamos andar em volta da figura somando cada lado.`;
        if (step <= shape.sides.length) {
            const current = shape.sides[step - 1];
            const sums = shape.sides.slice(0, step).map(item => formatNumber(item.size));
            return `Lado ${step}: ${current.label}. Somando até aqui: ${sums.join(" + ")} = ${formatNumber(this.partial())} ${shape.unit}.`;
        }
        return `Perímetro = ${shape.sides.map(item => formatNumber(item.size)).join(" + ")} = ${formatNumber(this.total())} ${shape.unit}. ${shape.note}`;
    });

    protected chooseShape(id: string): void {
        this.shapeId.set(id);
        this.shapeStep.set(0);
    }

    // ── Calculadora do terreno ─────────────────────────────────────────
    protected readonly lotLength = signal(20);
    protected readonly lotWidth = signal(12);
    protected readonly gate = signal(3);
    protected readonly rounds = signal(1);

    protected readonly lot = computed(() => {
        const [length, width, gate, rounds] = [this.lotLength(), this.lotWidth(), this.gate(), this.rounds()];
        const valid = [length, width].every(value => value > 0 && value <= 500) && gate >= 0 && gate < length && Number.isInteger(rounds) && rounds >= 1 && rounds <= 10;
        if (!valid) return null;
        const perimeter = 2 * (length + width);
        const fence = perimeter - gate;
        const wire = fence * rounds;
        // Desenho proporcional dentro de 300 × 160.
        const scale = Math.min(300 / length, 160 / width);
        return { length, width, gate, rounds, perimeter, fence, wire, area: length * width, w: length * scale, h: width * scale, gatePx: gate * scale };
    });

    protected setLot(field: "length" | "width" | "gate" | "rounds", event: Event): void {
        const value = Number((event.target as HTMLInputElement).value.replace(",", "."));
        ({ length: this.lotLength, width: this.lotWidth, gate: this.gate, rounds: this.rounds })[field].set(value);
    }
}
