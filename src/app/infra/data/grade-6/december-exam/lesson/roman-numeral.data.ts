import type { QuestionSetDto } from "@domain/schemas";

export const ROMAN_NUMERAL_QUIZ: QuestionSetDto = {
    id: "lesson-roman-numeral",
    title: "Questões de números romanos",
    isReinforcement: false,
    sections: [
        { title: "Básico · 1 a 6", start: 0 },
        { title: "Médio · 7 a 14", start: 6 },
        { title: "Desafio · 15 a 20", start: 14 },
    ],
    questions: [
        {
            id: "1",
            prompt: "Quanto vale o símbolo L?",
            options: ["5", "50", "500", "100"],
            answer: "B",
            explanation:
                "Os sete símbolos são I (1), V (5), X (10), L (50), C (100), D (500) e M (1.000). O L vale 50. Uma dica é decorar em pares: V é metade de X, L é metade de C e D é metade de M.",
        },
        {
            id: "2",
            prompt: "Qual é o número romano para 8?",
            options: ["IIX", "VIIII", "VIII", "XIII"],
            answer: "C",
            explanation:
                "8 = 5 + 3, então escrevemos V seguido de III: VIII. Não existe IIX (só um I pode vir antes do X para subtrair) e VIIII repete o I quatro vezes, o que não é permitido.",
        },
        {
            id: "3",
            prompt: "Quanto vale XIV?",
            options: ["16", "14", "15", "6"],
            answer: "B",
            explanation: "Separamos em X (10) e IV (4). IV vale 4 porque o I antes do V subtrai: 5 − 1. Então 10 + 4 = 14. Se fosse XVI, o I estaria depois e somaria: 16.",
        },
        {
            id: "4",
            prompt: "Qual é o número romano para 40?",
            options: ["XL", "XXXX", "LX", "IL"],
            answer: "A",
            explanation:
                "40 é 50 − 10, então o X vem antes do L: XL. XXXX está errado porque o X não pode se repetir quatro vezes. LX vale 60 (50 + 10), e IL não existe, porque o I só pode subtrair de V e X.",
        },
        {
            id: "5",
            prompt: "Quanto vale LXX?",
            options: ["30", "52", "120", "70"],
            answer: "D",
            explanation: "L = 50 e cada X = 10. Como os X estão depois do L, eles somam: 50 + 10 + 10 = 70.",
        },
        {
            id: "6",
            prompt: "Qual destes símbolos nunca pode ser repetido?",
            options: ["I", "X", "V", "C"],
            answer: "C",
            explanation:
                "V, L e D nunca se repetem, porque VV seria 10 (que já é X), LL seria 100 (que já é C) e DD seria 1.000 (que já é M). Os símbolos I, X, C e M podem se repetir até três vezes.",
        },
        {
            id: "7",
            prompt: "Qual é o número romano para 99?",
            options: ["IC", "XCIX", "LXXXXIX", "IXC"],
            answer: "B",
            explanation:
                "Separamos por casas: 99 = 90 + 9. 90 é XC (100 − 10) e 9 é IX (10 − 1). Juntando: XCIX. IC parece mais curto, mas está errado: o I só pode vir antes de V e X.",
        },
        {
            id: "8",
            prompt: "Quanto vale CDXLIV?",
            options: ["444", "644", "464", "446"],
            answer: "A",
            explanation:
                "Lemos em pares: CD = 400 (500 − 100), XL = 40 (50 − 10) e IV = 4 (5 − 1). Somando: 400 + 40 + 4 = 444. Quando um símbolo menor vem antes de um maior, eles formam um par que subtrai.",
        },
        {
            id: "9",
            prompt: "O século XVIII corresponde a qual período?",
            options: ["1601 a 1700", "1801 a 1900", "1701 a 1800", "1800 a 1899"],
            answer: "C",
            explanation:
                "XVIII = 10 + 5 + 3 = 18. O século 18 começa em 1701 e termina em 1800. Os séculos sempre começam num ano terminado em 01 e terminam num ano terminado em 00.",
        },
        {
            id: "10",
            prompt: "Num relógio com números romanos, o ponteiro das horas aponta para IX. Que horas são?",
            options: ["11 horas", "9 horas", "4 horas", "6 horas"],
            answer: "B",
            explanation: "IX = 10 − 1 = 9. Em relógios, fique atento: IX (9) e XI (11) usam os mesmos símbolos, mas o lugar do I muda tudo. Antes do X ele subtrai; depois, soma.",
        },
        {
            id: "11",
            prompt: "Qual é o número romano para 2026?",
            options: ["MMXXIV", "MMXVI", "MMXXXVI", "MMXXVI"],
            answer: "D",
            explanation: "Separamos: 2026 = 2000 + 20 + 6. 2000 = MM, 20 = XX e 6 = VI. Juntando: MMXXVI. Não há centenas, então não aparece nenhum C ou D.",
        },
        {
            id: "12",
            prompt: 'Dom Pedro II foi imperador do Brasil. O "II" depois do nome indica que ele foi:',
            options: ["o segundo imperador do Brasil chamado Pedro", "imperador por 2 anos", "pai de 2 filhos", "nascido no dia 2"],
            answer: "A",
            explanation:
                'Números romanos depois do nome de reis, rainhas e papas indicam a ordem: Dom Pedro I foi o primeiro imperador chamado Pedro e Dom Pedro II, o segundo. Lemos "Pedro segundo".',
        },
        {
            id: "13",
            prompt: "Quanto é XXV + XV? Dê a resposta em algarismos romanos.",
            options: ["XXXX", "XL", "LX", "XXXL"],
            answer: "B",
            explanation:
                "Primeiro passamos para algarismos: XXV = 25 e XV = 15. Somando: 25 + 15 = 40. Depois voltamos para romanos: 40 = XL. Juntar os símbolos (XXXXV...) não funciona: é preciso calcular e converter.",
        },
        {
            id: "14",
            prompt: "Qual destas escritas quebra as regras dos números romanos?",
            options: ["XIX", "XC", "VV", "MCD"],
            answer: "C",
            explanation: "O V nunca se repete: para 10, usamos X. As outras estão certas: XIX = 19, XC = 90 e MCD = 1.000 + 400 = 1.400.",
        },
        {
            id: "15",
            prompt: "Qual destes números é o maior?",
            options: ["XC", "LXXX", "XCIX", "CX"],
            answer: "D",
            explanation:
                "Convertendo: XC = 90, LXXX = 80, XCIX = 99 e CX = 110. O maior é CX. Cuidado: ter mais letras não quer dizer que o número é maior. LXXX tem 4 letras e vale menos que CX, que tem só 2.",
        },
        {
            id: "16",
            prompt: "Quanto vale MCMXCIX?",
            options: ["1999", "2099", "1899", "1909"],
            answer: "A",
            explanation: "Separamos em M (1.000), CM (900), XC (90) e IX (9). Somando: 1.000 + 900 + 90 + 9 = 1.999. O segredo é achar os pares que subtraem: CM, XC e IX.",
        },
        {
            id: "17",
            prompt: "Qual é o número romano para 3.888?",
            options: ["MMMCMLXXXVIII", "MMMDCCCXXCVIII", "MMMDCCCLXXXVIII", "MMMDDDLLLVVVIII"],
            answer: "C",
            explanation:
                "Por casas: 3.000 = MMM, 800 = DCCC (500 + 300), 80 = LXXX (50 + 30) e 8 = VIII. Juntando: MMMDCCCLXXXVIII. MMMCMLXXXVIII vale 3.988, e as outras opções quebram as regras (XXC não existe, e D, L e V não se repetem).",
        },
        {
            id: "18",
            prompt: "Ana nasceu em MMXV. Quantos anos ela completa em MMXXVI? Responda em romanos.",
            options: ["X", "XI", "IX", "XII"],
            answer: "B",
            explanation:
                "MMXV = 2015 e MMXXVI = 2026. A diferença é 2026 − 2015 = 11, que em romanos é XI (10 + 1). Problemas assim pedem três passos: converter, calcular e converter de volta.",
        },
        {
            id: "19",
            prompt: "Por que não se escreve IC para 99?",
            options: ["Porque IC vale 101", "Porque o C não existe", "Porque IC vale 990", "Porque o I só pode vir antes de V e X; o certo é XCIX"],
            answer: "D",
            explanation:
                "Existem só seis pares que subtraem: IV (4), IX (9), XL (40), XC (90), CD (400) e CM (900). O I só subtrai de V e X, o X só de L e C, e o C só de D e M. Por isso 99 é XC + IX = XCIX.",
        },
        {
            id: "20",
            prompt: "Quanto é (XL ÷ V) × III? Dê a resposta em algarismos romanos.",
            options: ["XXVI", "XVIII", "XXIV", "XXXIV"],
            answer: "C",
            explanation: "Convertendo: XL = 40, V = 5 e III = 3. Primeiro o parêntese: 40 ÷ 5 = 8. Depois 8 × 3 = 24. Em romanos, 24 = XX (20) + IV (4) = XXIV.",
        },
    ],
};
