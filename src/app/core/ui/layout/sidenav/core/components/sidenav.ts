import { AiIcon, AiResizeHandle, AiTooltipImports } from "@aiandralves/ai-ui";
import { ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef, inject, input, signal, viewChild } from "@angular/core";
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";
import { ThemeService } from "@infra/services";
import { filter } from "rxjs";

import type { SidenavGroup } from "../../domain/schemas/sidenav.model";
import { SIDENAV_COLLAPSED_WIDTH, SIDENAV_MAX_WIDTH, SIDENAV_MIN_WIDTH, SidenavService } from "../../infra/services/sidenav.service";
import { SidenavBrand } from "./brand/brand";
import { SidenavFooter } from "./footer/footer";
import { SidenavHeader } from "./header/header";

const SCROLL_TOP_THRESHOLD = 480;

@Component({
    selector: "ai-sidenav",
    imports: [RouterLink, RouterLinkActive, RouterOutlet, AiIcon, AiTooltipImports, AiResizeHandle, SidenavBrand, SidenavHeader, SidenavFooter],
    providers: [SidenavService],
    templateUrl: "./sidenav.html",
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sidenav {
    protected readonly sidenav = inject(SidenavService);
    protected readonly theme = inject(ThemeService);

    groups = input<SidenavGroup[]>([]);

    protected readonly collapsed = this.sidenav.collapsed;
    protected readonly width = this.sidenav.width;
    protected readonly mobileOpen = this.sidenav.mobileOpen;
    protected readonly resizing = signal(false);
    protected readonly showScrollTop = signal(false);
    protected readonly effectiveCollapsed = computed(() => (this.mobileOpen() ? false : this.collapsed()));

    protected readonly SIDENAV_MIN_WIDTH = SIDENAV_MIN_WIDTH;
    protected readonly SIDENAV_MAX_WIDTH = SIDENAV_MAX_WIDTH;
    protected readonly SIDENAV_COLLAPSED_WIDTH = SIDENAV_COLLAPSED_WIDTH;

    protected readonly content = viewChild.required<ElementRef<HTMLElement>>("content");

    #lastPath = "";

    constructor() {
        const subscription = inject(Router)
            .events.pipe(filter(event => event instanceof NavigationEnd))
            .subscribe(event => {
                // Só volta ao topo quando a página muda; trocar query params (ex.: tabs) mantém a rolagem.
                const path = event.urlAfterRedirects.split(/[?#]/)[0];
                if (path === this.#lastPath) return;
                this.#lastPath = path;
                this.content().nativeElement.scrollTo({ top: 0 });
                this.showScrollTop.set(false);
            });
        inject(DestroyRef).onDestroy(() => subscription.unsubscribe());
    }

    protected toggleCollapsed(): void {
        this.sidenav.toggle();
    }

    protected onContentScroll(): void {
        this.showScrollTop.set(this.content().nativeElement.scrollTop > SCROLL_TOP_THRESHOLD);
    }

    protected scrollToTop(): void {
        this.content().nativeElement.scrollTo({ top: 0, behavior: "smooth" });
    }
}
