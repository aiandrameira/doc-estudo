import { ChangeDetectionStrategy, Component, inject, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { PriorityPipe } from "@core/pipes";
import { TopicDto } from "@domain/schemas";
import { PeriodFacade } from "@infra/facades";

@Component({
    selector: "app-topic-list",
    imports: [PriorityPipe, RouterLink],
    template: `
        <ul class="flex flex-col divide-y divide-border">
            @for (topic of topics(); track topic.title) {
                @let priority = topic.priority | priority;
                <li class="flex flex-col gap-3 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center">
                    <div class="flex flex-1 gap-3">
                        <span class="mt-0.5 h-fit w-16 shrink-0 rounded-md py-1 text-center text-[11px] font-extrabold uppercase" [class]="priority.classes">{{
                            priority.label
                        }}</span>
                        <div class="flex flex-col">
                            <span class="font-bold text-primary">{{ topic.title }}</span>
                            <span class="text-sm text-muted-foreground">{{ topic.description }}</span>
                        </div>
                    </div>
                    @if (topic.study; as study) {
                        @let status = facade.status(study.quiz);
                        <a
                            [routerLink]="subjectPath() + '/topic/' + study.id"
                            class="flex shrink-0 items-center justify-center gap-2 self-start rounded-full border-2 border-primary px-4 py-1.5 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:self-auto"
                        >
                            @if (status.graded) {
                                <i class="ri-checkbox-circle-fill text-emerald-600" aria-hidden="true"></i>
                                Estudado · {{ status.correct }}/{{ status.total }}
                            } @else {
                                <i class="ri-book-open-line" aria-hidden="true"></i>
                                Estudar
                            }
                        </a>
                    }
                </li>
            }
        </ul>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopicList {
    protected readonly facade = inject(PeriodFacade);

    readonly topics = input.required<TopicDto[]>();
    /** Caminho da matéria, ex.: `/grade/6/december-exam/subject/math`. */
    readonly subjectPath = input.required<string>();
}
