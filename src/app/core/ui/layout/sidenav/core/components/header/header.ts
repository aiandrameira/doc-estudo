import { AiBreadcrumbImports, AiBreadcrumbService, AiButton } from "@aiandralves/ai-ui";
import { ChangeDetectionStrategy, Component, computed, inject } from "@angular/core";
import { ThemeService } from "@infra/services";

import { SidenavService } from "../../../infra/services/sidenav.service";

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

    /** Celular: mostra o primeiro nível e o atual; o meio vai para o "…". */
    protected readonly compactCrumbs = computed(() => {
        const crumbs = this.breadcrumbService.breadcrumbs();
        const current = crumbs.at(-1) ?? null;
        if (crumbs.length <= 1) return { first: null, hidden: [], current };
        return { first: crumbs[0], hidden: crumbs.slice(1, -1), current };
    });
}
