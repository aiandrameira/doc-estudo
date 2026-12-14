import { AiButton } from "@aiandralves/ai-ui";
import { ChangeDetectionStrategy, Component, computed, inject, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { subjectMeta } from "@core/pipes";
import { AiHeading, AppBackLink } from "@core/ui";
import { PeriodFacade } from "@infra/facades";

import { Quiz } from "../../components";

@Component({
    selector: "app-practice-set",
    imports: [AiButton, AiHeading, AppBackLink, Quiz, RouterLink],
    template: `
        @if (data(); as data) {
            <div class="main">
                <app-back-link [link]="base + '/practice'" label="Treino extra" [queryParams]="{ round: data.round.id }" />
                <div class="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <ai-heading
                        class="min-w-0 md:flex-1"
                        [icon]="meta().icon"
                        [iconClass]="meta().tone.text"
                        [title]="meta().label + ' · ' + data.set.questions.length + ' questões'"
                        [description]="'Treino extra · ' + data.round.title"
                    />
                    <div class="flex shrink-0 flex-wrap gap-2 whitespace-nowrap">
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
