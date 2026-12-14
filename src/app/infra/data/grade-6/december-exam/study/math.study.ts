import { TpSubject } from "@domain/enums";

import { makeStudy, q } from "../../../helpers";

const S = TpSubject.Math;

export const STUDY_NATURAL_NUMBERS = makeStudy(S, {
    id: "natural-numbers",
    title: "Números naturais e operações",
    intro: "Números naturais são os que usamos para contar: 0, 1, 2, 3, 4… Com eles fazemos as quatro operações. O segredo da prova é saber qual operação usar em cada problema e em que ordem fazer as contas.",
    blocks: [
        {
            type: "text",
            title: "O que são números naturais",
            paragraphs: [
                "A sequência dos números naturais começa no **0** e não tem fim: 0, 1, 2, 3, 4, 5… Todo número natural tem um **sucessor** (o que vem depois, +1) e, menos o zero, um **antecessor** (o que vem antes, −1).",
                "Exemplo: o sucessor de 99 é 100 e o antecessor de 1 000 é 999.",
            ],
        },
        {
            type: "table",
            title: "Quando usar cada operação",
            headers: ["Operação", "Ideia", "Palavras que aparecem no problema"],
            rows: [
                ["Adição (+)", "Juntar, acrescentar", "ganhou, a mais, total, juntos"],
                ["Subtração (−)", "Tirar, comparar, quanto falta", "perdeu, gastou, sobrou, a diferença, quanto falta"],
                ["Multiplicação (×)", "Somar parcelas iguais várias vezes", "cada, vezes, o dobro, o triplo, caixas com"],
                ["Divisão (÷)", "Repartir em partes iguais", "dividir igualmente, cada um recebe, metade, quantos grupos"],
            ],
        },
        {
            type: "text",
            title: "A ordem das operações",
            paragraphs: ["Quando uma expressão tem várias operações, não se faz da esquerda para a direita de qualquer jeito. Existe uma ordem que vale no mundo inteiro:"],
        },
        {
            type: "list",
            ordered: true,
            items: [
                "Primeiro o que está dentro dos **parênteses ( )**, depois **colchetes [ ]** e por último **chaves { }**.",
                "Depois as **potências** e **raízes**.",
                "Depois **multiplicação e divisão**, na ordem em que aparecem (da esquerda para a direita).",
                "Por último **adição e subtração**, também da esquerda para a direita.",
            ],
        },
        {
            type: "example",
            title: "Exemplo 1 · Expressão",
            statement: "Calcule 20 − 3 × 4 + 6.",
            steps: ["A multiplicação vem antes: 3 × 4 = 12.", "Agora fica 20 − 12 + 6.", "Da esquerda para a direita: 20 − 12 = 8 e 8 + 6 = 14."],
            answer: "14",
        },
        {
            type: "example",
            title: "Exemplo 2 · Com parênteses",
            statement: "Calcule (20 − 3) × 4 + 6.",
            steps: ["Primeiro os parênteses: 20 − 3 = 17.", "Depois a multiplicação: 17 × 4 = 68.", "Por fim: 68 + 6 = 74."],
            answer: "74. Repare como os parênteses mudaram o resultado do exemplo 1.",
        },
        {
            type: "example",
            title: "Exemplo 3 · Problema com duas etapas",
            statement: "Lucas tinha R$ 50,00. Comprou 3 cadernos de R$ 12,00 cada. Quanto sobrou?",
            steps: ["Etapa 1, quanto gastou: 3 × 12 = 36 reais.", "Etapa 2, quanto sobrou: 50 − 36 = 14 reais."],
            answer: "Sobraram R$ 14,00.",
        },
        {
            type: "example",
            title: "Exemplo 4 · Divisão com resto",
            statement: "Uma professora tem 38 alunos e quer formar grupos de 5. Quantos grupos completos ela forma e quantos alunos sobram?",
            steps: ["38 ÷ 5 = 7, porque 7 × 5 = 35.", "Resto: 38 − 35 = 3."],
            answer: "7 grupos completos e sobram 3 alunos.",
        },
        {
            type: "callout",
            tone: "tip",
            title: "Leia o problema duas vezes",
            text: "Na primeira leitura, entenda a história. Na segunda, sublinhe os números e a pergunta. Muitos erros acontecem porque a pessoa responde uma etapa só, e não o que foi perguntado.",
        },
        {
            type: "callout",
            tone: "warning",
            text: "Em 10 + 2 × 5, a resposta **não** é 60. Primeiro 2 × 5 = 10, depois 10 + 10 = **20**.",
        },
    ],
    questions: [
        q("Qual é o sucessor de 1 999?", ["1 998", "2 000", "2 999", "1 990"], "B", "O sucessor é o número que vem logo depois: 1 999 + 1 = 2 000."),
        q("Quanto é 18 + 6 ÷ 3?", ["8", "20", "24", "12"], "B", "A divisão vem antes da adição: 6 ÷ 3 = 2. Depois 18 + 2 = 20."),
        q("Quanto é (18 + 6) ÷ 3?", ["8", "20", "24", "14"], "A", "Primeiro os parênteses: 18 + 6 = 24. Depois 24 ÷ 3 = 8."),
        q("Quanto é 5 × 4 − 2 × 3?", ["54", "14", "48", "26"], "B", "Faça as duas multiplicações primeiro: 5 × 4 = 20 e 2 × 3 = 6. Depois 20 − 6 = 14."),
        q(
            "Ana comprou 4 pacotes de figurinhas com 6 figurinhas em cada e ganhou mais 5 do irmão. Com quantas figurinhas ficou?",
            ["15", "24", "29", "30"],
            "C",
            "Primeiro 4 × 6 = 24 figurinhas dos pacotes. Depois 24 + 5 = 29.",
        ),
        q(
            "Uma escola vai levar 156 alunos a um passeio em ônibus de 40 lugares. Quantos ônibus são necessários para levar todos?",
            ["3", "4", "5", "6"],
            "B",
            "156 ÷ 40 = 3 e sobram 36 alunos. Esses 36 também precisam de lugar, então é preciso mais um ônibus: 4.",
        ),
        q(
            "Pedro tinha R$ 100,00, gastou R$ 35,00 no mercado e R$ 28,00 na farmácia. Quanto sobrou?",
            ["R$ 63,00", "R$ 37,00", "R$ 47,00", "R$ 73,00"],
            "B",
            "Gastou 35 + 28 = 63 reais. Sobrou 100 − 63 = 37 reais.",
        ),
        q("Quanto é 2 × [10 − (3 + 2)]?", ["10", "15", "18", "30"], "A", "Parênteses: 3 + 2 = 5. Colchetes: 10 − 5 = 5. Multiplicação: 2 × 5 = 10."),
        q(
            "Uma caixa tem 12 ovos. Quantos ovos há em 7 caixas e meia dúzia avulsa?",
            ["84", "90", "96", "78"],
            "B",
            "7 caixas: 7 × 12 = 84 ovos. Meia dúzia são 6 ovos. Total: 84 + 6 = 90.",
        ),
        q(
            "Em uma divisão, o divisor é 6, o quociente é 9 e o resto é 4. Qual é o dividendo?",
            ["54", "58", "60", "50"],
            "B",
            "Dividendo = divisor × quociente + resto = 6 × 9 + 4 = 54 + 4 = 58.",
        ),
    ],
});

export const STUDY_POWERS = makeStudy(S, {
    id: "powers-and-roots",
    title: "Potenciação e raiz quadrada",
    intro: "Potência é um jeito curto de escrever uma multiplicação de fatores iguais. A raiz quadrada é o caminho de volta: descobrir qual número, vezes ele mesmo, dá o valor pedido.",
    blocks: [
        {
            type: "text",
            title: "Como se lê uma potência",
            paragraphs: [
                "Em **2³**, o 2 é a **base** (o número que se repete) e o 3 é o **expoente** (quantas vezes ele aparece na multiplicação).",
                "2³ = 2 × 2 × 2 = **8**. Lemos “dois elevado ao cubo” ou “dois elevado à terceira potência”.",
            ],
        },
        {
            type: "callout",
            tone: "warning",
            title: "O erro mais comum",
            text: "2³ **não** é 2 × 3 = 6. O expoente diz quantas vezes a base é multiplicada por ela mesma: 2 × 2 × 2 = 8.",
        },
        {
            type: "table",
            title: "Casos especiais",
            headers: ["Caso", "Regra", "Exemplo"],
            rows: [
                ["Expoente 2", "Quadrado do número", "5² = 5 × 5 = 25"],
                ["Expoente 3", "Cubo do número", "4³ = 4 × 4 × 4 = 64"],
                ["Expoente 1", "Dá a própria base", "9¹ = 9"],
                ["Expoente 0", "Dá 1 (base diferente de zero)", "7⁰ = 1"],
                ["Base 10", "1 seguido de tantos zeros quanto o expoente", "10⁴ = 10 000"],
                ["Base 1", "Sempre dá 1", "1⁸ = 1"],
            ],
        },
        {
            type: "text",
            title: "Raiz quadrada",
            paragraphs: [
                "A raiz quadrada de um número é o valor que, **multiplicado por ele mesmo**, dá esse número. O símbolo é **√**.",
                "√49 = 7, porque 7 × 7 = 49. Os números que têm raiz quadrada exata são chamados de **quadrados perfeitos**.",
            ],
        },
        {
            type: "table",
            title: "Quadrados perfeitos para decorar",
            headers: ["Número", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
            rows: [["Quadrado", "1", "4", "9", "16", "25", "36", "49", "64", "81", "100", "121", "144"]],
        },
        {
            type: "example",
            title: "Exemplo 1 · Calcular potência",
            statement: "Quanto é 3⁴?",
            steps: ["3⁴ = 3 × 3 × 3 × 3.", "3 × 3 = 9; 9 × 3 = 27; 27 × 3 = 81."],
            answer: "81",
        },
        {
            type: "example",
            title: "Exemplo 2 · Raiz quadrada",
            statement: "Quanto é √81 + √16?",
            steps: ["√81 = 9, porque 9 × 9 = 81.", "√16 = 4, porque 4 × 4 = 16.", "9 + 4 = 13."],
            answer: "13",
        },
        {
            type: "example",
            title: "Exemplo 3 · Expressão com potência",
            statement: "Calcule 2 + 3² × 2.",
            steps: ["Potência primeiro: 3² = 9.", "Depois a multiplicação: 9 × 2 = 18.", "Por fim a adição: 2 + 18 = 20."],
            answer: "20",
        },
        {
            type: "example",
            title: "Exemplo 4 · Problema",
            statement: "Um terreno quadrado tem área de 64 m². Quanto mede cada lado?",
            steps: ["A área do quadrado é lado × lado.", "Qual número vezes ele mesmo dá 64? √64 = 8."],
            answer: "Cada lado mede 8 m.",
        },
        {
            type: "callout",
            tone: "remember",
            text: "Na ordem das operações, **potências e raízes vêm antes** da multiplicação e da divisão.",
        },
    ],
    questions: [
        q("Quanto é 5³?", ["15", "125", "25", "53"], "B", "5³ = 5 × 5 × 5 = 25 × 5 = 125. Não é 5 × 3."),
        q(
            "Em 7⁴, qual é a base e qual é o expoente?",
            ["Base 4, expoente 7", "Base 7, expoente 4", "Base 28, expoente 1", "Base 7, expoente 7"],
            "B",
            "A base é o número que se repete (7) e o expoente é o número pequeno em cima (4): 7 × 7 × 7 × 7.",
        ),
        q("Quanto é 10⁵?", ["50", "1 000", "100 000", "10 000"], "C", "Potência de base 10: é 1 seguido de 5 zeros = 100 000."),
        q("Quanto vale 9⁰?", ["0", "9", "1", "90"], "C", "Todo número diferente de zero elevado a 0 dá 1."),
        q("Qual é a raiz quadrada de 121?", ["11", "12", "60,5", "10"], "A", "11 × 11 = 121, então √121 = 11."),
        q("Qual destes números é um quadrado perfeito?", ["50", "72", "90", "144"], "D", "144 = 12 × 12. Os outros não são resultado de um número vezes ele mesmo."),
        q("Quanto é 4² + 2³?", ["14", "24", "16", "20"], "B", "4² = 16 e 2³ = 8. 16 + 8 = 24."),
        q("Quanto é 50 − 6²?", ["14", "1 936", "38", "44"], "A", "Potência primeiro: 6² = 36. Depois 50 − 36 = 14."),
        q("Quanto é √100 × √9?", ["30", "19", "90", "13"], "A", "√100 = 10 e √9 = 3. 10 × 3 = 30."),
        q(
            "Uma praça quadrada tem 49 m² de área. Quanto mede o lado dela?",
            ["7 m", "12,25 m", "24,5 m", "9 m"],
            "A",
            "Área do quadrado = lado × lado. O número que vezes ele mesmo dá 49 é 7.",
        ),
    ],
});

export const STUDY_MULTIPLES = makeStudy(S, {
    id: "multiples-and-divisors",
    title: "Múltiplos e divisores",
    intro: "Múltiplos são os resultados da tabuada de um número. Divisores são os números que dividem outro sem deixar resto. Com isso resolvemos problemas de MMC (coisas que se repetem e se encontram) e MDC (dividir em grupos iguais do maior tamanho possível).",
    blocks: [
        {
            type: "text",
            title: "Múltiplos e divisores",
            paragraphs: [
                "Os **múltiplos** de 4 são 0, 4, 8, 12, 16, 20… (a tabuada do 4 sem fim).",
                "Os **divisores** de 12 são 1, 2, 3, 4, 6 e 12, porque todos dividem 12 sem sobrar resto. Dizemos que 12 é **divisível** por eles.",
            ],
        },
        {
            type: "table",
            title: "Regras de divisibilidade",
            headers: ["Divisível por", "Quando", "Exemplo"],
            rows: [
                ["2", "Termina em número par (0, 2, 4, 6, 8)", "346"],
                ["3", "A soma dos algarismos é divisível por 3", "123 → 1 + 2 + 3 = 6"],
                ["5", "Termina em 0 ou 5", "785"],
                ["9", "A soma dos algarismos é divisível por 9", "729 → 7 + 2 + 9 = 18"],
                ["10", "Termina em 0", "1 230"],
            ],
        },
        {
            type: "text",
            title: "Números primos",
            paragraphs: [
                "Um número é **primo** quando tem **exatamente dois divisores**: o 1 e ele mesmo. Os primeiros primos são 2, 3, 5, 7, 11, 13, 17, 19, 23, 29…",
                "O **1 não é primo** (só tem um divisor) e o **2 é o único primo par**.",
            ],
        },
        {
            type: "text",
            title: "MMC: mínimo múltiplo comum",
            paragraphs: [
                "É o **menor múltiplo** (diferente de zero) que dois números têm em comum. Aparece em problemas de coisas que **se repetem e voltam a acontecer juntas**: ônibus que saem juntos, remédios, luzes que piscam.",
            ],
        },
        {
            type: "example",
            title: "Exemplo 1 · MMC",
            statement: "Um ônibus passa a cada 6 minutos e outro a cada 8 minutos. Eles saíram juntos às 7h. Quando saem juntos de novo?",
            steps: ["Múltiplos de 6: 6, 12, 18, **24**, 30…", "Múltiplos de 8: 8, 16, **24**, 32…", "O primeiro em comum é 24."],
            answer: "Depois de 24 minutos, às 7h24.",
        },
        {
            type: "text",
            title: "MDC: máximo divisor comum",
            paragraphs: ["É o **maior divisor** que dois números têm em comum. Aparece em problemas de **dividir em partes iguais do maior tamanho possível**, sem sobrar nada."],
        },
        {
            type: "example",
            title: "Exemplo 2 · MDC",
            statement: "Tenho 18 balas e 24 pirulitos. Quero montar saquinhos iguais, com o maior número possível de saquinhos e sem sobrar nada. Quantos saquinhos monto?",
            steps: [
                "Divisores de 18: 1, 2, 3, **6**, 9, 18.",
                "Divisores de 24: 1, 2, 3, 4, **6**, 8, 12, 24.",
                "O maior em comum é 6.",
                "Cada saquinho: 18 ÷ 6 = 3 balas e 24 ÷ 6 = 4 pirulitos.",
            ],
            answer: "6 saquinhos, cada um com 3 balas e 4 pirulitos.",
        },
        {
            type: "example",
            title: "Exemplo 3 · Divisibilidade",
            statement: "O número 2 345 é divisível por 3? E por 5?",
            steps: ["Soma dos algarismos: 2 + 3 + 4 + 5 = 14. 14 não é divisível por 3.", "Termina em 5, então é divisível por 5."],
            answer: "Não é divisível por 3, mas é divisível por 5.",
        },
        {
            type: "callout",
            tone: "tip",
            title: "MMC ou MDC?",
            text: "“Quando vão se encontrar de novo?”, “de quanto em quanto tempo acontecem juntos?” → **MMC**. “Dividir em partes iguais, o maior possível, sem sobrar” → **MDC**.",
        },
    ],
    questions: [
        q("Qual destes números é múltiplo de 7?", ["45", "56", "64", "75"], "B", "56 = 7 × 8. Os outros não estão na tabuada do 7."),
        q(
            "Quais são todos os divisores de 18?",
            ["1, 2, 3, 6, 9, 18", "2, 3, 6, 9", "1, 3, 6, 18", "18, 36, 54"],
            "A",
            "Todos os números que dividem 18 sem resto: 1, 2, 3, 6, 9 e 18. A opção com 18, 36, 54 mostra múltiplos.",
        ),
        q(
            "O número 4 518 é divisível por 9?",
            ["Sim, porque termina em 8", "Não, porque é par", "Sim, porque 4 + 5 + 1 + 8 = 18", "Não, porque 4 + 5 + 1 + 8 = 18 é par"],
            "C",
            "Pela regra do 9, somamos os algarismos: 4 + 5 + 1 + 8 = 18, que é divisível por 9.",
        ),
        q("Qual destes números é primo?", ["21", "27", "29", "33"], "C", "29 só é divisível por 1 e por ele mesmo. 21 = 3 × 7, 27 = 3 × 9 e 33 = 3 × 11."),
        q(
            "Sobre o número 1, é correto dizer que:",
            ["É o menor número primo", "Não é primo nem composto", "É primo e par", "É divisível por todos os números"],
            "B",
            "Um primo precisa ter exatamente dois divisores. O 1 tem um só, então não é primo. O menor primo é o 2.",
        ),
        q("Qual é o MMC de 4 e 6?", ["24", "2", "12", "10"], "C", "Múltiplos de 4: 4, 8, 12… Múltiplos de 6: 6, 12… O menor em comum é 12."),
        q("Qual é o MDC de 12 e 30?", ["6", "3", "60", "2"], "A", "Divisores de 12: 1, 2, 3, 4, 6, 12. Divisores de 30: 1, 2, 3, 5, 6, 10, 15, 30. O maior em comum é 6."),
        q(
            "Uma luz pisca a cada 10 segundos e outra a cada 15 segundos. Piscaram juntas agora. Depois de quantos segundos piscam juntas de novo?",
            ["25", "30", "5", "150"],
            "B",
            "É um problema de MMC. Múltiplos de 10: 10, 20, 30… Múltiplos de 15: 15, 30… O primeiro em comum é 30.",
        ),
        q(
            "Uma costureira tem duas fitas, de 20 cm e 28 cm. Quer cortá-las em pedaços iguais, do maior tamanho possível, sem sobra. Qual o tamanho de cada pedaço?",
            ["2 cm", "4 cm", "8 cm", "140 cm"],
            "B",
            "É MDC. Divisores de 20: 1, 2, 4, 5, 10, 20. Divisores de 28: 1, 2, 4, 7, 14, 28. O maior em comum é 4 cm.",
        ),
        q(
            "Qual número é divisível por 2, por 3 e por 5 ao mesmo tempo?",
            ["35", "45", "50", "60"],
            "D",
            "60 termina em 0 (divisível por 2 e por 5) e 6 + 0 = 6 é divisível por 3. Os outros falham em alguma regra.",
        ),
    ],
});

export const STUDY_FRACTIONS = makeStudy(S, {
    id: "fractions",
    title: "Frações",
    intro: "Fração representa partes de um inteiro que foi dividido em partes iguais. Aqui você revê como ler, comparar, simplificar, somar e calcular a fração de uma quantidade. A aula de frações tem um laboratório para praticar com desenhos.",
    blocks: [
        {
            type: "text",
            title: "As partes de uma fração",
            paragraphs: [
                "Em **3/4**, o número de baixo (**denominador**, 4) diz em quantas partes iguais o inteiro foi dividido. O de cima (**numerador**, 3) diz quantas partes foram consideradas.",
                "Uma pizza cortada em 8 fatias, da qual você comeu 3: você comeu **3/8** da pizza.",
            ],
        },
        {
            type: "text",
            title: "Frações equivalentes e simplificação",
            paragraphs: [
                "Frações **equivalentes** representam a mesma quantidade: 1/2 = 2/4 = 4/8. Para achá-las, multiplique ou divida em cima e embaixo **pelo mesmo número**.",
                "**Simplificar** é dividir numerador e denominador pelo mesmo número até não dar mais: 12/18 → ÷6 → **2/3**.",
            ],
        },
        {
            type: "table",
            title: "Comparar frações",
            headers: ["Situação", "Como comparar", "Exemplo"],
            rows: [
                ["Mesmo denominador", "Maior numerador = maior fração", "5/7 > 3/7"],
                ["Mesmo numerador", "Menor denominador = maior fração (pedaços maiores)", "1/3 > 1/5"],
                ["Tudo diferente", "Transforme em frações com o mesmo denominador", "2/3 = 8/12 e 3/4 = 9/12, então 3/4 > 2/3"],
            ],
        },
        {
            type: "text",
            title: "Somar e subtrair",
            paragraphs: [
                "Com o **mesmo denominador**, some ou subtraia só os numeradores e mantenha o denominador: 2/9 + 5/9 = **7/9**.",
                "Com **denominadores diferentes**, primeiro transforme em frações equivalentes com o mesmo denominador (use o MMC).",
            ],
        },
        {
            type: "example",
            title: "Exemplo 1 · Denominadores diferentes",
            statement: "Quanto é 1/4 + 1/2?",
            steps: ["1/2 é o mesmo que 2/4.", "1/4 + 2/4 = 3/4."],
            answer: "3/4",
        },
        {
            type: "text",
            title: "Fração de uma quantidade",
            paragraphs: ["Para calcular **3/5 de 40**: divida pelo denominador e multiplique pelo numerador. 40 ÷ 5 = 8 e 8 × 3 = **24**."],
        },
        {
            type: "example",
            title: "Exemplo 2 · Fração de quantidade",
            statement: "Uma turma tem 32 alunos e 3/4 foram ao passeio. Quantos alunos foram?",
            steps: ["32 ÷ 4 = 8 (cada quarto tem 8 alunos).", "3 quartos: 8 × 3 = 24."],
            answer: "24 alunos.",
        },
        {
            type: "example",
            title: "Exemplo 3 · Quanto sobrou (o problema da Paula)",
            statement: "Paula gastou 1/4 do dinheiro com lanche e 1/2 com um livro. Sobraram R$ 30,00. Quanto ela tinha?",
            steps: ["Ela gastou 1/4 + 2/4 = 3/4 do dinheiro.", "Então sobrou 1/4 do dinheiro, que vale R$ 30,00.", "Se 1/4 vale 30, o inteiro (4/4) vale 4 × 30 = 120."],
            answer: "Paula tinha R$ 120,00.",
        },
        {
            type: "callout",
            tone: "warning",
            text: "**Nunca** some os denominadores: 1/4 + 1/2 **não** é 2/6. Primeiro deixe os denominadores iguais.",
        },
    ],
    questions: [
        q(
            "Uma barra de chocolate tem 10 quadradinhos. Joana comeu 3. Que fração ela comeu?",
            ["3/7", "7/10", "3/10", "10/3"],
            "C",
            "O inteiro tem 10 partes (denominador) e ela comeu 3 (numerador): 3/10.",
        ),
        q("Qual fração é equivalente a 2/3?", ["4/5", "6/9", "3/4", "2/6"], "B", "Multiplicando em cima e embaixo por 3: 2 × 3 = 6 e 3 × 3 = 9. Então 6/9 = 2/3."),
        q("Qual é a forma simplificada de 15/20?", ["3/4", "5/10", "1/5", "3/5"], "A", "Dividindo 15 e 20 por 5: 15 ÷ 5 = 3 e 20 ÷ 5 = 4. Fica 3/4."),
        q(
            "Qual fração é a maior?",
            ["1/8", "1/3", "1/6", "1/5"],
            "B",
            "Com o mesmo numerador, ganha o menor denominador, porque o inteiro foi dividido em menos partes e cada pedaço é maior: 1/3.",
        ),
        q("Quanto é 3/8 + 4/8?", ["7/16", "7/8", "1/8", "12/8"], "B", "Mesmo denominador: soma os numeradores (3 + 4 = 7) e mantém o 8. Resultado 7/8."),
        q("Quanto é 5/6 − 1/3?", ["4/3", "1/2", "4/6", "1/6"], "B", "1/3 = 2/6. Então 5/6 − 2/6 = 3/6, que simplificado é 1/2."),
        q("Quanto é 2/5 de 35?", ["7", "14", "21", "70"], "B", "35 ÷ 5 = 7 e 7 × 2 = 14."),
        q("Num pomar com 48 árvores, 1/6 são laranjeiras. Quantas laranjeiras há?", ["6", "8", "12", "42"], "B", "1/6 de 48 é 48 ÷ 6 = 8 laranjeiras."),
        q(
            "Marcos leu 2/5 de um livro na segunda e 1/5 na terça. Que fração do livro ainda falta ler?",
            ["3/5", "2/5", "1/5", "3/10"],
            "B",
            "Ele leu 2/5 + 1/5 = 3/5. O livro todo é 5/5, então faltam 5/5 − 3/5 = 2/5.",
        ),
        q(
            "Rita gastou 1/3 do dinheiro e ainda tem R$ 40,00. Quanto ela tinha no começo?",
            ["R$ 60,00", "R$ 120,00", "R$ 80,00", "R$ 53,00"],
            "A",
            "Se gastou 1/3, sobraram 2/3, que valem 40. Então 1/3 vale 40 ÷ 2 = 20 e o inteiro (3/3) vale 3 × 20 = 60.",
        ),
    ],
});

export const STUDY_DECIMALS = makeStudy(S, {
    id: "decimals-and-percent",
    title: "Decimais e porcentagem",
    intro: "Números decimais aparecem o tempo todo no dinheiro (R$ 4,75) e nas medidas (1,5 m). Porcentagem é uma fração com denominador 100. Saber calcular 10%, 25% e 50% de cabeça resolve quase todas as questões.",
    blocks: [
        {
            type: "text",
            title: "Lendo números decimais",
            paragraphs: [
                "A vírgula separa a parte inteira da parte decimal. Em **3,25**: 3 inteiros, 2 **décimos** e 5 **centésimos**. Lemos “três inteiros e vinte e cinco centésimos”.",
                "0,1 = 1/10 (um décimo); 0,01 = 1/100 (um centésimo); 0,5 = 5/10 = 1/2.",
            ],
        },
        {
            type: "text",
            title: "Somar e subtrair decimais",
            paragraphs: ["Coloque **vírgula embaixo de vírgula** e complete com zeros se precisar. Depois faça a conta normal e mantenha a vírgula no lugar."],
        },
        {
            type: "example",
            title: "Exemplo 1 · Troco",
            statement: "Comprei um lanche de R$ 7,35 e paguei com R$ 10,00. Qual o troco?",
            steps: ["Vírgula embaixo de vírgula: 10,00 − 7,35.", "10,00 − 7,35 = 2,65."],
            answer: "R$ 2,65",
        },
        {
            type: "text",
            title: "Multiplicar decimais",
            paragraphs: [
                "Multiplique como se não houvesse vírgula. Depois conte quantas casas decimais os fatores têm juntos e coloque a vírgula no resultado com esse mesmo número de casas.",
                "Multiplicar por **10, 100, 1 000** é só andar a vírgula **1, 2 ou 3 casas para a direita**: 3,47 × 10 = 34,7.",
            ],
        },
        {
            type: "example",
            title: "Exemplo 2 · Multiplicação",
            statement: "Um caderno custa R$ 4,50. Quanto custam 3 cadernos?",
            steps: ["45 × 3 = 135.", "4,50 tem duas casas decimais, então o resultado também: 13,50."],
            answer: "R$ 13,50",
        },
        {
            type: "text",
            title: "Porcentagem",
            paragraphs: ["**%** quer dizer “por cem”. 30% = 30/100. Alguns valores são fáceis de calcular de cabeça:"],
        },
        {
            type: "table",
            headers: ["Porcentagem", "Fração", "Como calcular", "Exemplo com 80"],
            rows: [
                ["50%", "1/2", "Divida por 2", "80 ÷ 2 = 40"],
                ["25%", "1/4", "Divida por 4", "80 ÷ 4 = 20"],
                ["10%", "1/10", "Divida por 10", "80 ÷ 10 = 8"],
                ["20%", "2/10", "10% vezes 2", "8 × 2 = 16"],
                ["75%", "3/4", "25% vezes 3", "20 × 3 = 60"],
                ["100%", "1", "O valor todo", "80"],
            ],
        },
        {
            type: "example",
            title: "Exemplo 3 · Desconto",
            statement: "Um tênis de R$ 120,00 está com 25% de desconto. Quanto vou pagar?",
            steps: ["25% de 120 = 120 ÷ 4 = 30 reais de desconto.", "120 − 30 = 90."],
            answer: "R$ 90,00",
        },
        {
            type: "callout",
            tone: "warning",
            text: "Desconto **diminui** o preço; aumento ou juros **somam**. Sempre confira se a pergunta quer o valor do desconto ou o preço final.",
        },
        {
            type: "callout",
            tone: "tip",
            text: "Para comparar decimais, iguale as casas: 0,5 e 0,45 viram 0,50 e 0,45. Então **0,5 é maior**.",
        },
    ],
    questions: [
        q("Como se escreve “dois inteiros e sete centésimos”?", ["2,7", "2,07", "2,70", "27,0"], "B", "Centésimos ocupam a segunda casa depois da vírgula: 2,07."),
        q("Qual número é o maior?", ["0,8", "0,75", "0,089", "0,79"], "A", "Igualando as casas: 0,800; 0,750; 0,089; 0,790. O maior é 0,8."),
        q("Quanto é 12,5 + 3,75?", ["15,80", "16,25", "15,125", "16,30"], "B", "Vírgula embaixo de vírgula: 12,50 + 3,75 = 16,25."),
        q("Ganhei R$ 20,00 e gastei R$ 13,45. Quanto sobrou?", ["R$ 7,55", "R$ 6,55", "R$ 7,45", "R$ 6,45"], "B", "20,00 − 13,45 = 6,55."),
        q("Quanto é 2,35 × 100?", ["23,5", "235", "2 350", "0,0235"], "B", "Multiplicar por 100 é andar a vírgula 2 casas para a direita: 235."),
        q("Um suco custa R$ 3,25. Quanto custam 4 sucos?", ["R$ 12,00", "R$ 13,00", "R$ 12,25", "R$ 13,25"], "B", "325 × 4 = 1 300. Com duas casas decimais: 13,00."),
        q("Quanto é 10% de 350?", ["3,5", "35", "350", "10"], "B", "10% é dividir por 10: 350 ÷ 10 = 35."),
        q("Quanto é 75% de 40?", ["10", "20", "30", "35"], "C", "25% de 40 = 40 ÷ 4 = 10. 75% é três vezes isso: 30."),
        q(
            "Uma bicicleta de R$ 600,00 teve desconto de 20%. Qual o preço com desconto?",
            ["R$ 120,00", "R$ 480,00", "R$ 580,00", "R$ 720,00"],
            "B",
            "10% de 600 = 60, então 20% = 120 de desconto. Preço final: 600 − 120 = 480.",
        ),
        q("Numa sala de 30 alunos, 50% são meninas. Quantas meninas há?", ["50", "20", "15", "10"], "C", "50% é a metade: 30 ÷ 2 = 15 meninas."),
    ],
});
