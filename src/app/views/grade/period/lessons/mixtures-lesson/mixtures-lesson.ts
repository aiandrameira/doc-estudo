import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { AppCallout } from "@core/ui";

import { PageSection } from "../../components";

type MixtureType = "homogeneous" | "heterogeneous";

/** Camada desenhada no copo, de baixo para cima. `dots` desenha grãos (areia, ferro, gelo). */
type GlassLayer = { label: string; color: string; size: number; dots?: string };

type Glass = { title: string; layers: GlassLayer[]; phases: number; type: MixtureType | "pure"; note: string };

type Challenge = { name: string; answer: MixtureType; why: string };

const WATER = "bg-sky-300/70 dark:bg-sky-500/40";

@Component({
    selector: "app-mixtures-lesson",
    imports: [AppCallout, PageSection],
    templateUrl: "./mixtures-lesson.html",
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MixturesLesson {
    /** Exemplos desenhados: cada faixa é uma fase. */
    protected readonly glasses: Glass[] = [
        {
            title: "Água + sal dissolvido",
            layers: [{ label: "água com sal", color: WATER, size: 70 }],
            phases: 1,
            type: "homogeneous",
            note: "O sal some na água. Parece uma coisa só.",
        },
        {
            title: "Água + óleo",
            layers: [
                { label: "água", color: WATER, size: 45 },
                { label: "óleo", color: "bg-amber-300 dark:bg-amber-500/70", size: 25 },
            ],
            phases: 2,
            type: "heterogeneous",
            note: "O óleo fica por cima. Dá para ver a divisão.",
        },
        {
            title: "Água + óleo + areia",
            layers: [
                { label: "areia", color: "bg-yellow-700/60 dark:bg-yellow-700/80", size: 18, dots: "bg-yellow-900/60" },
                { label: "água", color: WATER, size: 32 },
                { label: "óleo", color: "bg-amber-300 dark:bg-amber-500/70", size: 20 },
            ],
            phases: 3,
            type: "heterogeneous",
            note: "Três partes diferentes, três fases.",
        },
        {
            title: "Água + gelo",
            layers: [
                { label: "água", color: WATER, size: 50 },
                { label: "gelo", color: "bg-white/90 dark:bg-slate-200/70", size: 20, dots: "bg-sky-200" },
            ],
            phases: 2,
            type: "pure",
            note: "Pegadinha: é uma substância só (água), mas em duas fases.",
        },
    ];

    protected readonly typeLabel: Record<Glass["type"], { label: string; classes: string }> = {
        homogeneous: { label: "Homogênea", classes: "bg-emerald-500/15 text-emerald-800 dark:text-emerald-200" },
        heterogeneous: { label: "Heterogênea", classes: "bg-orange-500/15 text-orange-800 dark:text-orange-200" },
        pure: { label: "Substância pura", classes: "bg-sky-500/15 text-sky-800 dark:text-sky-200" },
    };

    protected readonly traps = [
        { title: "Leite e sangue", text: "A olho nu parecem uma coisa só, mas no microscópio aparecem partes diferentes. São misturas heterogêneas." },
        { title: "Sal demais na água", text: "Enquanto todo o sal dissolve, é homogênea. Se sobrar sal no fundo, passa a ter 2 fases: heterogênea." },
        { title: "Ar", text: "Ar limpo e filtrado é homogêneo. Ar com fumaça ou poeira é heterogêneo." },
        { title: "Água e gelo", text: "Tem 2 fases, mas não é mistura: é a mesma substância (água) no estado sólido e no líquido." },
        { title: "Ser líquido não decide", text: "Água e óleo são dois líquidos e formam mistura heterogênea. O que decide é ver ou não partes diferentes." },
    ];

    protected readonly separation = [
        { mixture: "Água + areia", type: "Heterogênea", method: "Filtração ou decantação" },
        { mixture: "Água + óleo", type: "Heterogênea", method: "Funil de decantação" },
        { mixture: "Areia + limalha de ferro", type: "Heterogênea", method: "Imantação (ímã)" },
        { mixture: "Feijão + pedrinhas", type: "Heterogênea", method: "Catação" },
        { mixture: "Água + sal dissolvido (quero o sal)", type: "Homogênea", method: "Evaporação" },
        { mixture: "Água + sal dissolvido (quero a água)", type: "Homogênea", method: "Destilação" },
    ];

    /** Jogo: classificar misturas do dia a dia. */
    protected readonly challenges: Challenge[] = [
        { name: "Água com açúcar dissolvido", answer: "homogeneous", why: "O açúcar dissolve: uma fase só." },
        { name: "Água com areia", answer: "heterogeneous", why: "A areia fica visível no fundo: 2 fases." },
        { name: "Álcool com água", answer: "homogeneous", why: "Os dois se misturam totalmente: uma fase só." },
        { name: "Água com óleo", answer: "heterogeneous", why: "O óleo fica por cima: 2 fases." },
        { name: "Granito", answer: "heterogeneous", why: "Dá para ver os pontinhos de quartzo, feldspato e mica: 3 fases." },
        { name: "Ar filtrado", answer: "homogeneous", why: "Mistura de gases sem partículas visíveis: uma fase." },
        { name: "Salada de frutas", answer: "heterogeneous", why: "Cada fruta aparece separada." },
        { name: "Vinagre", answer: "homogeneous", why: "Ácido acético dissolvido em água: parece uma coisa só." },
        { name: "Leite", answer: "heterogeneous", why: "No microscópio aparecem gotinhas de gordura." },
        { name: "Café coado", answer: "homogeneous", why: "Depois de coado, fica com aspecto uniforme." },
        { name: "Água com terra", answer: "heterogeneous", why: "A terra fica em suspensão e vai para o fundo." },
        { name: "Água do mar filtrada", answer: "homogeneous", why: "Os sais estão dissolvidos: uma fase só." },
    ];

    protected readonly choices = signal<Record<number, MixtureType>>({});
    protected readonly answered = computed(() => Object.keys(this.choices()).length);
    protected readonly score = computed(() => Object.entries(this.choices()).filter(([index, choice]) => this.challenges[Number(index)].answer === choice).length);
    protected readonly finished = computed(() => this.answered() === this.challenges.length);

    protected choose(index: number, choice: MixtureType): void {
        if (this.choices()[index]) return;
        this.choices.update(current => ({ ...current, [index]: choice }));
    }

    protected resetGame(): void {
        this.choices.set({});
    }

    protected dotsOf(layer: GlassLayer): number[] {
        return layer.dots ? Array.from({ length: 10 }, (_, index) => index) : [];
    }
}
