import { AiAlertDialogService, AiButton, AiIcon } from "@aiandralves/ai-ui";
import { ChangeDetectionStrategy, Component, computed, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { subjectMeta, SubjectPipe } from "@core/pipes";
import { AiHeading, AppBackLink, AppCallout } from "@core/ui";
import { TpSubject } from "@domain/enums";
import { PeriodFacade, WrongAnswer } from "@infra/facades";

@Component({
    selector: "app-review-period",
    imports: [AiButton, AiIcon, AiHeading, AppBackLink, AppCallout, RouterLink, SubjectPipe],
    templateUrl: "./review-period.page.html",
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReviewPeriodPage {
    #facade = inject(PeriodFacade);
    #alertDialog = inject(AiAlertDialogService);

    protected readonly base = this.#facade.basePath;
    protected readonly total = computed(() => this.#facade.wrongAnswers().length);
    protected readonly hasGraded = computed(() => this.#facade.allSets().some(({ set }) => this.#facade.isGraded(set)));
    protected readonly groups = computed(() => {
        const bySubject = new Map<TpSubject | null, WrongAnswer[]>();
        for (const item of this.#facade.wrongAnswers()) bySubject.set(item.subject, [...(bySubject.get(item.subject) ?? []), item]);
        return [...bySubject.entries()].map(([subject, items]) => ({ subject, meta: subjectMeta(subject), items }));
    });

    protected resetAll(): void {
        this.#alertDialog.confirm({
            icon: { name: "delete-bin", color: "destructive" },
            title: "Apagar todo o progresso?",
            description: "Isso apaga o cronograma marcado, todas as respostas e o simulado. Não dá para desfazer.",
            confirmText: "Apagar tudo",
            cancelText: "Cancelar",
            onConfirm: () => this.#facade.resetAll(),
        });
    }
}
