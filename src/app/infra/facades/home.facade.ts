import { computed, inject, Injectable } from "@angular/core";
import { countdownLabel, daysBetween, formatShortDate, todayIso } from "@core/utils";
import { TpPeriod, tpPeriodMap } from "@domain/enums";
import { ContentService, ProgressService } from "@infra/services";

export type PeriodSummary = {
    gradeTitle: string;
    title: string;
    description: string;
    type: string;
    dates: string;
    countdown: string;
    link: string;
    percent: number;
    questions: number;
};

@Injectable({ providedIn: "root" })
export class HomeFacade {
    #content = inject(ContentService);
    #progress = inject(ProgressService);

    readonly grades = this.#content.snapshotGrades();

    readonly periods = computed<PeriodSummary[]>(() => {
        const state = this.#progress.state();
        return this.grades.flatMap(grade =>
            grade.periods.map(period => {
                const activities = period.schedule.flatMap(day => day.activities);
                const done = new Set(state.done[`${grade.id}/${period.id}`] ?? []);
                const questions =
                    period.subjects.reduce((sum, item) => sum + item.quiz.questions.length, 0) +
                    period.lessons.reduce((sum, lesson) => sum + lesson.quiz.questions.length, 0) +
                    period.practices.reduce((sum, round) => sum + round.sets.reduce((total, set) => total + set.questions.length, 0), 0) +
                    (period.exam?.quiz.questions.length ?? 0);
                return {
                    gradeTitle: grade.title,
                    title: period.title,
                    description: period.description,
                    type: tpPeriodMap.get(period.type) ?? "",
                    dates: period.endDate ? `${formatShortDate(period.startDate)} a ${formatShortDate(period.endDate)}` : `Desde ${formatShortDate(period.startDate)}`,
                    countdown: period.examDate ? countdownLabel(daysBetween(todayIso(), period.examDate)) : period.type === TpPeriod.Exam ? "Data da prova a definir" : "",
                    link: `/grade/${grade.id}/${period.id}`,
                    percent: activities.length ? Math.round((activities.filter(activity => done.has(activity.id)).length / activities.length) * 100) : 0,
                    questions,
                };
            }),
        );
    });
}
