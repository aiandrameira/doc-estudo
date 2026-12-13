import { TpSubject } from "@domain/enums";
import type { ScheduleDayDto } from "@domain/schemas";

export const DECEMBER_EXAM_SCHEDULE: ScheduleDayDto[] = [
    {
        id: "saturday",
        title: "Sábado",
        date: "2026-12-12",
        focus: "Matemática e Ciências",
        subjects: [TpSubject.Math, TpSubject.Science],
        activities: [
            { id: "saturday-1", time: "9h00–9h40", text: "Matemática: operações, ordem das operações, potência e raiz quadrada" },
            { id: "saturday-2", time: "9h50–10h30", text: "Matemática: múltiplos, divisores, primos, MMC, MDC e frações" },
            { id: "saturday-3", time: "10h40–11h20", text: "Matemática: decimais, porcentagem, medidas, geometria, números romanos e gráficos" },
            { id: "saturday-4", time: "11h30–12h00", text: "Questionário de Matemática + correção" },
            { id: "saturday-5", time: "14h00–14h40", text: "Ciências: misturas, separação e transformações da matéria" },
            { id: "saturday-6", time: "14h50–15h30", text: "Ciências: célula, sistema nervoso, olho e sistema locomotor" },
            { id: "saturday-7", time: "15h40–16h20", text: "Ciências: camadas da Terra, rochas, fósseis e movimentos da Terra" },
            { id: "saturday-8", time: "16h30–17h00", text: "Questionário de Ciências + correção" },
        ],
    },
    {
        id: "sunday",
        title: "Domingo",
        date: "2026-12-13",
        focus: "Português e História",
        subjects: [TpSubject.Portuguese, TpSubject.History],
        activities: [
            { id: "sunday-1", time: "9h00–9h40", text: "Português: interpretação de texto e gêneros textuais" },
            { id: "sunday-2", time: "9h50–10h30", text: "Português: substantivo, adjetivo, artigo, numeral, verbo e pronome" },
            { id: "sunday-3", time: "10h40–11h20", text: "Português: pontuação, comparação e metáfora, formal e informal, acentuação" },
            { id: "sunday-4", time: "11h30–12h00", text: "Questionário de Português + correção" },
            { id: "sunday-5", time: "14h00–14h40", text: "História: tempo histórico, fontes e Pré-História" },
            { id: "sunday-6", time: "14h50–15h30", text: "História: Mesopotâmia, Egito, hebreus e fenícios" },
            { id: "sunday-7", time: "15h40–16h20", text: "História: Grécia, Roma e Idade Média" },
            { id: "sunday-8", time: "16h30–17h00", text: "Questionário de História + correção" },
        ],
    },
    {
        id: "monday",
        title: "Segunda",
        date: "2026-12-14",
        focus: "Geografia, revisão e simulado",
        subjects: [TpSubject.Geography],
        activities: [
            { id: "monday-1", time: "8h30–9h10", text: "Geografia: paisagem, orientação, escala, latitude e longitude" },
            { id: "monday-2", time: "9h20–10h00", text: "Geografia: Sistema Solar, relevo, hidrografia, clima e biomas" },
            { id: "monday-3", time: "10h10–10h40", text: "Questionário de Geografia + correção" },
            { id: "monday-4", time: "10h50–11h40", text: "Refazer as questões erradas no sábado e no domingo" },
            { id: "monday-5", time: "14h00–16h30", text: "Simulado de 50 questões, cronometrado, sem consulta" },
            { id: "monday-6", time: "16h40–17h20", text: "Correção do simulado e revisão rápida só dos erros" },
            { id: "monday-7", time: "Noite", text: "Separar material (lápis, borracha, caneta) e dormir cedo" },
        ],
    },
];
