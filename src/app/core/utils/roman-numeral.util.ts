const ROMAN_VALUES: [number, string][] = [
    [1000, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
];

const SYMBOL_VALUES: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };

export const ROMAN_MAX = 3999;

export function toRoman(value: number): string {
    let rest = Math.floor(value);
    let result = "";
    for (const [amount, symbol] of ROMAN_VALUES) {
        while (rest >= amount) {
            result += symbol;
            rest -= amount;
        }
    }
    return result;
}

export function fromRoman(value: string): number {
    const symbols = value.toUpperCase().split("");
    return symbols.reduce((total, symbol, index) => {
        const current = SYMBOL_VALUES[symbol] ?? 0;
        const next = SYMBOL_VALUES[symbols[index + 1] ?? ""] ?? 0;
        return current < next ? total - current : total + current;
    }, 0);
}

export function isValidRoman(value: string): boolean {
    const normalized = value.toUpperCase();
    if (!/^[IVXLCDM]+$/.test(normalized)) return false;
    const number = fromRoman(normalized);
    return number > 0 && number <= ROMAN_MAX && toRoman(number) === normalized;
}

export function romanParts(value: number): number[] {
    return [1000, 100, 10, 1].map(place => (Math.floor(value / place) % 10) * place).filter(part => part > 0);
}

export function isSubtractive(value: number): boolean {
    return /^[49]/.test(String(value));
}
