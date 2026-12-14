import type { QuestionSetDto } from "@domain/schemas";

export const FRACTION_QUIZ: QuestionSetDto = {
    id: "lesson-fraction",
    title: "Questões de frações",
    isReinforcement: false,
    sections: [
        { title: "Básico · 1 a 6", start: 0 },
        { title: "Médio · 7 a 14", start: 6 },
        { title: "Desafio · 15 a 20", start: 14 },
        { title: "Método borboleta · 21 a 30", start: 20 },
    ],
    questions: [
        {
            id: "1",
            prompt: "Na fração 3/5, o que o número 5 indica?",
            options: ["Quantas partes pegamos", "Em quantas partes iguais o inteiro foi dividido", "O resultado da conta", "Quantas partes sobraram"],
            answer: "B",
            explanation:
                "O número de baixo é o denominador: diz em quantas partes iguais o inteiro foi dividido (5). O número de cima é o numerador: diz quantas dessas partes estamos pegando (3).",
        },
        {
            id: "2",
            prompt: "Como se lê a fração 2/3?",
            options: ["dois terços", "dois três", "três meios", "dois trinta"],
            answer: "A",
            explanation:
                'Lemos primeiro o numerador (dois) e depois o nome do denominador: 3 é "terço". Como são dois, fica no plural: dois terços. 2 = meio, 3 = terço, 4 = quarto, 5 = quinto.',
        },
        {
            id: "3",
            prompt: "Uma barra de chocolate tem 8 pedaços iguais. Comi 3. Que fração da barra eu comi?",
            options: ["8/3", "3/5", "3/8", "5/8"],
            answer: "C",
            explanation: "A barra foi dividida em 8 partes (denominador) e comi 3 delas (numerador): 3/8. O 5/8 é o que sobrou, e 8/3 está de cabeça para baixo.",
        },
        {
            id: "4",
            prompt: "Como se lê a fração 5/12?",
            options: ["cinco doze", "cinco doze avos", "doze quintos", "cinco e doze"],
            answer: "B",
            explanation:
                'Quando o denominador é maior que 10 (sem contar 100 e 1.000), lemos o número e acrescentamos "avos": 5/12 é cinco doze avos; 3/15 é três quinze avos. Para 10, 100 e 1.000 usamos décimo, centésimo e milésimo.',
        },
        {
            id: "5",
            prompt: "Qual fração é equivalente a 1/2, ou seja, representa a mesma quantidade?",
            options: ["2/3", "1/4", "2/1", "4/8"],
            answer: "D",
            explanation:
                "Multiplicando o numerador e o denominador de 1/2 por 4: 1 × 4 = 4 e 2 × 4 = 8, temos 4/8. É a metade do mesmo jeito: 4 de 8 pedaços. Frações equivalentes mudam os números, mas não a quantidade.",
        },
        {
            id: "6",
            prompt: "Quanto é 1/5 de 35?",
            options: ["5", "7", "30", "175"],
            answer: "B",
            explanation: "1/5 de alguma coisa é dividir por 5: 35 ÷ 5 = 7. Como o numerador é 1, não precisa multiplicar depois. Se fosse 2/5 de 35, seria 7 × 2 = 14.",
        },
        {
            id: "7",
            prompt: "Simplifique a fração 8/12 ao máximo.",
            options: ["2/3", "4/6", "1/2", "3/4"],
            answer: "A",
            explanation:
                "Dividimos em cima e embaixo pelo mesmo número. Por 2: 8/12 = 4/6. De novo por 2: 4/6 = 2/3. Não dá mais para dividir os dois pelo mesmo número, então 2/3 é a forma mais simples. Dava para ir direto dividindo por 4.",
        },
        {
            id: "8",
            prompt: "Qual é maior: 2/5 ou 2/7?",
            options: ["2/7", "2/5", "são iguais", "não dá para comparar"],
            answer: "B",
            explanation:
                "As duas pegam 2 pedaços, mas o tamanho do pedaço muda. Dividir em 5 dá pedaços maiores do que dividir em 7. Então 2/5 é maior. Com o mesmo numerador, quanto menor o denominador, maior a fração.",
        },
        {
            id: "9",
            prompt: "Quanto é 3/7 + 2/7?",
            options: ["5/14", "6/7", "5/7", "1/7"],
            answer: "C",
            explanation:
                "Com o mesmo denominador, somamos só os numeradores: 3 + 2 = 5, e mantemos o 7. O denominador não se soma porque o tamanho do pedaço continua o mesmo: são sétimos. 3 sétimos + 2 sétimos = 5 sétimos.",
        },
        {
            id: "10",
            prompt: "Quanto é 1/2 + 1/3?",
            options: ["2/5", "2/6", "1/6", "5/6"],
            answer: "D",
            explanation:
                "Os denominadores são diferentes, então transformamos as duas em sextos (6 é o MMC de 2 e 3): 1/2 = 3/6 e 1/3 = 2/6. Agora somamos: 3/6 + 2/6 = 5/6. O 2/5 é o erro mais comum: somar em cima e embaixo.",
        },
        {
            id: "11",
            prompt: "Quanto é 3/4 − 1/8?",
            options: ["2/4", "5/8", "2/8", "1/2"],
            answer: "B",
            explanation: "Transformamos 3/4 em oitavos: multiplicando por 2 em cima e embaixo, 3/4 = 6/8. Agora 6/8 − 1/8 = 5/8.",
        },
        {
            id: "12",
            prompt: "Quanto é 2/3 de 30?",
            options: ["10", "15", "20", "45"],
            answer: "C",
            explanation:
                "Primeiro dividimos pelo denominador: 30 ÷ 3 = 10 (isso é 1/3). Depois multiplicamos pelo numerador: 10 × 2 = 20. Regra: divide pelo de baixo e multiplica pelo de cima.",
        },
        {
            id: "13",
            prompt: "A fração 3/4 corresponde a que porcentagem?",
            options: ["75%", "34%", "43%", "25%"],
            answer: "A",
            explanation:
                "Porcentagem é uma fração com denominador 100. Multiplicando 3/4 por 25 em cima e embaixo: 75/100 = 75%. Vale decorar: 1/2 = 50%, 1/4 = 25%, 3/4 = 75% e 1/10 = 10%.",
        },
        {
            id: "14",
            prompt: "Qual é a ordem do menor para o maior: 1/2, 1/4 e 3/4?",
            options: ["1/2, 1/4, 3/4", "3/4, 1/2, 1/4", "1/4, 1/2, 3/4", "1/4, 3/4, 1/2"],
            answer: "C",
            explanation:
                "Escrevendo tudo em quartos: 1/2 = 2/4. Então temos 1/4, 2/4 e 3/4, e com o mesmo denominador basta olhar o numerador: 1 < 2 < 3. Em porcentagem: 25%, 50% e 75%.",
        },
        {
            id: "15",
            prompt: "João gastou 2/5 da mesada e sobraram R$ 60,00. Qual era o valor da mesada?",
            options: ["R$ 150,00", "R$ 100,00", "R$ 24,00", "R$ 90,00"],
            answer: "B",
            explanation:
                "Divida a mesada em 5 partes. Ele gastou 2, então sobraram 3 partes, que valem R$ 60,00. Cada parte vale 60 ÷ 3 = 20 reais, e a mesada inteira (5 partes) vale 5 × 20 = R$ 100,00. Conferindo: gastou 40 e sobraram 60.",
        },
        {
            id: "16",
            prompt: "Numa turma, 1/3 dos alunos vai de ônibus, 1/2 vai a pé e o restante vai de carro. Que fração da turma vai de carro?",
            options: ["1/6", "2/5", "5/6", "1/5"],
            answer: "A",
            explanation:
                "A turma toda é 6/6. Transformando em sextos: 1/3 = 2/6 e 1/2 = 3/6. Juntos, ônibus e a pé são 2/6 + 3/6 = 5/6. O que falta para o inteiro é 6/6 − 5/6 = 1/6.",
        },
        {
            id: "17",
            prompt: "Uma caixa d'água estava com 3/4 da capacidade. Foi usada uma quantidade igual a 1/2 da capacidade. Com quanto ela ficou?",
            options: ["1/2", "2/6", "1/4", "5/4"],
            answer: "C",
            explanation: "Subtraímos: 3/4 − 1/2. Transformando 1/2 em quartos: 1/2 = 2/4. Então 3/4 − 2/4 = 1/4. Ela ficou com um quarto da capacidade.",
        },
        {
            id: "18",
            prompt: "Ana leu 2/5 de um livro no sábado e 1/3 no domingo. Ainda faltam 32 páginas. Quantas páginas tem o livro?",
            options: ["96", "160", "80", "120"],
            answer: "D",
            explanation:
                "Primeiro somamos o que ela leu, usando quinze avos (MMC de 5 e 3): 2/5 = 6/15 e 1/3 = 5/15, total 11/15. Faltam 4/15, que são 32 páginas. Cada 1/15 vale 32 ÷ 4 = 8 páginas, e o livro todo (15/15) tem 15 × 8 = 120 páginas.",
        },
        {
            id: "19",
            prompt: "Um pai dividiu R$ 120,00 entre três filhos. Bia ficou com 1/3 e Caio com 1/4. O resto ficou com Davi. Quanto Davi recebeu?",
            options: ["R$ 50,00", "R$ 70,00", "R$ 40,00", "R$ 30,00"],
            answer: "A",
            explanation:
                "Calculamos cada parte: 1/3 de 120 = 120 ÷ 3 = 40 (Bia) e 1/4 de 120 = 120 ÷ 4 = 30 (Caio). Juntos receberam 40 + 30 = 70. O que sobrou para Davi: 120 − 70 = R$ 50,00.",
        },
        {
            id: "20",
            prompt: "Paula tinha R$ 120,00. Se ela tivesse gastado só a metade (1/2) num tênis, quanto teria sobrado?",
            options: ["R$ 30,00", "R$ 90,00", "R$ 60,00", "R$ 120,00"],
            answer: "C",
            explanation: "Metade de 120 é 120 ÷ 2 = 60. Se gastasse 60, sobrariam 120 − 60 = R$ 60,00. Repare que gastar metade sempre deixa a outra metade.",
        },
        {
            id: "21",
            prompt: "Use o método borboleta: quanto é 1/2 + 1/3?",
            options: ["2/5", "5/6", "1/6", "3/5"],
            answer: "B",
            explanation: "Asas: 1 × 3 = 3 e 1 × 2 = 2. Corpo: 2 × 3 = 6. Antenas: 3 + 2 = 5. Resultado: 5/6.",
        },
        {
            id: "22",
            prompt: "Use o método borboleta: quanto é 2/3 + 1/4?",
            options: ["3/7", "3/12", "11/12", "9/12"],
            answer: "C",
            explanation: "Asas: 2 × 4 = 8 e 1 × 3 = 3. Corpo: 3 × 4 = 12. Antenas: 8 + 3 = 11. Resultado: 11/12.",
        },
        {
            id: "23",
            prompt: "Use o método borboleta: quanto é 3/4 − 1/3?",
            options: ["5/12", "2/1", "2/7", "13/12"],
            answer: "A",
            explanation: "Asas: 3 × 3 = 9 e 1 × 4 = 4. Corpo: 4 × 3 = 12. Antenas, subtraindo: 9 − 4 = 5. Resultado: 5/12.",
        },
        {
            id: "24",
            prompt: "No método borboleta para 2/5 + 1/3, quanto vale o “corpo” (o novo denominador)?",
            options: ["8", "6", "11", "15"],
            answer: "D",
            explanation: "O corpo é a multiplicação dos denominadores: 5 × 3 = 15.",
        },
        {
            id: "25",
            prompt: "Em 3/7 + 2/5, quais são os resultados das duas asas?",
            options: ["6 e 35", "21 e 10", "15 e 14", "5 e 9"],
            answer: "C",
            explanation: "As asas multiplicam em X: 3 × 5 = 15 e 2 × 7 = 14. O resultado da soma seria 29/35.",
        },
        {
            id: "26",
            prompt: "Pela borboleta, 1/2 + 1/4 dá 6/8. Qual é o resultado simplificado?",
            options: ["6/8 não dá para simplificar", "3/4", "2/6", "1/3"],
            answer: "B",
            explanation: "6 e 8 podem ser divididos por 2: 6/8 = 3/4. Na borboleta, sempre confira se dá para simplificar no final.",
        },
        {
            id: "27",
            prompt: "Usando a borboleta para comparar, qual é maior: 3/5 ou 4/7?",
            options: ["4/7, porque 20 é menor", "São iguais", "4/7, porque 7 é maior que 5", "3/5, porque 3 × 7 = 21 é maior que 4 × 5 = 20"],
            answer: "D",
            explanation: "Multiplicando em X: 3 × 7 = 21 (lado de 3/5) e 4 × 5 = 20 (lado de 4/7). O lado com o número maior é a fração maior: 3/5.",
        },
        {
            id: "28",
            prompt: "Use o método borboleta: quanto é 5/6 − 1/4? (simplifique)",
            options: ["7/12", "4/2", "4/10", "1/2"],
            answer: "A",
            explanation: "Asas: 5 × 4 = 20 e 1 × 6 = 6. Corpo: 6 × 4 = 24. Antenas: 20 − 6 = 14. Resultado 14/24, que simplificado (÷2) dá 7/12.",
        },
        {
            id: "29",
            prompt: "Lucas fez 1/3 + 1/5 = 2/8. O que está errado?",
            options: ["Nada, ele acertou", "Deveria dar 1/8", "Ele somou os numeradores e também os denominadores; o certo é 8/15", "Ele só esqueceu de simplificar"],
            answer: "C",
            explanation: "Denominadores nunca se somam. Pela borboleta: 1 × 5 + 1 × 3 = 8 em cima e 3 × 5 = 15 embaixo: 8/15.",
        },
        {
            id: "30",
            prompt: "João comeu 1/4 de uma pizza e Maria comeu 2/5. Que fração da pizza eles comeram juntos?",
            options: ["3/9", "13/20", "3/20", "7/20"],
            answer: "B",
            explanation: "Pela borboleta: asas 1 × 5 = 5 e 2 × 4 = 8; corpo 4 × 5 = 20; antenas 5 + 8 = 13. Juntos comeram 13/20.",
        },
    ],
};
