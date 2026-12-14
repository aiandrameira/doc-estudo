import { gcd } from "./fraction.util";

export const GCD_MAX = 999;

/** Todos os divisores de um número natural, em ordem. */
export function divisorsOf(value: number): number[] {
    const result: number[] = [];
    for (let candidate = 1; candidate <= value; candidate++) if (value % candidate === 0) result.push(candidate);
    return result;
}

export type SimultaneousRow = { values: [number, number]; prime: number | null };

/**
 * Decomposição simultânea para o MDC: divide os dois números ao mesmo tempo,
 * só por primos que dividem OS DOIS. O MDC é o produto desses primos.
 */
export function gcdSimultaneous(a: number, b: number): { rows: SimultaneousRow[]; primes: number[]; result: number } {
    const rows: SimultaneousRow[] = [];
    const primes: number[] = [];
    let [x, y] = [a, b];
    let prime = 2;
    while (prime <= Math.min(x, y)) {
        if (x % prime === 0 && y % prime === 0) {
            rows.push({ values: [x, y], prime });
            primes.push(prime);
            x /= prime;
            y /= prime;
        } else {
            prime++;
        }
    }
    rows.push({ values: [x, y], prime: null });
    return { rows, primes, result: primes.reduce((product, value) => product * value, 1) };
}

export type EuclidStep = { dividend: number; divisor: number; quotient: number; remainder: number };

/** Divisões sucessivas (algoritmo de Euclides): o último divisor antes do resto zero é o MDC. */
export function gcdEuclid(a: number, b: number): { steps: EuclidStep[]; result: number } {
    const steps: EuclidStep[] = [];
    let [dividend, divisor] = a >= b ? [a, b] : [b, a];
    while (divisor > 0) {
        const remainder = dividend % divisor;
        steps.push({ dividend, divisor, quotient: Math.floor(dividend / divisor), remainder });
        [dividend, divisor] = [divisor, remainder];
    }
    return { steps, result: gcd(a, b) };
}
