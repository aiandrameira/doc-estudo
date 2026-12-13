import { AiIcon } from "@aiandralves/ai-ui";
import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
    selector: "ai-sidenav-brand",
    imports: [AiIcon, RouterLink],
    template: `
        <a routerLink="/" class="flex items-center gap-2 border-b border-border p-4" [class.justify-center]="collapsed()">
            <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <ai-icon icon="graduation-cap" size="sm" class="text-primary-foreground" />
            </span>
            @if (!collapsed()) {
                <span class="flex min-w-0 flex-col">
                    <span class="truncate font-title text-sm font-bold text-primary">Doc Estudo</span>
                    <span class="truncate text-xs text-muted-foreground">Estudos da escola</span>
                </span>
            }
        </a>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidenavBrand {
    collapsed = input<boolean>(false);
}
