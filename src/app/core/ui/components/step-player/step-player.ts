import { ChangeDetectionStrategy, Component, computed, DestroyRef, effect, inject, input, model, signal } from "@angular/core";

/**
 * Player de passos, como um vídeo: ▶ toca os passos sozinho, ⏸ pausa, ‹ › voltam e avançam.
 * O conteúdo de cada passo vem de quem usa, pelo `index`.
 */
@Component({
    selector: "app-step-player",
    template: `
        <div class="flex flex-col gap-3 rounded-2xl border border-border bg-background p-3 sm:p-4">
            <div class="min-h-40" aria-live="polite"><ng-content /></div>

            <div class="flex items-center gap-1" aria-hidden="true">
                @for (step of dots(); track step) {
                    <span class="h-1.5 flex-1 rounded-full transition-colors" [class]="step <= index() ? 'bg-primary' : 'bg-border'"></span>
                }
            </div>

            <div class="flex items-center justify-between gap-2">
                <button type="button" [class]="buttonClass" [disabled]="index() === 0" aria-label="Passo anterior" (click)="go(index() - 1)">
                    <i class="ri-skip-back-line text-lg" aria-hidden="true"></i>
                </button>
                <button type="button" [class]="playClass" (click)="toggle()">
                    <i class="text-xl" [class]="playing() ? 'ri-pause-fill' : finished() ? 'ri-replay-line' : 'ri-play-fill'" aria-hidden="true"></i>
                    {{ playing() ? "Pausar" : finished() ? "Ver de novo" : "Play" }}
                </button>
                <button type="button" [class]="buttonClass" [disabled]="finished()" aria-label="Próximo passo" (click)="go(index() + 1)">
                    <i class="ri-skip-forward-line text-lg" aria-hidden="true"></i>
                </button>
            </div>
            <p class="text-center text-xs font-semibold text-muted-foreground">Passo {{ index() + 1 }} de {{ count() }}</p>
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: "block" },
})
export class AppStepPlayer {
    readonly count = input.required<number>();
    readonly index = model(0);
    /** Tempo de cada passo no modo play, em milissegundos. */
    readonly interval = input(3200);

    protected readonly playing = signal(false);
    protected readonly finished = computed(() => this.index() >= this.count() - 1);
    protected readonly dots = computed(() => Array.from({ length: this.count() }, (_, step) => step));

    protected readonly buttonClass =
        "flex h-11 w-11 items-center justify-center rounded-full border border-border text-primary transition-colors hover:bg-primary/10 disabled:opacity-40";
    protected readonly playClass =
        "flex h-11 min-w-32 items-center justify-center gap-1.5 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90";

    #timer: ReturnType<typeof setInterval> | null = null;

    constructor() {
        inject(DestroyRef).onDestroy(() => this.#stop());
        // Se o conteúdo mudar (ex.: outros números), volta ao começo.
        effect(() => {
            this.count();
            this.#stop();
            this.playing.set(false);
        });
    }

    protected toggle(): void {
        if (this.playing()) {
            this.#stop();
            this.playing.set(false);
            return;
        }
        if (this.finished()) this.index.set(0);
        this.playing.set(true);
        this.#timer = setInterval(() => {
            if (this.finished()) {
                this.#stop();
                this.playing.set(false);
                return;
            }
            this.index.update(value => value + 1);
        }, this.interval());
    }

    protected go(step: number): void {
        this.#stop();
        this.playing.set(false);
        this.index.set(Math.max(0, Math.min(this.count() - 1, step)));
    }

    #stop(): void {
        if (this.#timer) clearInterval(this.#timer);
        this.#timer = null;
    }
}
