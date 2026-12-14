import { AiButton } from "@aiandralves/ai-ui";
import { ChangeDetectionStrategy, Component, computed, inject, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { PriorityPipe, subjectMeta } from "@core/pipes";
import { AiHeading, AppBackLink } from "@core/ui";
import { TpSubject } from "@domain/enums";
import { PeriodFacade } from "@infra/facades";

import { PageSection, Quiz, StudyBlock } from "../../components";

@Component({
    selector: "app-study-period",
    imports: [AiButton, AiHeading, AppBackLink, PageSection, PriorityPipe, Quiz, RouterLink, StudyBlock],
    template: `
        @if (data(); as data) {
            @let study = data.topic.study!;
            @let priority = data.topic.priority | priority;
            <div class="main">
                <app-back-link [link]="subjectBase()" [label]="meta().label" />
                <div class="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <ai-heading
                        class="min-w-0 md:flex-1"
                        [icon]="meta().icon"
                        [iconClass]="meta().tone.text"
                        [title]="data.topic.title"
                        [description]="meta().label + ' · ' + data.topic.description"
                    />
                    <ai-button icon="arrow-down" variant="outline" class="shrink-0 self-start whitespace-nowrap" (click)="scrollToQuiz()">Ir para as questões</ai-button>
                </div>

                <app-page-section>
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="rounded-md px-2 py-1 text-[11px] font-extrabold uppercase" [class]="priority.classes">Prioridade {{ priority.label }}</span>
                        <span class="text-xs font-semibold text-muted-foreground">{{ study.blocks.length }} partes · {{ study.quiz.questions.length }} questões no final</span>
                    </div>
                    <p class="text-base leading-relaxed text-foreground sm:text-lg">{{ study.intro }}</p>
                </app-page-section>

                <app-page-section>
                    <div class="flex flex-col gap-6">
                        @for (block of study.blocks; track $index) {
                            <app-study-block [block]="block" [tone]="meta().tone" />
                        }
                    </div>
                </app-page-section>

                <h2 id="quiz" class="scroll-mt-4 font-title text-xl font-bold text-primary">Agora é com você · {{ study.quiz.questions.length }} questões</h2>
                <app-quiz [set]="study.quiz" />

                <nav class="flex flex-col gap-2 sm:flex-row sm:justify-between" aria-label="Outros tópicos">
                    @if (data.previous; as previous) {
                        <a
                            ai-button
                            variant="outline"
                            icon="arrow-left"
                            class="h-auto min-h-10 py-2 whitespace-normal"
                            [routerLink]="subjectBase() + '/topic/' + previous.study!.id"
                            >{{ previous.title }}</a
                        >
                    } @else {
                        <a ai-button variant="outline" icon="arrow-left" class="h-auto min-h-10 py-2 whitespace-normal" [routerLink]="subjectBase()"
                            >Voltar para {{ meta().label }}</a
                        >
                    }
                    @if (data.next; as next) {
                        <a ai-button icon="arrow-right" class="h-auto min-h-10 py-2 whitespace-normal" [routerLink]="subjectBase() + '/topic/' + next.study!.id"
                            >Próximo: {{ next.title }}</a
                        >
                    }
                </nav>
            </div>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudyPeriodPage {
    #facade = inject(PeriodFacade);

    readonly subjectId = input.required<TpSubject>();
    readonly topicId = input.required<string>();

    protected readonly meta = computed(() => subjectMeta(this.subjectId()));
    protected readonly subjectBase = computed(() => `${this.#facade.basePath}/subject/${this.subjectId()}`);
    protected readonly data = computed(() => {
        const subject = this.#facade.period().subjects.find(item => item.subject === this.subjectId());
        const topics = subject?.topics.filter(topic => topic.study) ?? [];
        const index = topics.findIndex(topic => topic.study?.id === this.topicId());
        if (index < 0) return null;
        return { topic: topics[index], previous: topics[index - 1] ?? null, next: topics[index + 1] ?? null };
    });

    protected scrollToQuiz(): void {
        document.getElementById("quiz")?.scrollIntoView({ behavior: "smooth" });
    }
}
