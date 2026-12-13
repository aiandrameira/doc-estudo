import { AiButton } from "@aiandralves/ai-ui";
import { ChangeDetectionStrategy, Component, computed, input, output } from "@angular/core";

@Component({
    selector: "app-result-card",
    imports: [AiButton],
    template: `
        <section class="flex flex-col items-center gap-2 rounded-2xl border border-border bg-background p-6 text-center">
            <span class="text-xs font-bold uppercase tracking-wider text-muted-foreground">Resultado</span>
            <p class="font-title text-5xl font-bold text-primary">{{ correct() }}/{{ total() }}</p>
            <p class="text-sm font-bold text-muted-foreground">{{ percent() }}% de acertos</p>
            <p class="max-w-md text-base text-primary">{{ message() }}</p>
            <div class="mt-2 flex flex-wrap justify-center gap-2">
                <ai-button icon="error-warning" (click)="review.emit()">Revisar erros</ai-button>
                <ai-button variant="outline" icon="refresh" (click)="retry.emit()">Refazer</ai-button>
            </div>
        </section>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResultCard {
    readonly correct = input.required<number>();
    readonly total = input.required<number>();

    readonly review = output<void>();
    readonly retry = output<void>();

    protected readonly percent = computed(() => (this.total() ? Math.round((this.correct() / this.total()) * 100) : 0));
    protected readonly message = computed(() => {
        const percent = this.percent();
        if (percent >= 70) return "Ótimo resultado! Continue revisando os erros para fixar.";
        if (percent >= 50) return "Bom caminho. Revise os erros e releia o resumo dos pontos fracos.";
        return "Vale reler o resumo e refazer com calma. Errar no treino ajuda a acertar na prova.";
    });
}
