import { AiBreadcrumbImports, AiBreadcrumbService, AiButton } from "@aiandralves/ai-ui";
import { ChangeDetectionStrategy, Component, computed, inject } from "@angular/core";
import { ThemeService } from "@infra/services";

import { SidenavService } from "../../../infra/services/sidenav.service";

/** A partir de quantos níveis o breadcrumb do celular esconde o meio no "…". */
const COMPACT_FROM = 4;

@Component({
    selector: "ai-sidenav-header",
    imports: [AiBreadcrumbImports, AiButton],
    templateUrl: "./header.html",
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidenavHeader {
    protected readonly breadcrumbService = inject(AiBreadcrumbService);
    protected readonly sidenav = inject(SidenavService);
    protected readonly theme = inject(ThemeService);

    /** Celular: mostra o primeiro e os dois últimos níveis; o meio vai para o "…". */
    protected readonly compactCrumbs = computed(() => {
        const crumbs = this.breadcrumbService.breadcrumbs();
        if (crumbs.length < COMPACT_FROM) return { first: null, hidden: [], tail: crumbs };
        return { first: crumbs[0], hidden: crumbs.slice(1, -2), tail: crumbs.slice(-2) };
    });
}
