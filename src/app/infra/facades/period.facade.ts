import { computed, inject, Injectable, signal } from "@angular/core";
import { daysBetween, lessonPath, todayIso } from "@core/utils";
import { TpSubject } from "@domain/enums";
import { OptionLetter, PeriodDto, QuestionSetDto } from "@domain/schemas";
import type { QuizStatus } from "@domain/types";
import { ContentService, ProgressService } from "@infra/services";
import { PERIOD_CONTEXT } from "@infra/tokens";

export type WrongAnswer = {
    setKey: string;
    source: string;
    questionId: string;
    prompt: string;
    picked: string | null;
    correct: string;
    explanation: string;
    subject: TpSubject | null;
};

@Injectable()
export class PeriodFacade {
    #context = inject(PERIOD_CONTEXT);
    #content = inject(ContentService);
    #progress = inject(ProgressService);

    readonly gradeId = this.#context.gradeId;
    readonly periodId = this.#context.periodId;
    readonly basePath = `/grade/${this.gradeId}/${this.periodId}`;
    readonly periodKey = `${this.gradeId}/${this.periodId}`;

    readonly period = signal<PeriodDto>(this._loadPeriod());

    readonly activities = computed(() => this.period().schedule.flatMap(day => day.activities.map(activity => ({ ...activity, day }))));
    readonly done = computed(() => new Set(this.#progressState().done[this.periodKey] ?? []));
    readonly doneCount = computed(() => this.activities().filter(activity => this.done().has(activity.id)).length);
    readonly schedulePercent = computed(() => {
        const total = this.activities().length;
        return total ? Math.round((this.doneCount() / total) * 100) : 0;
    });
    readonly nextActivity = computed(() => this.activities().find(activity => !this.done().has(activity.id)) ?? null);
    readonly daysUntilExam = computed(() => {
        const examDate = this.period().examDate;
        return examDate ? daysBetween(todayIso(), examDate) : null;
    });

    readonly #progressState = this.#progress.state;

    lessonPath(lesson: { id: string; subject: string }): string {
        return lessonPath(
            this.basePath,
            this.period().subjects.map(item => item.subject),
            lesson,
        );
    }

    setKey(setId: string): string {
        return `${this.periodKey}/${setId}`;
    }

    answers(set: QuestionSetDto): Record<string, OptionLetter> {
        return this.#progressState().answers[this.setKey(set.id)] ?? {};
    }

    isGraded(set: QuestionSetDto): boolean {
        return this.#progressState().graded[this.setKey(set.id)] ?? false;
    }

    status(set: QuestionSetDto): QuizStatus {
        const answers = this.answers(set);
        return {
            total: set.questions.length,
            answered: set.questions.filter(question => answers[question.id]).length,
            correct: set.questions.filter(question => answers[question.id] === question.answer).length,
            graded: this.isGraded(set),
        };
    }

    answer(set: QuestionSetDto, questionId: string, letter: OptionLetter): void {
        this.#progress.answer(this.setKey(set.id), questionId, letter);
    }

    grade(set: QuestionSetDto): void {
        this.#progress.grade(this.setKey(set.id));
    }

    reset(set: QuestionSetDto): void {
        this.#progress.reset(this.setKey(set.id));
    }

    toggleActivity(activityId: string, done: boolean): void {
        this.#progress.toggleDone(this.periodKey, activityId, done);
    }

    resetAll(): void {
        this.#progress.resetAll();
    }

    allSets(): { set: QuestionSetDto; source: string }[] {
        const period = this.period();
        return [
            ...period.subjects.map(subject => ({ set: subject.quiz, source: "Questionário" })),
            ...period.subjects.flatMap(subject => subject.topics.flatMap(topic => (topic.study ? [{ set: topic.study.quiz, source: `Estudo: ${topic.title}` }] : []))),
            ...period.lessons.map(lesson => ({ set: lesson.quiz, source: `Aula: ${lesson.title}` })),
            ...period.practices.flatMap(round => round.sets.map(set => ({ set, source: round.title }))),
            ...(period.exam ? [{ set: period.exam.quiz, source: "Simulado" }] : []),
        ];
    }

    readonly wrongAnswers = computed<WrongAnswer[]>(() => {
        const state = this.#progressState();
        return this.allSets().flatMap(({ set, source }) => {
            const key = this.setKey(set.id);
            if (!state.graded[key]) return [];
            const answers = state.answers[key] ?? {};
            return set.questions
                .map((question, index) => ({ question, index }))
                .filter(({ question }) => answers[question.id] !== question.answer)
                .map(({ question, index }) => {
                    const picked = answers[question.id];
                    const section = [...set.sections].reverse().find(item => item.start <= index);
                    return {
                        setKey: key,
                        source,
                        questionId: question.id,
                        prompt: question.prompt,
                        picked: picked ? `${picked}) ${question.options["ABCD".indexOf(picked)]}` : null,
                        correct: `${question.answer}) ${question.options["ABCD".indexOf(question.answer)]}`,
                        explanation: question.explanation,
                        subject: set.subject ?? section?.subject ?? null,
                    };
                });
        });
    });

    private _loadPeriod(): PeriodDto {
        const period = this.#content.snapshotPeriod(this.gradeId, this.periodId);
        if (!period) throw new Error(`Period not found: ${this.periodKey}`);
        return period;
    }
}
