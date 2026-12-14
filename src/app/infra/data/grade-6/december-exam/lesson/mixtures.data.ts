import { makeQuestionSet, q } from "../../../helpers";

export const MIXTURES_QUIZ = makeQuestionSet({
    id: "lesson-mixtures",
    title: "Questões de misturas",
    sections: [
        { title: "Básico · 1 a 6", start: 0 },
        { title: "Médio · 7 a 14", start: 6 },
        { title: "Desafio · 15 a 20", start: 14 },
    ],
    questions: [
        q(
            "O que é uma mistura homogênea?",
            ["Uma mistura em que dá para ver as partes separadas", "Uma mistura que tem uma só fase: parece uma coisa só", "Uma substância pura", "Uma mistura de sólidos"],
            "B",
            "Homogênea tem aspecto uniforme, uma única fase. Não dá para distinguir os componentes, nem com lupa.",
        ),
        q(
            "O que é uma mistura heterogênea?",
            ["Uma mistura com duas ou mais fases, em que dá para ver partes diferentes", "Uma mistura que parece uma coisa só", "Água destilada", "Qualquer líquido"],
            "A",
            "Heterogênea tem duas ou mais fases: dá para perceber os componentes separados, como água e óleo.",
        ),
        q(
            "Água com açúcar bem dissolvido é uma mistura:",
            ["Heterogênea, com 2 fases", "Homogênea, com 1 fase", "Substância pura", "Heterogênea, com 3 fases"],
            "B",
            "O açúcar dissolvido some na água: tudo fica com o mesmo aspecto. Uma fase só, então é homogênea.",
        ),
        q(
            "Água com areia é uma mistura:",
            ["Homogênea", "Heterogênea", "Substância pura", "Sem fases"],
            "B",
            "A areia não se dissolve e fica visível no fundo: são duas fases, mistura heterogênea.",
        ),
        q("Quantas fases tem uma mistura de água e óleo?", ["1", "2", "3", "4"], "B", "O óleo fica por cima e a água embaixo: duas partes visíveis, duas fases."),
        q(
            "Cada parte com aspecto uniforme de uma mistura é chamada de:",
            ["Componente", "Fase", "Substância", "Camada de ozônio"],
            "B",
            "Fase é cada porção com o mesmo aspecto. Homogênea tem 1 fase; heterogênea tem 2 ou mais.",
        ),
        q(
            "Qual alternativa tem SÓ misturas homogêneas?",
            ["Água e óleo; água e areia", "Água com sal dissolvido; álcool com água; ar filtrado", "Granito; salada de frutas", "Feijão com arroz; água com gelo"],
            "B",
            "Sal dissolvido, álcool com água e ar filtrado têm uma fase só. As outras opções têm partes visíveis.",
        ),
        q(
            "Qual alternativa tem SÓ misturas heterogêneas?",
            ["Água e óleo; granito; água com areia", "Água com açúcar; vinagre", "Ar filtrado; álcool com água", "Água com sal dissolvido; suco coado"],
            "A",
            "Em água e óleo, granito e água com areia dá para ver as partes diferentes.",
        ),
        q(
            "O granito é uma rocha com pontinhos de cores diferentes (quartzo, feldspato e mica). Ele é:",
            ["Uma substância pura", "Uma mistura homogênea", "Uma mistura heterogênea com 3 fases", "Uma mistura homogênea com 3 fases"],
            "C",
            "Os três minerais aparecem como partes diferentes: três fases. Mistura homogênea nunca tem mais de uma fase.",
        ),
        q(
            "Quantas fases tem um copo com água, óleo e areia?",
            ["1", "2", "3", "4"],
            "C",
            "Areia no fundo, água no meio e óleo em cima: três partes com aspectos diferentes, três fases.",
        ),
        q(
            "Uma mistura de água, sal dissolvido e óleo tem quantas fases?",
            ["1", "2", "3", "4"],
            "B",
            "O sal dissolvido não forma fase própria: fica junto com a água (1 fase). O óleo forma a 2ª fase. Total: 2.",
        ),
        q(
            "Para saber se uma mistura é homogênea, o melhor é observar se:",
            ["Ela tem cheiro", "Dá para ver partes diferentes, a olho nu ou com lupa", "Ela é líquida", "Ela é quente"],
            "B",
            "O que define é o aspecto: uma fase só (homogênea) ou partes visíveis (heterogênea). Ser líquida não decide nada: água e óleo também são líquidos.",
        ),
        q(
            "Qual mistura pode ser separada por filtração?",
            ["Água com sal dissolvido", "Água com areia", "Álcool com água", "Ar"],
            "B",
            "O filtro segura a areia, que não se dissolveu. Sal dissolvido passa pelo filtro junto com a água.",
        ),
        q(
            "Para separar água e óleo, usa-se:",
            ["Ímã", "Funil de decantação", "Peneira", "Filtro de papel"],
            "B",
            "No funil de decantação, o óleo fica em cima; abre-se a torneira e a água, que está embaixo, sai primeiro.",
        ),
        q(
            "Um copo com água e cubos de gelo é:",
            ["Mistura homogênea", "Substância pura com 2 fases (sólida e líquida)", "Mistura heterogênea de duas substâncias", "Substância pura com 1 fase"],
            "B",
            "Gelo e água são a mesma substância (água), então não é mistura. Mas há duas fases visíveis: a sólida e a líquida. Pegadinha clássica!",
        ),
        q(
            "Ao colocar muito sal na água, uma parte não se dissolve e fica no fundo. Agora a mistura é:",
            ["Homogênea, com 1 fase", "Heterogênea, com 2 fases", "Substância pura", "Homogênea, com 2 fases"],
            "B",
            "O sal que sobrou no fundo forma uma parte visível: passaram a existir duas fases, então ficou heterogênea.",
        ),
        q(
            "A olho nu, o leite parece homogêneo. Ao microscópio aparecem gotinhas de gordura. Por isso, o leite é considerado:",
            ["Substância pura", "Mistura homogênea", "Mistura heterogênea", "Um metal"],
            "C",
            "Quando o microscópio mostra partes diferentes, a mistura é heterogênea, mesmo que pareça uniforme a olho nu. O sangue é outro exemplo.",
        ),
        q(
            "O ar filtrado é uma mistura homogênea de gases. E o ar com fumaça e poeira?",
            ["Continua homogêneo", "Passa a ser heterogêneo, porque há partículas visíveis", "Vira substância pura", "Deixa de ser mistura"],
            "B",
            "Fumaça e poeira são partes que dá para perceber: com elas, o ar fica heterogêneo.",
        ),
        q(
            "Uma mistura homogênea pode ter quantas fases?",
            ["Sempre 1", "Sempre 2", "1 ou 2", "Qualquer número"],
            "A",
            "Por definição, homogênea tem uma única fase. Se tiver duas ou mais, já é heterogênea.",
        ),
        q(
            "Em um copo há água, areia e limalha de ferro. Qual sequência separa tudo?",
            ["Ímã para o ferro e depois filtração da água com areia", "Destilação e evaporação", "Só peneiração", "Funil de decantação para os três"],
            "A",
            "O ímã atrai o ferro. Depois, o filtro segura a areia e deixa a água passar.",
        ),
    ],
});
