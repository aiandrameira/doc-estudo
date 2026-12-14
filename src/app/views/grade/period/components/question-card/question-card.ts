import { ChangeDetectionStrategy, Component, computed, input, output } from "@angular/core";
import { subjectMeta } from "@core/pipes";
import { AppCallout } from "@core/ui";
import { TpSubject } from "@domain/enums";
import { OPTION_LETTERS, OptionLetter, QuestionDto } from "@domain/schemas";

const OPTION_BASE =
    "relative flex cursor-pointer items-center gap-3 rounded-xl border-2 bg-background px-3.5 py-3 text-sm sm:text-base font-semibold text-primary transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring";
const LETTER_BASE = "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold";

@Component({
    selector: "app-question-card",
    imports: [AppCallout],
    templateUrl: "./question-card.html",
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuestionCard {
    readonly question = input.required<QuestionDto>();
    readonly number = input.required<number>();
    readonly group = input.required<string>();
    readonly answer = input<OptionLetter | undefined>(undefined);
    readonly locked = input<boolean>(false);
    readonly subject = input<TpSubject | undefined>(undefined);

    readonly picked = output<OptionLetter>();

    protected readonly letters = OPTION_LETTERS;
    protected readonly tone = computed(() => subjectMeta(this.subject()).tone);
    protected readonly isCorrect = computed(() => this.answer() === this.question().answer);
    protected readonly correctOption = computed(() => this.question().options[OPTION_LETTERS.indexOf(this.question().answer)]);
    protected readonly feedbackTitle = computed(() => {
        if (this.isCorrect()) return "Você acertou!";
        const key = `Gabarito: ${this.question().answer}) ${this.correctOption()}`;
        return this.answer() ? key : `Sem resposta. ${key}`;
    });

    protected optionClass(letter: OptionLetter): string {
        if (this.locked()) {
            if (letter === this.question().answer) return `${OPTION_BASE} cursor-default border-emerald-500 bg-emerald-500/10`;
            if (letter === this.answer()) return `${OPTION_BASE} cursor-default border-red-400 bg-red-500/10`;
            return `${OPTION_BASE} cursor-default border-border opacity-80`;
        }
        if (letter === this.answer()) return `${OPTION_BASE} ${this.tone().border} ${this.tone().soft}`;
        return `${OPTION_BASE} border-border hover:border-primary/40`;
    }

    protected letterClass(letter: OptionLetter): string {
        if (this.locked()) {
            if (letter === this.question().answer) return `${LETTER_BASE} border-emerald-600 bg-emerald-600 text-white`;
            if (letter === this.answer()) return `${LETTER_BASE} border-red-500 bg-red-500 text-white`;
            return `${LETTER_BASE} border-border text-muted-foreground`;
        }
        if (letter === this.answer()) return `${LETTER_BASE} border-transparent ${this.tone().solid} text-white`;
        return `${LETTER_BASE} border-border text-muted-foreground`;
    }

    protected pick(letter: OptionLetter): void {
        if (!this.locked()) this.picked.emit(letter);
    }
}
