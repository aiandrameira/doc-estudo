import { computed, DestroyRef, effect, inject, Injectable, signal } from "@angular/core";
import { ExamDto } from "@domain/schemas";
import { ProgressService } from "@infra/services";

import { PeriodFacade } from "./period.facade";

@Injectable()
export class ExamFacade {
    #period = inject(PeriodFacade);
    #progress = inject(ProgressService);

    readonly #now = signal(Date.now());

    readonly exam = computed<ExamDto | null>(() => this.#period.period().exam ?? null);
    readonly key = computed(() => {
        const exam = this.exam();
        return exam ? this.#period.setKey(exam.quiz.id) : "";
    });
    readonly totalMs = computed(() => (this.exam()?.durationMinutes ?? 0) * 60_000);
    readonly clock = computed(() => (this.key() ? (this.#progress.state().examClock[this.key()] ?? null) : null));
    readonly started = computed(() => this.clock() !== null);
    readonly running = computed(() => this.clock()?.runningSince != null);
    readonly graded = computed(() => {
        const exam = this.exam();
        return exam ? this.#period.isGraded(exam.quiz) : false;
    });
    readonly elapsedMs = computed(() => {
        const clock = this.clock();
        if (!clock) return 0;
        return clock.elapsedMs + (clock.runningSince != null ? this.#now() - clock.runningSince : 0);
    });
    readonly remainingMs = computed(() => Math.max(0, this.totalMs() - this.elapsedMs()));

    constructor() {
        const interval = setInterval(() => this.#now.set(Date.now()), 1000);
        inject(DestroyRef).onDestroy(() => clearInterval(interval));

        effect(() => {
            if (this.running() && !this.graded() && this.remainingMs() <= 0) this.finish();
        });
    }

    start(): void {
        if (this.key()) this.#progress.startClock(this.key(), Date.now());
    }

    togglePause(): void {
        const clock = this.clock();
        if (!clock) return;
        const now = Date.now();
        if (clock.runningSince != null) {
            this.#progress.setClock(this.key(), { elapsedMs: clock.elapsedMs + (now - clock.runningSince), runningSince: null });
        } else {
            this.#progress.setClock(this.key(), { elapsedMs: clock.elapsedMs, runningSince: now });
        }
        this.#now.set(now);
    }

    finish(): void {
        const exam = this.exam();
        const clock = this.clock();
        if (!exam) return;
        if (clock?.runningSince != null) {
            this.#progress.setClock(this.key(), { elapsedMs: Math.min(this.totalMs(), clock.elapsedMs + (Date.now() - clock.runningSince)), runningSince: null });
        }
        this.#period.grade(exam.quiz);
    }

    reset(): void {
        const exam = this.exam();
        if (exam) this.#period.reset(exam.quiz);
    }
}
