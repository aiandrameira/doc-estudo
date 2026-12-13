import { AiProgressBar } from "@aiandralves/ai-ui";
import { ChangeDetectionStrategy, Component, computed, input, output } from "@angular/core";
import { formatShortDate } from "@core/utils";
import { ScheduleDayDto } from "@domain/schemas";

@Component({
    selector: "app-schedule-day",
    imports: [AiProgressBar],
    template: `
        <section class="flex flex-col gap-3 rounded-2xl border border-border bg-background p-4 sm:p-5">
            <header class="flex items-start justify-between gap-3">
                <div class="flex flex-col">
                    <h2 class="font-title text-lg font-bold text-primary">{{ day().title }} · {{ date() }}</h2>
                    <span class="text-sm text-muted-foreground">{{ day().focus }}</span>
                </div>
                <span class="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">{{ doneCount() }}/{{ day().activities.length }}</span>
            </header>
            <ai-progress-bar [progress]="percent()" size="sm" />
            <ul class="flex flex-col gap-2">
                @for (activity of day().activities; track activity.id) {
                    <li>
                        <label
                            class="flex cursor-pointer items-start gap-3 rounded-xl border border-border px-3.5 py-3 transition hover:bg-muted/60 has-[:checked]:bg-emerald-500/5"
                        >
                            <input
                                type="checkbox"
                                class="mt-0.5 h-5 w-5 shrink-0 accent-emerald-600"
                                [checked]="done().has(activity.id)"
                                (change)="onToggle(activity.id, $event)"
                            />
                            <span class="flex flex-col">
                                @if (activity.time) {
                                    <span class="text-xs font-bold text-muted-foreground">{{ activity.time }}</span>
                                }
                                <span class="text-primary" [class.line-through]="done().has(activity.id)" [class.opacity-60]="done().has(activity.id)">{{ activity.text }}</span>
                            </span>
                        </label>
                    </li>
                }
            </ul>
        </section>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScheduleDay {
    readonly day = input.required<ScheduleDayDto>();
    readonly done = input.required<Set<string>>();

    readonly toggled = output<{ id: string; done: boolean }>();

    protected readonly date = computed(() => formatShortDate(this.day().date));
    protected readonly doneCount = computed(() => this.day().activities.filter(activity => this.done().has(activity.id)).length);
    protected readonly percent = computed(() => Math.round((this.doneCount() / this.day().activities.length) * 100));

    protected onToggle(id: string, event: Event): void {
        this.toggled.emit({ id, done: (event.target as HTMLInputElement).checked });
    }
}
