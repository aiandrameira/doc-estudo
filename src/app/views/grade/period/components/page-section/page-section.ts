import { ChangeDetectionStrategy, Component, input } from "@angular/core";

@Component({
    selector: "app-page-section",
    template: `
        <section class="flex flex-col gap-3 rounded-2xl border border-border bg-background p-4 sm:p-5">
            @if (title()) {
                <h2 class="font-title text-lg font-bold text-primary">{{ title() }}</h2>
            }
            <ng-content />
        </section>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageSection {
    readonly title = input<string>("");
}
