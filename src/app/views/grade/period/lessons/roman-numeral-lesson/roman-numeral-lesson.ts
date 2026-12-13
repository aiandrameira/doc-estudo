import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { fromRoman, isSubtractive, isValidRoman, ROMAN_MAX, romanParts, toRoman } from "@core/utils";

import { PageSection } from "../../components";

type RomanChip = { roman: string; value: string; highlight: boolean };

function chip(value: number): RomanChip {
    return { roman: toRoman(value), value: value.toLocaleString("pt-BR"), highlight: isSubtractive(value) };
}

@Component({
    selector: "app-roman-numeral-lesson",
    imports: [PageSection],
    templateUrl: "./roman-numeral-lesson.html",
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RomanNumeralLesson {
    protected readonly symbols = [
        { roman: "I", value: "1" },
        { roman: "V", value: "5" },
        { roman: "X", value: "10" },
        { roman: "L", value: "50" },
        { roman: "C", value: "100" },
        { roman: "D", value: "500" },
        { roman: "M", value: "1.000" },
    ];
    protected readonly table = [
        { label: "Unidades", chips: [1, 2, 3, 4, 5, 6, 7, 8, 9].map(chip) },
        { label: "Dezenas", chips: [10, 20, 30, 40, 50, 60, 70, 80, 90].map(chip) },
        { label: "Centenas", chips: [100, 200, 300, 400, 500, 600, 700, 800, 900].map(chip) },
        { label: "Milhares", chips: [1000, 2000, 3000].map(chip) },
    ];
    protected readonly pairs = [
        { roman: "IV", value: "5 − 1 = 4" },
        { roman: "IX", value: "10 − 1 = 9" },
        { roman: "XL", value: "50 − 10 = 40" },
        { roman: "XC", value: "100 − 10 = 90" },
        { roman: "CD", value: "500 − 100 = 400" },
        { roman: "CM", value: "1.000 − 100 = 900" },
    ];
    protected readonly mistakes = [
        { wrong: "IIII", right: "IV", why: "I repete no máximo 3 vezes" },
        { wrong: "XXXX", right: "XL", why: "X repete no máximo 3 vezes" },
        { wrong: "VV", right: "X", why: "V nunca repete" },
        { wrong: "IC", right: "XCIX", why: "I só subtrai de V e X (99 = 90 + 9)" },
        { wrong: "IM", right: "CMXCIX", why: "999 = 900 + 90 + 9" },
        { wrong: "XIX = 21", right: "XIX = 19", why: "I antes do X subtrai: X + IX" },
    ];

    protected readonly numberInput = signal("1994");
    protected readonly romanInput = signal("XLVII");

    protected readonly numberResult = computed(() => {
        const value = parseInt(this.numberInput().replace(/\D/g, ""), 10);
        if (!value || value < 1 || value > ROMAN_MAX) return { error: `Use um número de 1 a ${ROMAN_MAX}.`, roman: "", parts: [] as RomanChip[], sum: "" };
        const parts = romanParts(value);
        return {
            error: null,
            roman: toRoman(value),
            parts: parts.map(chip),
            sum: `${parts.map(part => part.toLocaleString("pt-BR")).join(" + ")} = ${value.toLocaleString("pt-BR")}`,
        };
    });

    protected readonly romanResult = computed(() => {
        const text = this.romanInput().toUpperCase().replace(/\s/g, "");
        if (!text) return { error: "Digite um número romano, como XLVII.", value: "", hint: "" };
        if (!/^[IVXLCDM]+$/.test(text)) return { error: "Use só as letras I, V, X, L, C, D e M.", value: "", hint: "" };
        if (!isValidRoman(text)) {
            const number = fromRoman(text);
            const hint = number > 0 && number <= ROMAN_MAX ? `Talvez você quis escrever ${toRoman(number)} = ${number.toLocaleString("pt-BR")}.` : "";
            return { error: `"${text}" quebra alguma regra.`, value: "", hint };
        }
        return { error: null, value: fromRoman(text).toLocaleString("pt-BR"), hint: "" };
    });

    protected setNumber(event: Event): void {
        this.numberInput.set((event.target as HTMLInputElement).value);
    }

    protected setRoman(event: Event): void {
        this.romanInput.set((event.target as HTMLInputElement).value);
    }
}
