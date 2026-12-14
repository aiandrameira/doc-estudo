import { AiAlertDialogService, AiButton, AiIcon, AiProgressBar } from "@aiandralves/ai-ui";
import { ChangeDetectionStrategy, Component, computed, inject } from "@angular/core";
import { AiHeading, AppBackLink } from "@core/ui";
import { formatClock } from "@core/utils";
import { ExamFacade, PeriodFacade } from "@infra/facades";

import { Quiz } from "../../components";

const LOW_TIME_MS = 10 * 60_000;

@Component({
    selector: "app-exam-period",
    imports: [AiButton, AiIcon, AiProgressBar, AiHeading, AppBackLink, Quiz],
    providers: [ExamFacade],
    templateUrl: "./exam-period.page.html",
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExamPeriodPage {
    #period = inject(PeriodFacade);
    #alertDialog = inject(AiAlertDialogService);
    protected readonly exam = inject(ExamFacade);
    protected readonly base = this.#period.basePath;

    protected readonly clock = computed(() => formatClock(this.exam.remainingMs()));
    protected readonly lowTime = computed(() => this.exam.remainingMs() < LOW_TIME_MS);
    protected readonly status = computed(() => {
        const exam = this.exam.exam();
        return exam ? this.#period.status(exam.quiz) : null;
    });
    protected readonly percent = computed(() => {
        const status = this.status();
        return status?.total ? Math.round((status.answered / status.total) * 100) : 0;
    });

    protected finish(): void {
        const status = this.status();
        const missing = status ? status.total - status.answered : 0;
        this.#alertDialog.confirm({
            icon: { name: "flag", color: "warning" },
            title: "Finalizar o simulado?",
            description: missing ? `Ainda faltam ${missing} questões sem resposta. Elas contam como erro.` : "Todas as questões foram respondidas.",
            confirmText: "Finalizar",
            cancelText: "Continuar",
            onConfirm: () => this.exam.finish(),
        });
    }
}
