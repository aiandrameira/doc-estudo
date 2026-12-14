import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { RichTextPipe } from "@core/pipes";
import type { SubjectTone } from "@domain/enums";
import type { StudyBlockDto, StudyCalloutTone } from "@domain/schemas";

const CALLOUTS: Record<StudyCalloutTone, { icon: string; label: string; classes: string }> = {
    tip: { icon: "ri-lightbulb-flash-line", label: "Dica", classes: "border-amber-500/40 bg-amber-500/10 text-amber-900 dark:text-amber-100" },
    warning: { icon: "ri-error-warning-line", label: "Cuidado", classes: "border-red-500/40 bg-red-500/10 text-red-900 dark:text-red-100" },
    remember: { icon: "ri-bookmark-3-line", label: "Para lembrar", classes: "border-sky-500/40 bg-sky-500/10 text-sky-900 dark:text-sky-100" },
};

@Component({
    selector: "app-study-block",
    imports: [RichTextPipe],
    template: `
        @let block = this.block();
        @switch (block.type) {
            @case ("text") {
                <div class="flex flex-col gap-2">
                    @if (block.title) {
                        <h3 class="font-title text-lg font-bold text-primary">{{ block.title }}</h3>
                    }
                    @for (paragraph of block.paragraphs; track $index) {
                        <p class="leading-relaxed text-foreground" [innerHTML]="paragraph | richText"></p>
                    }
                </div>
            }
            @case ("list") {
                <div class="flex flex-col gap-2">
                    @if (block.title) {
                        <h3 class="font-title text-lg font-bold text-primary">{{ block.title }}</h3>
                    }
                    @if (block.ordered) {
                        <ol class="flex list-decimal flex-col gap-1.5 pl-6 marker:font-bold marker:text-muted-foreground">
                            @for (item of block.items; track $index) {
                                <li class="leading-relaxed" [innerHTML]="item | richText"></li>
                            }
                        </ol>
                    } @else {
                        <ul class="flex list-disc flex-col gap-1.5 pl-6 marker:text-muted-foreground">
                            @for (item of block.items; track $index) {
                                <li class="leading-relaxed" [innerHTML]="item | richText"></li>
                            }
                        </ul>
                    }
                </div>
            }
            @case ("table") {
                <div class="flex flex-col gap-2">
                    @if (block.title) {
                        <h3 class="font-title text-lg font-bold text-primary">{{ block.title }}</h3>
                    }
                    <div class="overflow-x-auto rounded-xl border border-border">
                        <table class="w-full text-left text-sm">
                            <thead [class]="tone().soft">
                                <tr>
                                    @for (header of block.headers; track $index) {
                                        <th scope="col" class="px-3 py-2 font-bold text-primary">{{ header }}</th>
                                    }
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-border">
                                @for (row of block.rows; track $index) {
                                    <tr>
                                        @for (cell of row; track $index) {
                                            <td class="px-3 py-2 align-top" [innerHTML]="cell | richText"></td>
                                        }
                                    </tr>
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            }
            @case ("example") {
                <div class="flex flex-col gap-3 rounded-xl border border-border bg-muted/40 p-4">
                    <span class="flex items-center gap-2 text-xs font-extrabold tracking-wide uppercase" [class]="tone().text">
                        <i class="ri-pencil-ruler-2-line text-base" aria-hidden="true"></i>
                        {{ block.title }}
                    </span>
                    <p class="leading-relaxed font-semibold text-primary" [innerHTML]="block.statement | richText"></p>
                    @if (block.steps?.length) {
                        <ol class="flex list-decimal flex-col gap-1 pl-6 text-sm marker:font-bold marker:text-muted-foreground">
                            @for (step of block.steps; track $index) {
                                <li class="leading-relaxed" [innerHTML]="step | richText"></li>
                            }
                        </ol>
                    }
                    <div class="flex gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-emerald-900 dark:text-emerald-100">
                        <i class="ri-checkbox-circle-line text-xl leading-none" aria-hidden="true"></i>
                        <div class="flex flex-col gap-0.5 text-sm">
                            <strong>Resposta</strong>
                            <p class="leading-relaxed" [innerHTML]="block.answer | richText"></p>
                        </div>
                    </div>
                </div>
            }
            @case ("callout") {
                @let callout = callouts[block.tone];
                <aside class="flex gap-3 rounded-xl border p-3.5" [class]="callout.classes">
                    <i class="text-xl leading-none" [class]="callout.icon" aria-hidden="true"></i>
                    <div class="flex flex-col gap-0.5 text-sm">
                        <strong>{{ block.title ?? callout.label }}</strong>
                        <p class="leading-relaxed" [innerHTML]="block.text | richText"></p>
                    </div>
                </aside>
            }
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudyBlock {
    readonly block = input.required<StudyBlockDto>();
    readonly tone = input.required<SubjectTone>();
    protected readonly callouts = CALLOUTS;
}
