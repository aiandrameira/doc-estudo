import { AiButton } from "@aiandralves/ai-ui";
import { ChangeDetectionStrategy, Component, computed, inject, input } from "@angular/core";
import { subjectMeta } from "@core/pipes";
import { AiHeading, AppBackLink } from "@core/ui";
import { TpSubject, tpLessonMap } from "@domain/enums";
import { PeriodFacade } from "@infra/facades";

import { PageSection, Quiz, SubjectCard, TopicList } from "../../components";

@Component({
    selector: "app-subject-period",
    imports: [AiButton, AiHeading, AppBackLink, PageSection, Quiz, SubjectCard, TopicList],
    template: `
        @if (content(); as content) {
            <div class="main">
                <app-back-link [link]="base" label="Visão geral" />
                <div class="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <ai-heading class="min-w-0 md:flex-1" [icon]="meta().icon" [iconClass]="meta().tone.text" [title]="meta().label" [description]="content.summary" />
                    <ai-button icon="arrow-down" variant="outline" class="shrink-0 self-start whitespace-nowrap" (click)="scrollToQuiz()">Ir para as questões</ai-button>
                </div>

                @if (lessons().length) {
                    <app-page-section title="Aulas interativas">
                        <p class="text-sm text-muted-foreground">Explicação passo a passo, com atividades interativas e questões no final.</p>
                        <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            @for (item of lessons(); track item.lesson.id) {
                                <app-subject-card
                                    [subject]="item.lesson.subject"
                                    [icon]="item.icon"
                                    [title]="item.lesson.title"
                                    [status]="item.status"
                                    [description]="item.lesson.quiz.questions.length + ' questões'"
                                    [link]="facade.lessonPath(item.lesson)"
                                />
                            }
                        </div>
                    </app-page-section>
                }

                <app-page-section title="Conteúdos">
                    @if (studyCount()) {
                        <p class="text-sm text-muted-foreground">
                            Toque em <strong>Estudar</strong> para ler a explicação com exemplos e fazer as questões do tópico. Alguns tópicos também têm uma
                            <strong>Aula interativa</strong>.
                        </p>
                    }
                    <app-topic-list [topics]="content.topics" [subjectPath]="subjectPath()" />
                </app-page-section>

                <h2 id="quiz" class="scroll-mt-4 font-title text-xl font-bold text-primary">{{ content.quiz.title }} · {{ content.quiz.questions.length }} questões</h2>
                <app-quiz [set]="content.quiz" />
            </div>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SubjectPeriodPage {
    protected readonly facade = inject(PeriodFacade);

    readonly subjectId = input.required<TpSubject>();

    protected readonly content = computed(() => this.facade.period().subjects.find(item => item.subject === this.subjectId()) ?? null);
    protected readonly meta = computed(() => subjectMeta(this.subjectId()));
    protected readonly subjectPath = computed(() => `${this.facade.basePath}/subject/${this.subjectId()}`);
    protected readonly base = this.facade.basePath;
    protected readonly lessons = computed(() =>
        this.facade
            .period()
            .lessons.filter(lesson => lesson.subject === this.subjectId() && !this.content()?.topics.some(topic => topic.lesson === lesson.id))
            .map(lesson => ({ lesson, icon: tpLessonMap.get(lesson.id)?.icon, status: this.facade.status(lesson.quiz) })),
    );
    protected readonly studyCount = computed(() => this.content()?.topics.filter(topic => topic.study || topic.lesson).length ?? 0);

    protected scrollToQuiz(): void {
        document.getElementById("quiz")?.scrollIntoView({ behavior: "smooth" });
    }
}
