import { ChangeDetectionStrategy, Component, computed, ElementRef, inject, input, viewChildren } from "@angular/core";
import { Router } from "@angular/router";
import { AiHeading, AppBackLink } from "@core/ui";
import { PeriodFacade } from "@infra/facades";

import { SubjectCard } from "../../components";

@Component({
    selector: "app-practice-period",
    imports: [AiHeading, AppBackLink, SubjectCard],
    template: `
        <div class="main">
            <app-back-link [link]="base" label="Visão geral" />
            <ai-heading
                icon="sparkling"
                iconClass="text-amber-600"
                title="Treino extra"
                description="Rodadas de questões novas. As matérias marcadas como reforço têm mais questões, e cada resposta vem com explicação."
            />

            <div role="tablist" aria-label="Rodadas" class="flex flex-wrap gap-2 border-b border-border pb-3">
                @for (item of rounds(); track item.round.id) {
                    @let active = item.round.id === current()?.round?.id;
                    <button
                        #tab
                        type="button"
                        role="tab"
                        [id]="'tab-' + item.round.id"
                        [attr.aria-selected]="active"
                        [attr.aria-controls]="'panel-' + item.round.id"
                        [tabIndex]="active ? 0 : -1"
                        class="flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        [class]="active ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-foreground hover:bg-muted'"
                        (click)="select(item.round.id)"
                        (keydown)="onKeydown($event)"
                    >
                        {{ item.round.title }}
                        @if (item.finished === item.sets.length) {
                            <i class="ri-checkbox-circle-fill" [class]="active ? '' : 'text-emerald-600'" aria-label="concluída"></i>
                        } @else if (item.finished) {
                            <span class="text-xs opacity-80">{{ item.finished }}/{{ item.sets.length }}</span>
                        }
                        @if (item.round.isNew) {
                            <span class="rounded-full bg-amber-500 px-2 py-0.5 text-[0.65rem] font-bold uppercase text-white">nova</span>
                        }
                    </button>
                }
            </div>

            @if (current(); as item) {
                <section role="tabpanel" [id]="'panel-' + item.round.id" [attr.aria-labelledby]="'tab-' + item.round.id" class="flex flex-col gap-3">
                    <p class="text-sm text-muted-foreground">{{ item.total }} questões · {{ item.finished }} de {{ item.sets.length }} matérias corrigidas</p>
                    <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        @for (set of item.sets; track set.set.id) {
                            <app-subject-card
                                [subject]="set.set.subject"
                                [status]="set.status"
                                [description]="set.set.questions.length + ' questões' + (set.set.isReinforcement ? ' · reforço' : '')"
                                [link]="base + '/practice/' + item.round.id + '/' + set.set.subject"
                            />
                        }
                    </div>
                </section>
            }
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PracticePeriodPage {
    #facade = inject(PeriodFacade);
    #router = inject(Router);

    /** Rodada aberta, vinda do query param `?round=`. */
    readonly round = input<string>();

    private readonly tabs = viewChildren<ElementRef<HTMLButtonElement>>("tab");

    protected readonly base = this.#facade.basePath;
    protected readonly rounds = computed(() =>
        this.#facade.period().practices.map(round => {
            const sets = round.sets.map(set => ({ set, status: this.#facade.status(set) }));
            return {
                round,
                sets,
                total: round.sets.reduce((sum, set) => sum + set.questions.length, 0),
                finished: sets.filter(item => item.status.graded).length,
            };
        }),
    );
    protected readonly current = computed(() => {
        const rounds = this.rounds();
        return rounds.find(item => item.round.id === this.round()) ?? rounds[0];
    });

    protected select(roundId: string): void {
        void this.#router.navigate([this.base, "practice"], { queryParams: { round: roundId }, replaceUrl: true });
    }

    protected onKeydown(event: KeyboardEvent): void {
        const keys: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };
        const rounds = this.rounds();
        const index = rounds.findIndex(item => item.round.id === this.current()?.round.id);
        let next = -1;
        if (event.key in keys) next = (index + keys[event.key] + rounds.length) % rounds.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = rounds.length - 1;
        if (next < 0) return;
        event.preventDefault();
        this.select(rounds[next].round.id);
        this.tabs()[next]?.nativeElement.focus();
    }
}
