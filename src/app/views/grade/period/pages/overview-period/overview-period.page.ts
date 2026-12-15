import { AiButton, AiIcon } from "@aiandralves/ai-ui";
import { ChangeDetectionStrategy, Component, computed, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { AiHeading, StatCard } from "@core/ui";
import { countdownLabel, formatShortDate } from "@core/utils";
import { TpPeriod, tpLessonMap, tpSubjectMap } from "@domain/enums";
import { PeriodFacade } from "@infra/facades";

import { SubjectCard } from "../../components";

@Component({
    selector: "app-overview-period",
    imports: [AiButton, AiIcon, AiHeading, RouterLink, StatCard, SubjectCard],
    templateUrl: "./overview-period.page.html",
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewPeriodPage {
    protected readonly facade = inject(PeriodFacade);
    protected readonly period = this.facade.period;
    protected readonly base = this.facade.basePath;

    protected readonly countdown = computed(() => {
        const days = this.facade.daysUntilExam();
        if (days !== null) return countdownLabel(days);
        return this.period().type === TpPeriod.Exam ? "Data da prova a definir" : "";
    });
    protected readonly examDate = computed(() => {
        const date = this.period().examDate;
        return date ? formatShortDate(date) : "";
    });
    protected readonly subjects = computed(() =>
        this.period().subjects.map(item => ({
            item,
            label: tpSubjectMap.get(item.subject)?.label ?? item.subject,
            status: this.facade.status(item.quiz),
        })),
    );
    protected readonly lessons = computed(() => this.period().lessons.map(lesson => ({ lesson, icon: tpLessonMap.get(lesson.id)?.icon, status: this.facade.status(lesson.quiz) })));
    protected readonly quizzesDone = computed(() => this.subjects().filter(subject => subject.status.graded).length);
    protected readonly newRound = computed(() => this.period().practices.find(round => round.isNew) ?? null);
    protected readonly examStatus = computed(() => {
        const exam = this.period().exam;
        return exam ? this.facade.status(exam.quiz) : null;
    });

    protected markNext(): void {
        const next = this.facade.nextActivity();
        if (next) this.facade.toggleActivity(next.id, true);
    }
}
