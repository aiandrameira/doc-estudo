import { ChangeDetectionStrategy, Component, computed, input } from "@angular/core";

@Component({
    selector: "ai-fraction-bar",
    template: `
        <div class="flex gap-1" [class]="heightClass()" role="img" [attr.aria-label]="numerator() + ' de ' + denominator() + ' partes'">
            @for (part of parts(); track $index) {
                <span class="flex-1 rounded-md border" [class]="part ? 'border-blue-600 bg-blue-600' : 'border-border bg-muted'"></span>
            }
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FractionBar {
    readonly numerator = input.required<number>();
    readonly denominator = input.required<number>();
    readonly size = input<"sm" | "default">("default");

    protected readonly parts = computed(() => Array.from({ length: this.denominator() }, (_, index) => index < this.numerator()));
    protected readonly heightClass = computed(() => (this.size() === "sm" ? "h-6 max-w-xs" : "h-9 max-w-lg"));
}
