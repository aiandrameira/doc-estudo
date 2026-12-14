import { makeQuestionSet, q } from "../../../helpers";

export const GCD_QUIZ = makeQuestionSet({
    id: "lesson-gcd",
    title: "Questões de MDC",
    sections: [
        { title: "Básico · 1 a 6", start: 0 },
        { title: "Médio · 7 a 14", start: 6 },
        { title: "Desafio · 15 a 20", start: 14 },
    ],
    questions: [
        q(
            "O que significa MDC?",
            ["Mínimo Divisor Comum", "Máximo Divisor Comum", "Múltiplo Divisor Comum", "Máximo Dobro Comum"],
            "B",
            "MDC é o Máximo Divisor Comum: o maior número que divide os dois ao mesmo tempo.",
        ),
        q(
            "Quais são os divisores de 12?",
            ["1, 2, 3, 4, 6, 12", "12, 24, 36, 48", "2, 3, 4, 6", "1, 2, 4, 8, 12"],
            "A",
            "São todos os números que dividem 12 sem resto: 1, 2, 3, 4, 6 e 12. A lista 12, 24, 36… mostra múltiplos.",
        ),
        q(
            "Quais são os divisores comuns de 12 e 18?",
            ["1, 2, 3, 6", "1, 2, 3, 4, 6", "2, 3, 6, 9", "6, 12, 18"],
            "A",
            "Divisores de 12: 1, 2, 3, 4, 6, 12. De 18: 1, 2, 3, 6, 9, 18. Em comum: 1, 2, 3 e 6.",
        ),
        q("Qual é o MDC de 12 e 18?", ["3", "6", "36", "2"], "B", "Dos divisores comuns (1, 2, 3, 6), o maior é 6."),
        q("Qual é o MDC de 8 e 20?", ["2", "4", "40", "8"], "B", "Divisores de 8: 1, 2, 4, 8. De 20: 1, 2, 4, 5, 10, 20. O maior em comum é 4."),
        q("Qual é o MDC de 7 e 10?", ["1", "7", "70", "17"], "A", "7 é primo e não divide 10. O único divisor comum é 1."),
        q(
            "Na decomposição simultânea para o MDC, devemos dividir:",
            [
                "Por qualquer número, até chegar a 1",
                "Os dois números ao mesmo tempo, só por primos que dividem os dois",
                "Só o maior número",
                "Por primos que dividem pelo menos um dos números",
            ],
            "B",
            "No MDC, só vale primo que divide os dois. Dividir por primo que divide pelo menos um é a regra do MMC.",
        ),
        q(
            "Na decomposição simultânea de 24 e 36, os primos usados foram 2, 2 e 3. Qual é o MDC?",
            ["7", "12", "72", "6"],
            "B",
            "O MDC é a multiplicação dos primos usados: 2 × 2 × 3 = 12.",
        ),
        q("Qual é o MDC de 30 e 45?", ["5", "15", "90", "3"], "B", "30 e 45 ÷ 3 → 10 e 15 ÷ 5 → 2 e 3. Primos usados: 3 e 5. MDC = 15."),
        q("Qual é o MDC de 48 e 60?", ["6", "12", "24", "240"], "B", "48 e 60 ÷ 2 → 24 e 30 ÷ 2 → 12 e 15 ÷ 3 → 4 e 5. MDC = 2 × 2 × 3 = 12."),
        q(
            "Nas divisões sucessivas de 84 por 36: 84 ÷ 36 dá resto 12; 36 ÷ 12 dá resto 0. Qual é o MDC?",
            ["36", "12", "84", "3"],
            "B",
            "Quando o resto chega a zero, o último divisor (12) é o MDC.",
        ),
        q(
            "Um aluno calculou o MDC de 16 e 40 e achou 80. O que dá para concluir?",
            ["Está certo", "Está errado: o MDC nunca é maior que o menor número", "Está certo, porque 80 é múltiplo dos dois", "Está errado: o MDC é sempre 1"],
            "B",
            "80 é um múltiplo comum (isso seria MMC). O MDC de 16 e 40 é 8, que não passa de 16.",
        ),
        q(
            "Qual problema se resolve com MDC?",
            [
                "Dois ônibus saem juntos; quando saem juntos de novo?",
                "Dividir 20 lápis e 30 canetas em kits iguais, o maior número de kits sem sobra",
                "Uma luz pisca a cada 4 s e outra a cada 6 s",
                "Remédios a cada 6 e 8 horas",
            ],
            "B",
            "Repartir em grupos iguais, o maior número possível, sem sobra → MDC. As outras opções são de MMC.",
        ),
        q(
            "Se o MDC de dois números é 1, dizemos que eles são:",
            ["Primos entre si", "Múltiplos", "Iguais", "Pares"],
            "A",
            "Números com MDC igual a 1 não têm divisor comum além do 1: são primos entre si (como 8 e 15).",
        ),
        q(
            "Tenho 24 balas e 36 chocolates para montar saquinhos iguais, o maior número possível, sem sobra. Quantos saquinhos monto?",
            ["6", "12", "60", "72"],
            "B",
            "É o MDC de 24 e 36, que é 12. Cada saquinho terá 2 balas e 3 chocolates.",
        ),
        q(
            "No problema anterior (24 balas, 36 chocolates, 12 saquinhos), quantos doces vão em cada saquinho?",
            ["5", "6", "12", "3"],
            "A",
            "Cada saquinho: 24 ÷ 12 = 2 balas e 36 ÷ 12 = 3 chocolates. Total: 5 doces.",
        ),
        q(
            "Duas fitas medem 60 cm e 84 cm. Quero cortá-las em pedaços iguais, do maior tamanho possível, sem sobra. Qual o tamanho de cada pedaço?",
            ["6 cm", "12 cm", "24 cm", "420 cm"],
            "B",
            "MDC(60, 84): ÷2 → 30 e 42; ÷2 → 15 e 21; ÷3 → 5 e 7. MDC = 2 × 2 × 3 = 12 cm.",
        ),
        q(
            "Um terreno retangular de 18 m por 30 m será dividido em quadrados iguais, os maiores possíveis. Qual o lado de cada quadrado?",
            ["3 m", "6 m", "9 m", "90 m"],
            "B",
            "O lado precisa dividir 18 e 30 sem sobra e ser o maior possível: MDC(18, 30) = 6 m.",
        ),
        q(
            "Uma professora tem 32 alunos do 6º A e 40 do 6º B. Quer formar grupos com o mesmo número de alunos, sem misturar as turmas, com o maior número possível de alunos por grupo. Quantos alunos em cada grupo?",
            ["4", "8", "16", "72"],
            "B",
            "O tamanho do grupo precisa dividir 32 e 40: MDC(32, 40) = 8 alunos por grupo (4 grupos no A e 5 no B).",
        ),
        q(
            "Qual é o MDC de 12, 18 e 30?",
            ["3", "6", "2", "180"],
            "B",
            "Divisores comuns aos três: 1, 2, 3 e 6. O maior é 6. Na decomposição: ÷2 → 6, 9, 15; ÷3 → 2, 3, 5. MDC = 2 × 3 = 6.",
        ),
    ],
});
