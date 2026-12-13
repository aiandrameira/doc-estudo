import { Injectable, signal } from "@angular/core";
import { localStorageSignal } from "@core/utils";

export const SIDENAV_MIN_WIDTH = 220;
export const SIDENAV_MAX_WIDTH = 400;
export const SIDENAV_DEFAULT_WIDTH = 272;
export const SIDENAV_COLLAPSED_WIDTH = 64;

function clampWidth(value: number): number {
    return Math.min(SIDENAV_MAX_WIDTH, Math.max(SIDENAV_MIN_WIDTH, value));
}

@Injectable()
export class SidenavService {
    readonly collapsed = localStorageSignal("sidenav-collapsed", false);
    readonly width = localStorageSignal("sidenav-width", SIDENAV_DEFAULT_WIDTH, value => clampWidth(Number(value) || SIDENAV_DEFAULT_WIDTH));
    readonly mobileOpen = signal(false);

    toggle(): void {
        this.collapsed.update(value => !value);
    }

    resize(width: number): void {
        this.width.set(clampWidth(width));
    }

    toggleMobile(): void {
        this.mobileOpen.update(value => !value);
    }

    closeMobile(): void {
        this.mobileOpen.set(false);
    }
}
