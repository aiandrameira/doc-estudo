import { ChangeDetectionStrategy, Component, computed, input } from "@angular/core";

export type CalloutTone = "tip" | "warning" | "remember" | "success" | "danger";

const TONES: Record<CalloutTone, { icon: string; label: string; classes: string }> = {
    tip: { icon: "ri-lightbulb-flash-line", label: "Dica", classes: "border-amber-500/40 bg-amber-500/10 text-amber-900 dark:text-amber-100" },
    warning: { icon: "ri-error-warning-line", label: "Cuidado", classes: "border-red-500/40 bg-red-500/10 text-red-900 dark:text-red-100" },
    remember: { icon: "ri-bookmark-3-line", label: "Para lembrar", classes: "border-sky-500/40 bg-sky-500/10 text-sky-900 dark:text-sky-100" },
    success: { icon: "ri-checkbox-circle-line", label: "Resposta", classes: "border-emerald-500/40 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100" },
    danger: { icon: "ri-close-circle-line", label: "Atenção", classes: "border-red-500/40 bg-red-500/10 text-red-900 dark:text-red-100" },
};

/** Caixa de destaque com ícone, título e texto: dicas, cuidados, respostas e explicações. */
@Component({
    selector: "app-callout",
    template: `
        <div class="flex gap-3 rounded-xl border p-3.5" [class]="config().classes" [attr.role]="role()">
            <i class="shrink-0 text-xl leading-none" [class]="icon() || config().icon" aria-hidden="true"></i>
            <div class="flex min-w-0 flex-col gap-0.5 text-sm sm:text-base">
                <strong class="leading-snug">{{ title() || config().label }}</strong>
                <div class="leading-relaxed"><ng-content /></div>
            </div>
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: "block" },
})
export class AppCallout {
    readonly tone = input<CalloutTone>("tip");
    readonly title = input<string | undefined>(undefined);
    /** Classe do ícone remixicon, ex.: `ri-star-line`. */
    readonly icon = input<string | undefined>(undefined);
    readonly role = input<string | null>(null);

    protected readonly config = computed(() => TONES[this.tone()]);
}
