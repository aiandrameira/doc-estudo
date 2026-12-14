import { TpSubject } from "@domain/enums";

import { makeStudy, q } from "../../../helpers";

const S = TpSubject.Science;

export const STUDY_LOCOMOTOR = makeStudy(S, {
    id: "locomotor-system",
    title: "Sistema locomotor",
    intro: "Andar, correr, escrever e até sorrir dependem do sistema locomotor: ossos, músculos e articulações trabalhando juntos, sob o comando do sistema nervoso.",
    blocks: [
        {
            type: "table",
            title: "As partes do sistema locomotor",
            headers: ["Parte", "Função"],
            rows: [
                ["Ossos (esqueleto)", "Sustentam o corpo, protegem órgãos e servem de apoio para os músculos. O adulto tem cerca de 206 ossos"],
                ["Músculos", "Contraem e relaxam, puxando os ossos e produzindo movimento"],
                ["Articulações", "Junções entre os ossos; muitas permitem movimento (joelho, cotovelo, ombro)"],
                ["Tendões", "Prendem os músculos aos ossos"],
            ],
        },
        {
            type: "table",
            title: "Ossos que protegem órgãos",
            headers: ["Osso", "Protege"],
            rows: [
                ["Crânio", "Encéfalo"],
                ["Costelas (caixa torácica)", "Coração e pulmões"],
                ["Coluna vertebral", "Medula espinal"],
            ],
        },
        {
            type: "table",
            title: "Tipos de músculo",
            headers: ["Tipo", "Controle", "Onde"],
            rows: [
                ["Esquelético", "**Voluntário** (a gente decide)", "Presos aos ossos: braços, pernas"],
                ["Liso", "Involuntário", "Órgãos internos: estômago, intestino"],
                ["Cardíaco", "Involuntário", "Coração"],
            ],
        },
        {
            type: "text",
            title: "Como acontece um movimento",
            paragraphs: [
                "O **encéfalo** manda uma ordem pelos **nervos**; o **músculo** contrai e puxa o **osso** pelo **tendão**; a **articulação** permite que o osso se mova. Por isso os sistemas nervoso e locomotor trabalham juntos.",
            ],
        },
        {
            type: "callout",
            tone: "tip",
            text: "Para ossos e músculos saudáveis: alimentos com **cálcio**, um pouco de **sol** (vitamina D), **atividade física** e **boa postura** ao sentar e carregar a mochila.",
        },
    ],
    questions: [
        q(
            "Quais estruturas formam o sistema locomotor?",
            ["Coração e vasos", "Ossos, músculos e articulações", "Pulmões e brônquios", "Estômago e intestino"],
            "B",
            "O sistema locomotor é formado pelo esqueleto (ossos e articulações) e pelos músculos.",
        ),
        q(
            "Os tendões ligam:",
            ["Osso a osso", "Músculo a osso", "Nervo a nervo", "Pele a músculo"],
            "B",
            "O tendão prende o músculo ao osso; quando o músculo contrai, puxa o osso.",
        ),
        q("O joelho é um exemplo de:", ["Músculo", "Articulação", "Tendão", "Órgão"], "B", "O joelho é a articulação entre o fêmur e a tíbia."),
        q(
            "As costelas protegem principalmente:",
            ["O encéfalo", "O coração e os pulmões", "O estômago", "Os rins"],
            "B",
            "A caixa torácica, formada pelas costelas, protege coração e pulmões.",
        ),
        q("A coluna vertebral protege:", ["O coração", "A medula espinal", "Os olhos", "O fígado"], "B", "A medula espinal passa por dentro das vértebras da coluna."),
        q(
            "O músculo que movimenta nosso braço quando queremos é:",
            ["Liso, involuntário", "Esquelético, voluntário", "Cardíaco, involuntário", "Liso, voluntário"],
            "B",
            "Os músculos presos aos ossos são esqueléticos e obedecem à nossa vontade.",
        ),
        q(
            "O músculo do estômago, que trabalha sem pensarmos, é:",
            ["Esquelético", "Liso", "Cardíaco", "Voluntário"],
            "B",
            "Os músculos dos órgãos internos são lisos e involuntários.",
        ),
        q("Quem dá a ordem para um músculo se contrair?", ["O osso", "O sistema nervoso", "O tendão", "A pele"], "B", "O encéfalo envia a ordem pelos nervos até o músculo."),
        q(
            "Qual hábito ajuda a ter ossos fortes?",
            ["Ficar parado o dia todo", "Consumir cálcio e fazer exercícios", "Carregar a mochila em um ombro só", "Evitar o sol completamente"],
            "B",
            "Cálcio, vitamina D (do sol, na medida certa) e exercícios fortalecem os ossos.",
        ),
        q("Um adulto tem aproximadamente quantos ossos?", ["50", "106", "206", "500"], "C", "O esqueleto adulto tem cerca de 206 ossos."),
    ],
});

export const STUDY_EARTH_MOVEMENTS = makeStudy(S, {
    id: "earth-shape-and-movements",
    title: "Forma e movimentos da Terra",
    intro: "A Terra é quase uma esfera e está sempre se movendo: gira em torno de si mesma e ao redor do Sol. Esses movimentos explicam o dia e a noite, o ano e as sombras que mudam durante o dia.",
    blocks: [
        {
            type: "text",
            title: "A forma da Terra",
            paragraphs: [
                "A Terra é **esférica**, levemente achatada nos polos. Provas: fotos de satélites, a sombra arredondada da Terra na Lua durante o eclipse e navios que somem no horizonte de baixo para cima.",
            ],
        },
        {
            type: "table",
            title: "Os dois movimentos principais",
            headers: ["Movimento", "O que é", "Duração", "Consequência"],
            rows: [
                ["**Rotação**", "A Terra gira em torno do próprio eixo", "Cerca de 24 horas", "Dia e noite"],
                ["**Translação**", "A Terra dá uma volta ao redor do Sol", "Cerca de 365 dias e 6 horas", "O ano; com a inclinação do eixo, as estações"],
            ],
        },
        {
            type: "callout",
            tone: "remember",
            text: "As 6 horas que sobram a cada translação somam 24 horas em 4 anos. Por isso, a cada 4 anos, existe o **ano bissexto**, com 29 de fevereiro.",
        },
        {
            type: "text",
            title: "Sombras ao longo do dia",
            paragraphs: [
                "Como a Terra gira, o Sol parece se mover no céu: nasce no leste e se põe no oeste. A sombra fica **comprida de manhã e no fim da tarde** e **mais curta perto do meio-dia**, quando o Sol está mais alto.",
                "A sombra sempre aponta para o **lado oposto** ao do Sol. Os antigos usavam isso para medir o tempo com o **relógio de sol**.",
            ],
        },
        {
            type: "example",
            title: "Exemplo · Sombra",
            statement: "Às 8h da manhã, para que lado aponta a sombra de um poste?",
            steps: ["De manhã, o Sol está no leste.", "A sombra fica do lado oposto ao Sol."],
            answer: "Para o oeste, e comprida.",
        },
    ],
    questions: [
        q(
            "Qual é a forma da Terra?",
            ["Plana", "Quase esférica, achatada nos polos", "Quadrada", "Oval como um ovo em pé"],
            "B",
            "A Terra é praticamente uma esfera, um pouco achatada nos polos.",
        ),
        q(
            "O movimento que causa o dia e a noite é a:",
            ["Translação", "Rotação", "Precessão", "Gravitação"],
            "B",
            "Na rotação, a Terra gira sobre si mesma e cada lado fica ora voltado para o Sol, ora no escuro.",
        ),
        q(
            "Quanto tempo dura a rotação da Terra?",
            ["Cerca de 24 horas", "Cerca de 7 dias", "Cerca de 30 dias", "Cerca de 365 dias"],
            "A",
            "Uma volta completa da Terra em torno do seu eixo leva cerca de 24 horas.",
        ),
        q(
            "A translação da Terra dura aproximadamente:",
            ["24 horas", "1 mês", "365 dias e 6 horas", "100 anos"],
            "C",
            "A volta da Terra em torno do Sol leva cerca de 365 dias e 6 horas.",
        ),
        q(
            "Por que existe o ano bissexto?",
            ["Porque a Lua atrasa", "Porque as 6 horas extras da translação somam um dia a cada 4 anos", "Porque fevereiro é curto", "Porque a Terra para de girar"],
            "B",
            "6 horas × 4 anos = 24 horas, um dia a mais: o 29 de fevereiro.",
        ),
        q(
            "Ao meio-dia, a sombra de uma pessoa fica:",
            ["Mais comprida", "Mais curta", "Do mesmo tamanho de sempre", "Desaparece para sempre"],
            "B",
            "Perto do meio-dia o Sol está mais alto no céu, e a sombra fica curta.",
        ),
        q("No fim da tarde, a sombra de uma árvore aponta para o:", ["Oeste", "Leste", "Norte", "Sul"], "B", "À tarde o Sol está no oeste; a sombra fica do lado oposto, o leste."),
        q(
            "O que é uma prova de que a Terra é redonda?",
            ["A Lua é redonda", "A sombra da Terra na Lua durante um eclipse é arredondada", "O céu é azul", "Chove no verão"],
            "B",
            "Durante o eclipse lunar, a sombra da Terra projetada na Lua é sempre curva.",
        ),
        q(
            "As estações do ano acontecem por causa da translação e:",
            ["Da rotação apenas", "Da inclinação do eixo da Terra", "Da distância da Lua", "Das nuvens"],
            "B",
            "Com o eixo inclinado, cada hemisfério recebe mais ou menos luz em cada época do ano.",
        ),
        q(
            "O relógio de sol funciona porque:",
            ["O Sol está parado", "A sombra muda de posição conforme a Terra gira", "A Lua brilha", "O vento empurra a sombra"],
            "B",
            "Com a rotação, o Sol muda de posição no céu e a sombra também, marcando as horas.",
        ),
    ],
});
