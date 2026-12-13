import { DOCUMENT } from "@angular/common";
import { effect, inject, Injectable } from "@angular/core";
import { localStorageSignal } from "@core/utils";

function prefersDark(): boolean {
    return typeof window !== "undefined" && Boolean(window.matchMedia?.("(prefers-color-scheme: dark)").matches);
}

@Injectable({ providedIn: "root" })
export class ThemeService {
    #document = inject(DOCUMENT);

    readonly isDark = localStorageSignal("doc-estudo-dark", prefersDark(), value => value === true);

    constructor() {
        effect(() => this.#document.documentElement.classList.toggle("dark", this.isDark()));
    }

    toggle(): void {
        this.isDark.update(value => !value);
    }
}
