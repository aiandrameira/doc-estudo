import { AiIcon, AiProgressBar } from "@aiandralves/ai-ui";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { AiHeading } from "@core/ui";
import { HomeFacade } from "@infra/facades";

@Component({
    selector: "app-home",
    imports: [AiHeading, AiIcon, AiProgressBar, RouterLink],
    template: `
        <div class="main">
            <ai-heading icon="graduation-cap" title="Doc Estudo" description="Conteúdos, questionários e simulados organizados por ano e período." />

            @for (grade of facade.grades; track grade.id) {
                <section class="flex flex-col gap-3">
                    <h2 class="flex items-center gap-3 font-title text-lg font-bold text-primary">
                        {{ grade.title }}
                        <span class="text-sm font-semibold text-muted-foreground">{{ grade.description }}</span>
                        <span class="h-px flex-1 bg-border"></span>
                    </h2>
                    <div class="grid gap-3 md:grid-cols-2">
                        @for (period of facade.periods(); track period.link) {
                            @if (period.gradeTitle === grade.title) {
                                <a
                                    [routerLink]="period.link"
                                    class="flex flex-col gap-3 rounded-2xl border border-border bg-background p-5 transition hover:border-primary/40 hover:shadow-sm"
                                >
                                    <div class="flex items-center justify-between gap-2">
                                        <span class="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">{{ period.type }} · {{ period.dates }}</span>
                                        @if (period.countdown) {
                                            <span class="flex items-center gap-1 text-xs font-bold text-muted-foreground">
                                                <ai-icon icon="calendar-event" size="sm" />
                                                {{ period.countdown }}
                                            </span>
                                        }
                                    </div>
                                    <h3 class="font-title text-xl font-bold text-primary">{{ period.title }}</h3>
                                    <p class="text-sm text-muted-foreground">{{ period.description }}</p>
                                    <div class="flex flex-col gap-1.5">
                                        <span class="text-xs font-bold text-muted-foreground">Cronograma {{ period.percent }}% · {{ period.questions }} questões</span>
                                        <ai-progress-bar [progress]="period.percent" size="sm" />
                                    </div>
                                </a>
                            }
                        }
                    </div>
                </section>
            }
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
    protected readonly facade = inject(HomeFacade);
}
