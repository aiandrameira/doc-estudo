import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { type Params, RouterLink } from "@angular/router";

/** Link “← Voltar” para a página de cima. Usa um destino fixo para funcionar mesmo após recarregar. */
@Component({
    selector: "app-back-link",
    imports: [RouterLink],
    template: `
        <a
            [routerLink]="link()"
            [queryParams]="queryParams()"
            class="-ml-2 inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-bold text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
        >
            <i class="ri-arrow-left-line text-lg leading-none" aria-hidden="true"></i>
            <span class="truncate">Voltar para {{ label() }}</span>
        </a>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: "flex max-w-full" },
})
export class AppBackLink {
    readonly link = input.required<string>();
    readonly label = input.required<string>();
    readonly queryParams = input<Params | null>(null);
}
