import { AiIcon, AiResizeHandle, AiTooltipImports } from "@aiandralves/ai-ui";
import { NgTemplateOutlet } from "@angular/common";
import { ChangeDetectionStrategy, Component, computed, DestroyRef, effect, ElementRef, inject, input, signal, viewChild } from "@angular/core";
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";
import { ThemeService } from "@infra/services";
import { filter } from "rxjs";

import type { SidenavGroup, SidenavItem } from "../../domain/schemas/sidenav.model";
import { SIDENAV_COLLAPSED_WIDTH, SIDENAV_MAX_WIDTH, SIDENAV_MIN_WIDTH, SidenavService } from "../../infra/services/sidenav.service";
import { SidenavBrand } from "./brand/brand";
import { SidenavFooter } from "./footer/footer";
import { SidenavHeader } from "./header/header";

const SCROLL_TOP_THRESHOLD = 480;

/** Item da árvore já com id estável e profundidade. */
export type SidenavNode = SidenavItem & { id: string; depth: number; nodes: SidenavNode[] };

function toNodes(items: SidenavItem[], parentId: string, depth: number): SidenavNode[] {
    return items.map(item => {
        const id = `${parentId}/${item.label}`;
        return { ...item, id, depth, nodes: toNodes(item.children ?? [], id, depth + 1) };
    });
}

function matches(node: SidenavNode, url: string): boolean {
    if (!node.path) return false;
    if (node.exact || node.path === "/") return url === node.path;
    return url === node.path || url.startsWith(`${node.path}/`);
}

/** Ids das pastas que contêm a página atual, para abri-las automaticamente. */
function ancestorsOf(nodes: SidenavNode[], url: string, trail: string[] = []): string[] | null {
    for (const node of nodes) {
        if (matches(node, url)) return trail;
        const found = ancestorsOf(node.nodes, url, [...trail, node.id]);
        if (found) return found;
    }
    return null;
}

function leaves(nodes: SidenavNode[]): SidenavNode[] {
    return nodes.flatMap(node => (node.nodes.length ? leaves(node.nodes) : [node]));
}

@Component({
    selector: "ai-sidenav",
    imports: [NgTemplateOutlet, RouterLink, RouterLinkActive, RouterOutlet, AiIcon, AiTooltipImports, AiResizeHandle, SidenavBrand, SidenavHeader, SidenavFooter],
    providers: [SidenavService],
    templateUrl: "./sidenav.html",
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { "(document:keydown.escape)": "sidenav.closeMobile()" },
})
export class Sidenav {
    protected readonly sidenav = inject(SidenavService);
    protected readonly theme = inject(ThemeService);
    #router = inject(Router);

    groups = input<SidenavGroup[]>([]);

    protected readonly collapsed = this.sidenav.collapsed;
    protected readonly width = this.sidenav.width;
    protected readonly mobileOpen = this.sidenav.mobileOpen;
    protected readonly resizing = signal(false);
    protected readonly showScrollTop = signal(false);
    protected readonly effectiveCollapsed = computed(() => (this.mobileOpen() ? false : this.collapsed()));

    protected readonly tree = computed(() => this.groups().map(group => ({ label: group.label, nodes: toNodes(group.items, group.label, 0) })));
    /** No menu recolhido (só ícones) a árvore vira uma lista com as páginas. */
    protected readonly flat = computed(() => this.tree().map(group => ({ label: group.label, nodes: leaves(group.nodes) })));
    protected readonly url = signal(this.#cleanUrl(this.#router.url));
    protected readonly open = signal<ReadonlySet<string>>(new Set());

    protected readonly SIDENAV_MIN_WIDTH = SIDENAV_MIN_WIDTH;
    protected readonly SIDENAV_MAX_WIDTH = SIDENAV_MAX_WIDTH;
    protected readonly SIDENAV_COLLAPSED_WIDTH = SIDENAV_COLLAPSED_WIDTH;

    protected readonly content = viewChild.required<ElementRef<HTMLElement>>("content");

    #lastPath = "";

    constructor() {
        const subscription = this.#router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe(event => {
            const path = this.#cleanUrl(event.urlAfterRedirects);
            this.url.set(path);
            this.sidenav.closeMobile();
            // Só volta ao topo quando a página muda; trocar query params (ex.: tabs) mantém a rolagem.
            if (path === this.#lastPath) return;
            this.#lastPath = path;
            this.content().nativeElement.scrollTo({ top: 0 });
            this.showScrollTop.set(false);
        });
        inject(DestroyRef).onDestroy(() => subscription.unsubscribe());

        // Abre as pastas até a página atual (sem fechar as que a pessoa abriu).
        effect(() => {
            const url = this.url();
            const trail = this.tree().flatMap(group => ancestorsOf(group.nodes, url) ?? []);
            const fallback = url === "/" ? this.#firstBranch() : [];
            const ids = [...trail, ...fallback];
            if (!ids.length) return;
            this.open.update(current => (ids.every(id => current.has(id)) ? current : new Set([...current, ...ids])));
        });
    }

    protected isOpen(node: SidenavNode): boolean {
        return this.open().has(node.id);
    }

    protected containsActive(node: SidenavNode): boolean {
        const url = this.url();
        const walk = (items: SidenavNode[]): boolean => items.some(item => matches(item, url) || walk(item.nodes));
        return walk(node.nodes);
    }

    protected toggleNode(node: SidenavNode): void {
        this.open.update(current => {
            const next = new Set(current);
            if (next.has(node.id)) next.delete(node.id);
            else next.add(node.id);
            return next;
        });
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

    /** Na página inicial, deixa aberto o primeiro ano e o primeiro período. */
    #firstBranch(): string[] {
        const ids: string[] = [];
        let nodes = this.tree().find(group => group.nodes.some(node => node.nodes.length))?.nodes ?? [];
        while (nodes[0]?.nodes.length && ids.length < 2) {
            ids.push(nodes[0].id);
            nodes = nodes[0].nodes;
        }
        return ids;
    }

    #cleanUrl(url: string): string {
        return url.split(/[?#]/)[0] || "/";
    }
}
