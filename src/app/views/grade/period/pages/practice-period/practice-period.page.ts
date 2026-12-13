import { ChangeDetectionStrategy, Component, computed, inject } from "@angular/core";
import { AiHeading } from "@core/ui";
import { PeriodFacade } from "@infra/facades";

import { SubjectCard } from "../../components";

@Component({
    selector: "app-practice-period",
    imports: [AiHeading, SubjectCard],
    template: `
        <div class="main">
            <ai-heading
                icon="sparkling"
                iconClass="text-amber-600"
                title="Treino extra"
                description="Rodadas de questões novas. As matérias marcadas como reforço têm mais questões, e cada resposta vem com explicação."
            />
            @for (round of rounds(); track round.round.id) {
                <section class="flex flex-col gap-3">
                    <h2 class="flex items-center gap-3 font-title text-lg font-bold text-primary">
                        {{ round.round.title }}
                        <span class="text-sm font-semibold text-muted-foreground">{{ round.total }} questões</span>
                        @if (round.round.isNew) {
                            <span class="rounded-full bg-amber-500 px-2.5 py-0.5 text-xs font-bold text-white">nova</span>
                        }
                        <span class="h-px flex-1 bg-border"></span>
                    </h2>
                    <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        @for (set of round.sets; track set.set.id) {
                            <app-subject-card
                                [subject]="set.set.subject"
                                [status]="set.status"
                                [description]="set.set.questions.length + ' questões' + (set.set.isReinforcement ? ' · reforço' : '')"
                                [link]="base + '/practice/' + round.round.id + '/' + set.set.subject"
                            />
                        }
                    </div>
                </section>
            }
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PracticePeriodPage {
    #facade = inject(PeriodFacade);

    protected readonly base = this.#facade.basePath;
    protected readonly rounds = computed(() =>
        this.#facade.period().practices.map(round => ({
            round,
            total: round.sets.reduce((sum, set) => sum + set.questions.length, 0),
            sets: round.sets.map(set => ({ set, status: this.#facade.status(set) })),
        })),
    );
}
