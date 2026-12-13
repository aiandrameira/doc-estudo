import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { PriorityPipe } from "@core/pipes";
import { TopicDto } from "@domain/schemas";

@Component({
    selector: "app-topic-list",
    imports: [PriorityPipe],
    template: `
        <ul class="flex flex-col divide-y divide-border">
            @for (topic of topics(); track topic.title) {
                @let priority = topic.priority | priority;
                <li class="flex gap-3 py-3 first:pt-0 last:pb-0">
                    <span class="mt-0.5 h-fit w-16 shrink-0 rounded-md py-1 text-center text-[11px] font-extrabold uppercase" [class]="priority.classes">{{ priority.label }}</span>
                    <div class="flex flex-col">
                        <span class="font-bold text-primary">{{ topic.title }}</span>
                        <span class="text-sm text-muted-foreground">{{ topic.description }}</span>
                    </div>
                </li>
            }
        </ul>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopicList {
    readonly topics = input.required<TopicDto[]>();
}
