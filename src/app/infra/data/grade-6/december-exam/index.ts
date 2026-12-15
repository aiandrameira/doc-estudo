import { TpLesson, TpPeriod, TpSubject } from "@domain/enums";
import type { PeriodDto } from "@domain/schemas";

import { DECEMBER_EXAM_FINAL } from "./exam.data";
import { BEFORE_CHRIST_QUIZ, FRACTION_QUIZ, GCD_QUIZ, LENGTH_PERIMETER_QUIZ, MIXTURES_QUIZ, ROMAN_NUMERAL_QUIZ } from "./lesson";
import {
    PRACTICE_ROUND_1,
    PRACTICE_ROUND_2,
    PRACTICE_ROUND_3,
    PRACTICE_ROUND_4,
    PRACTICE_ROUND_5,
    PRACTICE_ROUND_6,
    PRACTICE_ROUND_7,
    PRACTICE_ROUND_8,
    PRACTICE_ROUND_9,
    PRACTICE_ROUND_10,
    PRACTICE_ROUND_11,
    PRACTICE_ROUND_12,
    PRACTICE_ROUND_13,
    PRACTICE_ROUND_14,
    PRACTICE_ROUND_15,
    PRACTICE_ROUND_16,
    PRACTICE_ROUND_17,
} from "./practice";
import { DECEMBER_EXAM_SCHEDULE } from "./schedule.data";
import { DECEMBER_EXAM_SUBJECTS } from "./subject.data";

export const DECEMBER_EXAM: PeriodDto = {
    id: "december-exam",
    title: "Prova de dezembro",
    description: "Revisão do 6º ano para a prova (nova data a definir pela escola): 50 questões, 10 de cada matéria, com base nos livros da FTD.",
    type: TpPeriod.Exam,
    startDate: "2026-12-12",
    tip: "Estude 40 minutos e descanse 10. Confira os capítulos com o livro e o caderno. No simulado, a meta é 35 de 50 acertos (70%): é um treino, não uma garantia de nota.",
    schedule: DECEMBER_EXAM_SCHEDULE,
    subjects: DECEMBER_EXAM_SUBJECTS,
    lessons: [
        {
            id: TpLesson.Fraction,
            subject: TpSubject.Math,
            title: "Frações",
            description: "Ler, comparar, somar (com o método borboleta animado) e calcular fração de um valor, com o método da barra para descobrir o total.",
            quiz: FRACTION_QUIZ,
        },
        {
            id: TpLesson.RomanNumeral,
            subject: TpSubject.Math,
            title: "Números romanos",
            description: "Os 7 símbolos, as 4 regras, a tabela mágica e um conversor para treinar.",
            quiz: ROMAN_NUMERAL_QUIZ,
        },
        {
            id: TpLesson.BeforeChrist,
            subject: TpSubject.History,
            title: "Datas antes de Cristo",
            description: "Qual data é mais antiga, quando somar ou subtrair, séculos a.C. e uma calculadora do tempo.",
            quiz: BEFORE_CHRIST_QUIZ,
        },
        {
            id: TpLesson.Mixtures,
            subject: TpSubject.Science,
            title: "Misturas homogêneas e heterogêneas",
            description: "Como reconhecer cada tipo, contar as fases, as pegadinhas da prova e um jogo para treinar.",
            quiz: MIXTURES_QUIZ,
        },
        {
            id: TpLesson.Gcd,
            subject: TpSubject.Math,
            title: "MDC: máximo divisor comum",
            description: "Três métodos (listar divisores, decomposição simultânea e divisões sucessivas), animação passo a passo, calculadora e problemas.",
            quiz: GCD_QUIZ,
        },
        {
            id: TpLesson.LengthPerimeter,
            subject: TpSubject.Math,
            title: "Medidas de comprimento e perímetro",
            description: "km, m, cm e mm na escadinha, conversor passo a passo, perímetro animado, calculadora do terreno com portão e voltas de arame.",
            quiz: LENGTH_PERIMETER_QUIZ,
        },
    ],
    exam: DECEMBER_EXAM_FINAL,
    practices: [
        PRACTICE_ROUND_17,
        PRACTICE_ROUND_16,
        PRACTICE_ROUND_15,
        PRACTICE_ROUND_14,
        PRACTICE_ROUND_13,
        PRACTICE_ROUND_12,
        PRACTICE_ROUND_11,
        PRACTICE_ROUND_10,
        PRACTICE_ROUND_9,
        PRACTICE_ROUND_8,
        PRACTICE_ROUND_7,
        PRACTICE_ROUND_6,
        PRACTICE_ROUND_5,
        PRACTICE_ROUND_4,
        PRACTICE_ROUND_3,
        PRACTICE_ROUND_2,
        PRACTICE_ROUND_1,
    ],
};
