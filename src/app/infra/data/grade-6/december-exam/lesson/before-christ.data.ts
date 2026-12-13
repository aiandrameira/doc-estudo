import type { QuestionSetDto } from "@domain/schemas";

export const BEFORE_CHRIST_QUIZ: QuestionSetDto = {
    id: "lesson-before-christ",
    title: "Questões de datas a.C.",
    isReinforcement: false,
    sections: [
        { title: "Básico · 1 a 6", start: 0 },
        { title: "Médio · 7 a 14", start: 6 },
        { title: "Desafio · 15 a 20", start: 14 },
    ],
    questions: [
        {
            id: "1",
            prompt: "O que significa a sigla d.C.?",
            options: ["depois de Cristo", "data comum", "década cristã", "data do calendário"],
            answer: "A",
            explanation:
                "No nosso calendário, o nascimento de Cristo é o ponto de partida. Os anos depois dele são d.C. (depois de Cristo) e os anteriores são a.C. (antes de Cristo). Nos anos d.C. quase nunca escrevemos a sigla: 2026 é o mesmo que 2026 d.C.",
        },
        {
            id: "2",
            prompt: "Qual destas datas é a mais antiga?",
            options: ["100 a.C.", "800 a.C.", "300 a.C.", "50 d.C."],
            answer: "B",
            explanation:
                "Antes de Cristo, contamos de trás para frente: quanto maior o número, mais longe do nascimento de Cristo e mais antigo. 800 a.C. aconteceu antes de 300 a.C. e de 100 a.C. Qualquer data d.C. é mais recente que todas as a.C.",
        },
        {
            id: "3",
            prompt: "Qual destas datas é a mais recente?",
            options: ["1000 a.C.", "500 a.C.", "20 a.C.", "700 a.C."],
            answer: "C",
            explanation:
                "Nas datas a.C., quanto menor o número, mais perto do nascimento de Cristo e mais recente. 20 a.C. está a só 20 anos do ano 1, então é a mais recente das quatro.",
        },
        {
            id: "4",
            prompt: "Nos anos antes de Cristo, com o passar do tempo, os números:",
            options: ["aumentam", "não mudam", "são contados só em séculos", "diminuem, até chegar ao ano 1 a.C."],
            answer: "D",
            explanation: "A contagem a.C. é como uma contagem regressiva: 500, 499, 498... até 1 a.C. Depois o tempo segue para 1 d.C., 2 d.C. e os números voltam a aumentar.",
        },
        {
            id: "5",
            prompt: "Que ano vem logo depois do ano 1 a.C.?",
            options: ["o ano 0", "1 d.C.", "2 a.C.", "2 d.C."],
            answer: "B",
            explanation:
                "No nosso calendário não existe ano zero: de 1 a.C. se passa direto para 1 d.C. Isso acontece porque, quando esse calendário foi criado, o número zero ainda não era usado na Europa.",
        },
        {
            id: "6",
            prompt: "Os primeiros Jogos Olímpicos (776 a.C.) e a fundação lendária de Roma (753 a.C.): qual veio primeiro?",
            options: ["os Jogos Olímpicos", "a fundação de Roma", "aconteceram no mesmo ano", "não dá para saber"],
            answer: "A",
            explanation:
                "As duas datas são a.C., então a de número maior é a mais antiga: 776 é maior que 753. Os Jogos vieram primeiro, 23 anos antes da fundação de Roma (776 − 753 = 23).",
        },
        {
            id: "7",
            prompt: "Quantos anos se passaram de 500 a.C. até 200 a.C.?",
            options: ["700", "300", "250", "200"],
            answer: "B",
            explanation: "Quando as duas datas são a.C., subtraímos: 500 − 200 = 300 anos. O 700 é o erro de quem soma: só se soma quando uma data é a.C. e a outra é d.C.",
        },
        {
            id: "8",
            prompt: "Quantos anos se passaram de 100 a.C. até 200 d.C.?",
            options: ["100", "200", "300", "2.000"],
            answer: "C",
            explanation:
                "Quando uma data é a.C. e a outra é d.C., somamos: de 100 a.C. até o nascimento de Cristo são cerca de 100 anos, e de lá até 200 d.C. são mais 200. Total: 100 + 200 = 300 anos.",
        },
        {
            id: "9",
            prompt: "O ano 450 a.C. pertence a qual século?",
            options: ["V a.C.", "IV a.C.", "XLV a.C.", "V d.C."],
            answer: "A",
            explanation:
                "A regra é a mesma dos anos d.C.: 450 não termina em 00, então pegamos o algarismo das centenas (4) e somamos 1, o que dá século 5, ou seja, V. Como a data é antes de Cristo, fica século V a.C.",
        },
        {
            id: "10",
            prompt: "Em qual ano começa e em qual termina o século III a.C.?",
            options: [
                "Começa em 201 a.C. e termina em 300 a.C.",
                "Começa em 300 a.C. e termina em 201 a.C.",
                "Começa em 3 a.C. e termina em 300 a.C.",
                "Começa em 300 d.C. e termina em 201 d.C.",
            ],
            answer: "B",
            explanation:
                "Como os anos a.C. diminuem com o tempo, o século III a.C. começa no ano mais antigo (300 a.C.) e termina no mais recente (201 a.C.). É o contrário do século III d.C., que vai de 201 a 300.",
        },
        {
            id: "11",
            prompt: "A Grande Pirâmide de Gizé foi construída por volta de 2560 a.C. Em 2026, há quantos anos, aproximadamente, ela existe?",
            options: ["cerca de 534 anos", "cerca de 2.560 anos", "cerca de 2.026 anos", "cerca de 4.600 anos"],
            answer: "D",
            explanation: "Uma data é a.C. e a outra é d.C., então somamos: 2.560 + 2.026 = 4.586, ou seja, cerca de 4.600 anos. O 534 é o erro de quem subtrai (2.560 − 2.026).",
        },
        {
            id: "12",
            prompt: "Segundo a lenda, Roma foi fundada em 753 a.C. A República começou em 509 a.C. Quantos anos durou a Monarquia romana?",
            options: ["1.262 anos", "254 anos", "244 anos", "344 anos"],
            answer: "C",
            explanation: "As duas datas são a.C., então subtraímos: 753 − 509 = 244 anos. Dica para a conta: de 509 até 753 faltam 244 (509 + 244 = 753).",
        },
        {
            id: "13",
            prompt: "O imperador Augusto nasceu em 63 a.C. e morreu em 14 d.C. Com quantos anos, aproximadamente, ele morreu?",
            options: ["49", "63", "14", "77"],
            answer: "D",
            explanation:
                "Uma data é a.C. e a outra é d.C., então somamos: 63 + 14 = 77. Como não existe ano zero, a conta exata daria um ano a menos (76), mas na escola usamos a soma para calcular de forma aproximada.",
        },
        {
            id: "14",
            prompt: "Qual é a ordem correta, da data mais antiga para a mais recente?",
            options: ["27 a.C., 509 a.C., 776 a.C.", "776 a.C., 509 a.C., 27 a.C.", "509 a.C., 776 a.C., 27 a.C.", "27 a.C., 776 a.C., 509 a.C."],
            answer: "B",
            explanation:
                "Nas datas a.C., a mais antiga tem o maior número. Do maior para o menor: 776 (primeiros Jogos Olímpicos), 509 (começo da República Romana) e 27 (começo do Império Romano).",
        },
        {
            id: "15",
            prompt: "O Código de Hamurábi é de cerca de 1750 a.C., e os primeiros Jogos Olímpicos são de 776 a.C. Quantos anos, aproximadamente, separam os dois?",
            options: ["974", "2.526", "1.026", "776"],
            answer: "A",
            explanation: "As duas datas são a.C., então subtraímos: 1.750 − 776 = 974 anos. O 2.526 é o erro de quem soma as duas datas a.C.",
        },
        {
            id: "16",
            prompt: "Um vaso grego foi feito no século V a.C. Qual destas datas pode ser a da sua fabricação?",
            options: ["550 a.C.", "350 a.C.", "450 a.C.", "450 d.C."],
            answer: "C",
            explanation:
                "O século V a.C. vai de 500 a.C. a 401 a.C. Só 450 a.C. está nesse intervalo. 550 a.C. é do século VI a.C., 350 a.C. é do século IV a.C., e 450 d.C. é depois de Cristo.",
        },
        {
            id: "17",
            prompt: "Quantos séculos se passaram entre 500 a.C. e 1500 d.C.?",
            options: ["10", "20", "15", "25"],
            answer: "B",
            explanation: "Uma data é a.C. e a outra é d.C., então somamos os anos: 500 + 1.500 = 2.000 anos. Como cada século tem 100 anos: 2.000 ÷ 100 = 20 séculos.",
        },
        {
            id: "18",
            prompt: "Em 2026, um arqueólogo diz que um objeto tem cerca de 2.500 anos. De que ano, aproximadamente, ele é?",
            options: ["474 d.C.", "4.526 a.C.", "2.500 a.C.", "474 a.C."],
            answer: "D",
            explanation:
                "Voltando 2.026 anos chegamos perto do nascimento de Cristo. Ainda faltam 2.500 − 2.026 = 474 anos para voltar, e esses anos são antes de Cristo. Então o objeto é de cerca de 474 a.C.",
        },
        {
            id: "19",
            prompt: "Qual destas afirmações é verdadeira?",
            options: [
                "O século I a.C. vem logo antes do século I d.C.",
                "300 a.C. é mais recente que 200 a.C.",
                "Existe o ano zero no nosso calendário",
                "Os anos a.C. e d.C. são contados no mesmo sentido",
            ],
            answer: "A",
            explanation:
                "O século I a.C. vai de 100 a.C. a 1 a.C., e logo depois começa o século I d.C. (de 1 a 100). As outras afirmações são falsas: 300 a.C. é mais antigo que 200 a.C., não há ano zero, e a contagem a.C. é de trás para frente.",
        },
        {
            id: "20",
            prompt: "Atenas criou a democracia por volta de 508 a.C., e o Império Romano começou em 27 a.C. Qual veio primeiro, e quantos anos antes?",
            options: ["O Império Romano, 481 anos antes", "A democracia ateniense, 481 anos antes", "A democracia ateniense, 535 anos antes", "Os dois aconteceram juntos"],
            answer: "B",
            explanation:
                "As duas datas são a.C., então a de número maior é a mais antiga: 508 a.C., a democracia em Atenas. Para a distância, subtraímos: 508 − 27 = 481 anos. O 535 é o erro de quem soma.",
        },
    ],
};
