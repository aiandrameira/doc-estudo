import { AiButton } from "@aiandralves/ai-ui";
import { ChangeDetectionStrategy, Component, computed, inject, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { subjectMeta } from "@core/pipes";
import { AiHeading } from "@core/ui";
import { PeriodFacade } from "@infra/facades";

import { Quiz } from "../../components";

@Component({
    selector: "app-practice-set",
    imports: [AiButton, AiHeading, Quiz, RouterLink],
    template: `
        @if (data(); as data) {
            <div class="main">
                <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <ai-heading
                        [icon]="meta().icon"
                        [iconClass]="meta().tone.text"
                        [title]="meta().label + ' · ' + data.set.questions.length + ' questões'"
                        [description]="'Treino extra · ' + data.round.title"
                    />
                    <div class="flex gap-2">
                        <a ai-button variant="outline" icon="book-open" [routerLink]="base + '/subject/' + data.set.subject">Resumo</a>
                        <a ai-button variant="outline" icon="sparkling" [routerLink]="base + '/practice'" [queryParams]="{ round: data.round.id }">Rodadas</a>
                    </div>
                </div>
                <app-quiz [set]="data.set" />
            </div>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PracticeSetPage {
    #facade = inject(PeriodFacade);

    readonly roundId = input.required<string>();
    readonly setId = input.required<string>();

    protected readonly base = this.#facade.basePath;
    protected readonly data = computed(() => {
        const round = this.#facade.period().practices.find(item => item.id === this.roundId());
        const set = round?.sets.find(item => item.id === this.setId());
        return round && set ? { round, set } : null;
    });
    protected readonly meta = computed(() => subjectMeta(this.data()?.set.subject));
}
