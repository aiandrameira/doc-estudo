export function todayIso(): string {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${now.getFullYear()}-${month}-${day}`;
}

export function daysBetween(fromIso: string, toIso: string): number {
    const [fromYear, fromMonth, fromDay] = fromIso.split("-").map(Number);
    const [toYear, toMonth, toDay] = toIso.split("-").map(Number);
    return Math.round((Date.UTC(toYear, toMonth - 1, toDay) - Date.UTC(fromYear, fromMonth - 1, fromDay)) / 86_400_000);
}

export function formatShortDate(iso: string): string {
    const [, month, day] = iso.split("-");
    return `${day}/${month}`;
}

export function formatClock(milliseconds: number): string {
    const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = String(Math.floor(totalSeconds / 60) % 60).padStart(2, "0");
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
}

export function countdownLabel(days: number): string {
    if (days > 1) return `Faltam ${days} dias`;
    if (days === 1) return "É amanhã!";
    if (days === 0) return "É hoje. Boa sorte!";
    return "Já passou";
}
