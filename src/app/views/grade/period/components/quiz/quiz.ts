import { AiAlertDialogService, AiButton, AiProgressBar } from "@aiandralves/ai-ui";
import { ChangeDetectionStrategy, Component, computed, ElementRef, inject, input, output } from "@angular/core";
import { Router } from "@angular/router";
import { TpSubject } from "@domain/enums";
import { OptionLetter, QuestionDto, QuestionSectionDto, QuestionSetDto } from "@domain/schemas";
import { PeriodFacade } from "@infra/facades";

import { QuestionCard } from "../question-card/question-card";
import { ResultCard } from "../result-card/result-card";

type QuizItem = {
    question: QuestionDto;
    number: number;
    section: QuestionSectionDto | null;
    subject: TpSubject | undefined;
};

@Component({
    selector: "app-quiz",
    imports: [AiButton, AiProgressBar, QuestionCard, ResultCard],
    templateUrl: "./quiz.html",
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Quiz {
    #facade = inject(PeriodFacade);
    #alertDialog = inject(AiAlertDialogService);
    #router = inject(Router);
    #host = inject<ElementRef<HTMLElement>>(ElementRef);

    readonly set = input.required<QuestionSetDto>();
    readonly showControls = input<boolean>(true);

    readonly graded = output<void>();
    readonly retried = output<void>();

    protected readonly answers = computed(() => this.#facade.answers(this.set()));
    protected readonly status = computed(() => this.#facade.status(this.set()));
    protected readonly percent = computed(() => {
        const { answered, total } = this.status();
        return total ? Math.round((answered / total) * 100) : 0;
    });
    protected readonly items = computed<QuizItem[]>(() => {
        const set = this.set();
        return set.questions.map((question, index) => {
            const current = [...set.sections].reverse().find(section => section.start <= index);
            return {
                question,
                number: index + 1,
                section: set.sections.find(section => section.start === index) ?? null,
                subject: set.subject ?? current?.subject,
            };
        });
    });

    protected pick(question: QuestionDto, letter: OptionLetter): void {
        this.#facade.answer(this.set(), question.id, letter);
    }

    protected submit(): void {
        const { total, answered } = this.status();
        const missing = total - answered;
        if (!missing) {
            this._finalize();
            return;
        }
        this.#alertDialog.confirm({
            icon: { name: "question", color: "warning" },
            title: "Corrigir mesmo assim?",
            description: missing === 1 ? "Ainda falta 1 questão sem resposta. Ela conta como erro." : `Ainda faltam ${missing} questões sem resposta. Elas contam como erro.`,
            confirmText: "Corrigir",
            cancelText: "Continuar respondendo",
            onConfirm: () => this._finalize(),
        });
    }

    protected retry(): void {
        this.#alertDialog.confirm({
            icon: { name: "refresh", color: "warning" },
            title: "Refazer atividade?",
            description: "As respostas desta atividade serão apagadas para responder de novo.",
            confirmText: "Apagar e refazer",
            cancelText: "Cancelar",
            onConfirm: () => {
                this.#facade.reset(this.set());
                this.retried.emit();
                this._scrollToStart();
            },
        });
    }

    protected review(): void {
        this.#router.navigateByUrl(`${this.#facade.basePath}/review`);
    }

    private _finalize(): void {
        this.#facade.grade(this.set());
        this.graded.emit();
        this._scrollToStart();
    }

    private _scrollToStart(): void {
        this.#host.nativeElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}
