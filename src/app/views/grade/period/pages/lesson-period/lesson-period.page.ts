import { AiButton } from "@aiandralves/ai-ui";
import { ChangeDetectionStrategy, Component, computed, inject, input } from "@angular/core";
import { subjectMeta } from "@core/pipes";
import { AiHeading, AppBackLink } from "@core/ui";
import { TpLesson, tpLessonMap } from "@domain/enums";
import { PeriodFacade } from "@infra/facades";

import { Quiz } from "../../components";
import { BeforeChristLesson, FractionLesson, GcdLesson, LengthPerimeterLesson, MixturesLesson, RomanNumeralLesson } from "../../lessons";

@Component({
    selector: "app-lesson-period",
    imports: [AiButton, AiHeading, AppBackLink, Quiz, FractionLesson, RomanNumeralLesson, BeforeChristLesson, MixturesLesson, GcdLesson, LengthPerimeterLesson],
    template: `
        @if (lesson(); as lesson) {
            <div class="main">
                <app-back-link [link]="back().link" [label]="back().label" />
                <div class="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <ai-heading class="min-w-0 md:flex-1" [icon]="icon()" [iconClass]="meta().tone.text" [title]="lesson.title" [description]="lesson.description" />
                    <ai-button icon="arrow-down" variant="outline" class="shrink-0 self-start whitespace-nowrap" (click)="scrollToQuiz()">Ir para as questões</ai-button>
                </div>

                @switch (lesson.id) {
                    @case (lessons.Fraction) {
                        <app-fraction-lesson />
                    }
                    @case (lessons.RomanNumeral) {
                        <app-roman-numeral-lesson />
                    }
                    @case (lessons.BeforeChrist) {
                        <app-before-christ-lesson />
                    }
                    @case (lessons.Mixtures) {
                        <app-mixtures-lesson />
                    }
                    @case (lessons.Gcd) {
                        <app-gcd-lesson />
                    }
                    @case (lessons.LengthPerimeter) {
                        <app-length-perimeter-lesson />
                    }
                }

                <h2 id="quiz" class="scroll-mt-4 font-title text-xl font-bold text-primary">{{ lesson.quiz.title }} · {{ lesson.quiz.questions.length }}</h2>
                <app-quiz [set]="lesson.quiz" />
            </div>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LessonPeriodPage {
    #facade = inject(PeriodFacade);

    readonly lessonId = input.required<TpLesson>();

    protected readonly lessons = TpLesson;
    protected readonly lesson = computed(() => this.#facade.period().lessons.find(item => item.id === this.lessonId()) ?? null);
    protected readonly meta = computed(() => subjectMeta(this.lesson()?.subject));
    protected readonly icon = computed(() => tpLessonMap.get(this.lessonId())?.icon ?? "lightbulb");
    protected readonly back = computed(() => {
        const lesson = this.lesson();
        const inPeriod = !!lesson && this.#facade.period().subjects.some(item => item.subject === lesson.subject);
        return inPeriod && lesson
            ? { link: `${this.#facade.basePath}/subject/${lesson.subject}`, label: this.meta().label }
            : { link: this.#facade.basePath, label: "Visão geral" };
    });

    protected scrollToQuiz(): void {
        document.getElementById("quiz")?.scrollIntoView({ behavior: "smooth" });
    }
}
