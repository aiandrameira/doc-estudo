import { effect, signal } from "@angular/core";

function readStorage<T>(key: string, initialValue: T): T {
    try {
        const saved = window.localStorage.getItem(key);
        return saved ? (JSON.parse(saved) as T) : initialValue;
    } catch {
        return initialValue;
    }
}

export function localStorageSignal<T>(key: string, initialValue: T, parse: (value: unknown) => T = value => value as T) {
    const state = signal<T>(parse(readStorage(key, initialValue)));

    effect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(state()));
        } catch {
            return;
        }
    });

    return state;
}
