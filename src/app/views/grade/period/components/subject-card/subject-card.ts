import { AiIcon, AiIconType, AiProgressBar } from "@aiandralves/ai-ui";
import { ChangeDetectionStrategy, Component, computed, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { subjectMeta } from "@core/pipes";
import { TpSubject } from "@domain/enums";
import type { QuizStatus } from "@domain/types";

@Component({
    selector: "app-subject-card",
    imports: [AiIcon, AiProgressBar, RouterLink],
    template: `
        <a [routerLink]="link()" class="group flex h-full flex-col gap-3 rounded-2xl border border-border bg-background p-4 transition hover:border-primary/40 hover:shadow-sm">
            <div class="flex items-center justify-between gap-2">
                <span class="flex h-10 w-10 items-center justify-center rounded-xl" [class]="meta().tone.soft + ' ' + meta().tone.text">
                    <ai-icon [icon]="icon() ?? meta().icon" size="sm" />
                </span>
                <span class="rounded-full px-2.5 py-1 text-xs font-bold" [class]="meta().tone.soft + ' ' + meta().tone.text">{{ badge() }}</span>
            </div>
            <div class="flex flex-col gap-0.5">
                <h3 class="font-title text-base font-bold text-primary">{{ title() ?? meta().label }}</h3>
                @if (description()) {
                    <p class="text-sm text-muted-foreground">{{ description() }}</p>
                }
            </div>
            <ai-progress-bar class="mt-auto" [progress]="percent()" size="sm" />
        </a>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SubjectCard {
    readonly subject = input<TpSubject | undefined>(undefined);
    readonly status = input.required<QuizStatus>();
    readonly link = input.required<string>();
    readonly title = input<string | undefined>(undefined);
    readonly description = input<string>("");
    readonly icon = input<AiIconType | undefined>(undefined);

    protected readonly meta = computed(() => subjectMeta(this.subject()));
    protected readonly percent = computed(() => {
        const { answered, correct, total, graded } = this.status();
        if (!total) return 0;
        return Math.round(((graded ? correct : answered) / total) * 100);
    });
    protected readonly badge = computed(() => {
        const { answered, correct, total, graded } = this.status();
        if (graded) return `${correct}/${total} acertos`;
        if (answered) return `${answered}/${total} respondidas`;
        return "Não iniciado";
    });
}
