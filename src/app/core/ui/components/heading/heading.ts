import { AiIcon, AiIconType } from "@aiandralves/ai-ui";
import { ChangeDetectionStrategy, Component, input } from "@angular/core";

@Component({
    selector: "ai-heading",
    imports: [AiIcon],
    template: `
        <div class="flex flex-col gap-y-0.5">
            <div class="flex items-start gap-x-2">
                @if (icon()) {
                    <ai-icon [icon]="icon()!" size="xl" class="mt-0.5 shrink-0" [class]="iconClass()" />
                }
                <h1 class="min-w-0 font-title text-xl font-semibold text-balance text-primary sm:text-2xl">
                    {{ title() }}
                </h1>
            </div>
            @if (description()) {
                <p class="text-sm font-semibold font-text text-muted-foreground">
                    {{ description() }}
                </p>
            }
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AiHeading {
    title = input.required<string>();
    description = input<string>("");
    icon = input<AiIconType | undefined>(undefined);
    iconClass = input<string>("text-primary");
}
