import { Injectable } from "@angular/core";
import { localStorageSignal } from "@core/utils";
import { ExamClockDto, makeProgress, OptionLetter, ProgressDto } from "@domain/schemas";

const STORAGE_KEY = "doc-estudo-progress";
const EMPTY_CLOCK: ExamClockDto = { elapsedMs: 0, runningSince: null };

@Injectable({ providedIn: "root" })
export class ProgressService {
    readonly #state = localStorageSignal<ProgressDto>(STORAGE_KEY, makeProgress({}), makeProgress);

    readonly state = this.#state.asReadonly();

    answersOf(setKey: string): Record<string, OptionLetter> {
        return this.#state().answers[setKey] ?? {};
    }

    isGraded(setKey: string): boolean {
        return this.#state().graded[setKey] ?? false;
    }

    doneOf(periodKey: string): string[] {
        return this.#state().done[periodKey] ?? [];
    }

    clockOf(examKey: string): ExamClockDto | null {
        return this.#state().examClock[examKey] ?? null;
    }

    answer(setKey: string, questionId: string, letter: OptionLetter): void {
        if (this.isGraded(setKey)) return;
        this.#state.update(state => ({ ...state, answers: { ...state.answers, [setKey]: { ...(state.answers[setKey] ?? {}), [questionId]: letter } } }));
    }

    grade(setKey: string): void {
        this.#state.update(state => ({ ...state, graded: { ...state.graded, [setKey]: true } }));
    }

    reset(setKey: string): void {
        this.#state.update(state => {
            const answers = { ...state.answers };
            const graded = { ...state.graded };
            const examClock = { ...state.examClock };
            delete answers[setKey];
            delete graded[setKey];
            delete examClock[setKey];
            return { ...state, answers, graded, examClock };
        });
    }

    toggleDone(periodKey: string, activityId: string, done: boolean): void {
        this.#state.update(state => {
            const current = new Set(state.done[periodKey] ?? []);
            if (done) current.add(activityId);
            else current.delete(activityId);
            return { ...state, done: { ...state.done, [periodKey]: [...current] } };
        });
    }

    setClock(examKey: string, clock: ExamClockDto): void {
        this.#state.update(state => ({ ...state, examClock: { ...state.examClock, [examKey]: clock } }));
    }

    startClock(examKey: string, now: number): void {
        this.setClock(examKey, { ...EMPTY_CLOCK, runningSince: now });
    }

    resetAll(): void {
        this.#state.set(makeProgress({}));
    }
}
