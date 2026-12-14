import { AiProgressBar } from "@aiandralves/ai-ui";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { AiHeading, AppBackLink } from "@core/ui";
import { PeriodFacade } from "@infra/facades";

import { ScheduleDay } from "../../components";

@Component({
    selector: "app-schedule-period",
    imports: [AiHeading, AppBackLink, AiProgressBar, ScheduleDay],
    template: `
        <div class="main">
            <app-back-link [link]="base" label="Visão geral" />
            <ai-heading icon="calendar-check" title="Cronograma" description="Toque em uma atividade para marcá-la como feita." />
            <div class="flex flex-col gap-1.5">
                <span class="text-sm font-bold text-muted-foreground">{{ facade.doneCount() }} de {{ facade.activities().length }} atividades concluídas</span>
                <ai-progress-bar [progress]="facade.schedulePercent()" />
            </div>
            @for (day of facade.period().schedule; track day.id) {
                <app-schedule-day [day]="day" [done]="facade.done()" (toggled)="facade.toggleActivity($event.id, $event.done)" />
            }
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchedulePeriodPage {
    protected readonly facade = inject(PeriodFacade);
    protected readonly base = this.facade.basePath;
}
