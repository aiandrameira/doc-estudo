const NUMBER_WORDS = ["zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez", "onze", "doze"];
const DENOMINATOR_WORDS = ["", "inteiro", "meio", "terço", "quarto", "quinto", "sexto", "sétimo", "oitavo", "nono", "décimo", "onze avos", "doze avos"];

export const FRACTION_MAX = 12;

export function gcd(a: number, b: number): number {
    return b === 0 ? Math.abs(a) : gcd(b, a % b);
}

export function simplifyFraction(numerator: number, denominator: number): [number, number] {
    const divisor = gcd(numerator, denominator) || 1;
    return [numerator / divisor, denominator / divisor];
}

export function readFraction(numerator: number, denominator: number): string {
    const amount = NUMBER_WORDS[numerator] ?? String(numerator);
    if (denominator === 1) return numerator === 1 ? "um inteiro" : `${amount} inteiros`;
    const name = DENOMINATOR_WORDS[denominator] ?? `${denominator} avos`;
    if (denominator > 10) return `${amount} ${name}`;
    return `${amount} ${name}${numerator === 1 ? "" : "s"}`;
}

export function formatNumber(value: number, maximumFractionDigits = 3): string {
    return value.toLocaleString("pt-BR", { maximumFractionDigits });
}
