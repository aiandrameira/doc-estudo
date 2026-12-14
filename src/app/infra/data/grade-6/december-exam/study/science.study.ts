import { TpSubject } from "@domain/enums";

import { makeStudy, q } from "../../../helpers";

const S = TpSubject.Science;

export const STUDY_MIXTURES = makeStudy(S, {
    id: "mixtures-and-separation",
    title: "Misturas e separação",
    intro: "Quase tudo à nossa volta é mistura: o ar, a água do mar, o café. Aqui você aprende a diferença entre mistura homogênea e heterogênea e qual método usar para separar cada uma.",
    blocks: [
        {
            type: "text",
            title: "Substância e mistura",
            paragraphs: [
                "Uma **substância pura** tem um só componente, como a água destilada ou o ouro puro.",
                "Uma **mistura** tem dois ou mais componentes juntos, como água com sal ou água com areia.",
            ],
        },
        {
            type: "table",
            title: "Tipos de mistura",
            headers: ["Tipo", "Como é", "Exemplos"],
            rows: [
                ["Homogênea", "Uma só **fase**: não dá para ver os componentes separados, nem com lupa", "água com sal dissolvido, ar filtrado, álcool com água, café coado"],
                ["Heterogênea", "Duas ou mais **fases**: dá para ver as partes separadas", "água com óleo, água com areia, granito, salada"],
            ],
        },
        {
            type: "callout",
            tone: "remember",
            text: "**Fase** é cada parte da mistura com aspecto uniforme. Água com óleo tem 2 fases; água, óleo e areia têm 3 fases.",
        },
        {
            type: "table",
            title: "Métodos de separação",
            headers: ["Método", "Como funciona", "Exemplo"],
            rows: [
                ["Catação", "Separar com a mão ou pinça", "tirar pedrinhas do feijão"],
                ["Peneiração", "Uma peneira separa grãos de tamanhos diferentes", "separar areia fina de pedras"],
                ["Imantação", "Um ímã atrai o material de ferro", "separar limalha de ferro da areia"],
                ["Filtração", "Um filtro segura o sólido e deixa o líquido passar", "café no coador, água com areia"],
                ["Decantação", "O mais denso vai para o fundo (ou fica embaixo) com o tempo", "água com terra, água com óleo (funil de decantação)"],
                ["Evaporação", "O líquido evapora e o sólido dissolvido fica", "salinas: obter sal da água do mar"],
                ["Destilação", "Ferve, o vapor é resfriado e volta a ser líquido em outro recipiente", "obter água pura da água salgada"],
            ],
        },
        {
            type: "example",
            title: "Exemplo 1 · Escolher o método",
            statement: "Como separar a areia da água?",
            steps: [
                "Areia não se dissolve na água: a mistura é heterogênea.",
                "Um filtro segura a areia e deixa a água passar. Também dá para esperar a areia assentar (decantação).",
            ],
            answer: "Filtração (ou decantação).",
        },
        {
            type: "example",
            title: "Exemplo 2 · Sal e água",
            statement: "Quero recuperar o sal que foi dissolvido em água. E se eu quiser recuperar a água também?",
            steps: ["Só o sal: deixe a água evaporar, o sal fica no fundo.", "Sal e água: na destilação, o vapor é resfriado e vira água líquida em outro frasco."],
            answer: "Só o sal: evaporação. Os dois: destilação.",
        },
        {
            type: "example",
            title: "Exemplo 3 · Contar fases",
            statement: "Quantas fases há em um copo com água, óleo e cubos de gelo?",
            steps: ["Água líquida: 1 fase.", "Óleo, por cima: 2ª fase.", "Gelo (água sólida) tem aspecto diferente: 3ª fase."],
            answer: "3 fases. Mesmo sendo água, o gelo forma uma fase separada.",
        },
        {
            type: "callout",
            tone: "warning",
            text: "Filtração **não** separa sal dissolvido da água: o sal passa junto pelo filtro. Para isso, use evaporação ou destilação.",
        },
    ],
    questions: [
        q(
            "Qual destas misturas é homogênea?",
            ["Água e óleo", "Água e areia", "Água e sal dissolvido", "Feijão e pedrinhas"],
            "C",
            "O sal dissolvido não pode ser visto: a mistura tem uma fase só, então é homogênea.",
        ),
        q("Quantas fases tem uma mistura de água, óleo e areia?", ["1", "2", "3", "4"], "C", "Cada componente forma uma parte visível diferente: água, óleo e areia são 3 fases."),
        q(
            "Qual método é usado ao passar o café pelo coador?",
            ["Destilação", "Filtração", "Imantação", "Catação"],
            "B",
            "O coador é um filtro: segura o pó e deixa o líquido passar.",
        ),
        q(
            "Para separar limalha de ferro misturada com areia, o melhor método é:",
            ["Imantação", "Evaporação", "Filtração", "Decantação"],
            "A",
            "O ímã atrai o ferro e deixa a areia.",
        ),
        q(
            "Nas salinas, o sal é obtido da água do mar por:",
            ["Filtração", "Catação", "Evaporação", "Imantação"],
            "C",
            "A água evapora com o sol e o vento, e o sal fica depositado.",
        ),
        q(
            "Qual método separa a água pura da água salgada, recuperando a água?",
            ["Filtração", "Destilação", "Peneiração", "Catação"],
            "B",
            "Na destilação, a água ferve, o vapor é resfriado e volta a ser líquido em outro recipiente, deixando o sal para trás.",
        ),
        q("Tirar as pedrinhas do feijão antes de cozinhar é um exemplo de:", ["Catação", "Decantação", "Filtração", "Destilação"], "A", "Separar à mão os componentes é catação."),
        q(
            "Água com terra deixada em repouso, com a terra indo para o fundo, é um exemplo de:",
            ["Evaporação", "Imantação", "Decantação", "Destilação"],
            "C",
            "Na decantação, o componente mais denso se deposita no fundo com o tempo.",
        ),
        q(
            "Por que a filtração NÃO separa o sal da água?",
            ["Porque o sal é magnético", "Porque o sal está dissolvido e passa pelo filtro", "Porque o sal é mais leve que a água", "Porque a água evapora no filtro"],
            "B",
            "Sal dissolvido fica em partículas muito pequenas, que atravessam o filtro junto com a água.",
        ),
        q(
            "Qual alternativa tem uma substância pura?",
            ["Ar", "Água do mar", "Água destilada", "Leite"],
            "C",
            "A água destilada tem só água. Ar, água do mar e leite são misturas.",
        ),
    ],
});

export const STUDY_TRANSFORMATIONS = makeStudy(S, {
    id: "matter-transformations",
    title: "Transformações da matéria",
    intro: "A matéria pode mudar de estado (sólido, líquido, gasoso) sem virar outra coisa, ou pode se transformar em uma substância nova. Saber diferenciar essas duas transformações é o ponto principal deste tópico.",
    blocks: [
        {
            type: "table",
            title: "Os três estados físicos",
            headers: ["Estado", "Forma", "Volume", "Exemplo"],
            rows: [
                ["Sólido", "Fixa", "Fixo", "gelo, pedra, madeira"],
                ["Líquido", "Do recipiente", "Fixo", "água, suco, óleo"],
                ["Gasoso", "Do recipiente", "Ocupa todo o espaço", "vapor de água, ar"],
            ],
        },
        {
            type: "table",
            title: "Mudanças de estado físico",
            headers: ["Nome", "De → para", "Exemplo"],
            rows: [
                ["Fusão", "sólido → líquido", "gelo derretendo"],
                ["Solidificação", "líquido → sólido", "água virando gelo no congelador"],
                ["Vaporização", "líquido → gasoso", "água fervendo, roupa secando no varal"],
                ["Condensação (liquefação)", "gasoso → líquido", "gotinhas na tampa da panela ou no copo gelado"],
                ["Sublimação", "sólido → gasoso (direto)", "naftalina sumindo no armário, gelo-seco"],
            ],
        },
        {
            type: "callout",
            tone: "tip",
            title: "Esquentar ou esfriar?",
            text: "Fusão e vaporização acontecem quando a matéria **recebe calor**. Solidificação e condensação acontecem quando ela **perde calor**.",
        },
        {
            type: "text",
            title: "Transformação física × química",
            paragraphs: [
                "Na **transformação física**, a substância continua sendo a mesma. Gelo derretido ainda é água; papel picado ainda é papel.",
                "Na **transformação química**, surgem **substâncias novas**, diferentes das iniciais. Papel queimado vira cinza e fumaça; o ferro enferruja; o bolo assa.",
            ],
        },
        {
            type: "list",
            title: "Sinais de que houve transformação química",
            items: [
                "Mudança de **cor** (banana escurecendo, ferro enferrujando)",
                "Liberação de **gás** (bolhas de um comprimido efervescente)",
                "Liberação ou absorção de **calor e luz** (queima de uma vela)",
                "Mudança de **cheiro** (comida estragando)",
                "Formação de um **sólido** novo",
            ],
        },
        {
            type: "example",
            title: "Exemplo 1 · Física ou química?",
            statement: "Classifique: (a) gelo derretendo; (b) bolo assando; (c) papel rasgado; (d) prego enferrujando.",
            steps: [
                "(a) Ainda é água: física.",
                "(b) A massa vira outra coisa, não volta a ser massa crua: química.",
                "(c) Ainda é papel: física.",
                "(d) Surge a ferrugem, substância nova: química.",
            ],
            answer: "Físicas: a e c. Químicas: b e d.",
        },
        {
            type: "example",
            title: "Exemplo 2 · Nome da mudança",
            statement: "Por que aparecem gotinhas de água do lado de fora de um copo com suco gelado?",
            steps: ["O ar tem vapor de água.", "O vapor encosta no copo frio, perde calor e vira líquido."],
            answer: "É a condensação do vapor de água do ar.",
        },
        {
            type: "text",
            title: "Materiais sintéticos",
            paragraphs: [
                "Materiais **sintéticos** são fabricados pelo ser humano por meio de transformações químicas, como o **plástico**, o **náilon** e muitos remédios. Os **naturais** são retirados da natureza, como a madeira e o algodão.",
            ],
        },
    ],
    questions: [
        q("O gelo derretendo é um exemplo de:", ["Solidificação", "Fusão", "Condensação", "Sublimação"], "B", "Passar de sólido para líquido é fusão."),
        q(
            "A roupa secando no varal é um exemplo de:",
            ["Vaporização", "Fusão", "Solidificação", "Condensação"],
            "A",
            "A água líquida da roupa passa para o estado gasoso: vaporização (no caso, evaporação).",
        ),
        q(
            "As gotinhas na tampa da panela se formam por:",
            ["Fusão", "Sublimação", "Condensação", "Solidificação"],
            "C",
            "O vapor de água encosta na tampa mais fria e volta a ser líquido: condensação.",
        ),
        q(
            "A naftalina que “some” do armário passa de sólido direto para gás. Isso se chama:",
            ["Fusão", "Sublimação", "Evaporação", "Condensação"],
            "B",
            "Passar direto de sólido para gasoso é sublimação.",
        ),
        q(
            "Qual destas é uma transformação química?",
            ["Rasgar papel", "Derreter chocolate", "Queimar madeira", "Congelar água"],
            "C",
            "Ao queimar, a madeira vira cinza, fumaça e gases: surgem substâncias novas.",
        ),
        q(
            "Qual destas é uma transformação física?",
            ["Ferro enferrujando", "Leite azedando", "Vela queimando", "Água fervendo"],
            "D",
            "Ao ferver, a água continua sendo água, só muda de estado.",
        ),
        q(
            "Um comprimido efervescente na água solta bolhas. Isso indica:",
            ["Transformação física", "Transformação química, com liberação de gás", "Fusão do comprimido", "Condensação"],
            "B",
            "A formação de gás é um dos sinais de que uma substância nova surgiu.",
        ),
        q(
            "Em qual estado a matéria tem forma e volume fixos?",
            ["Sólido", "Líquido", "Gasoso", "Nenhum"],
            "A",
            "No sólido, as partículas estão bem presas: forma e volume não mudam.",
        ),
        q(
            "A solidificação acontece quando a matéria:",
            ["Recebe calor", "Perde calor", "Fica mais leve", "Muda de cor"],
            "B",
            "Para virar sólido (como água virando gelo), o líquido precisa perder calor.",
        ),
        q(
            "Qual destes materiais é sintético?",
            ["Algodão", "Madeira", "Plástico", "Lã"],
            "C",
            "O plástico é fabricado pelo ser humano a partir de transformações químicas (geralmente do petróleo).",
        ),
    ],
});

export const STUDY_CELL = makeStudy(S, {
    id: "cell",
    title: "Célula e níveis de organização",
    intro: "A célula é a menor parte de um ser vivo que tem vida. Todos os seres vivos são formados por células, e no nosso corpo elas se organizam em tecidos, órgãos e sistemas.",
    blocks: [
        {
            type: "text",
            title: "A célula",
            paragraphs: [
                "A maioria das células só pode ser vista com **microscópio**. Alguns seres têm uma célula só (**unicelulares**, como bactérias); outros têm muitas (**pluricelulares**, como nós).",
            ],
        },
        {
            type: "table",
            title: "As três partes principais",
            headers: ["Parte", "Função", "Comparação"],
            rows: [
                ["Membrana plasmática", "Envolve a célula e controla o que entra e sai", "O muro com portão de uma casa"],
                ["Citoplasma", "Material gelatinoso onde acontecem as atividades da célula", "O interior da casa, onde tudo funciona"],
                ["Núcleo", "Guarda o material genético (DNA) e comanda a célula", "A sala de controle"],
            ],
        },
        {
            type: "table",
            title: "Célula animal × célula vegetal",
            headers: ["Estrutura", "Animal", "Vegetal"],
            rows: [
                ["Membrana, citoplasma e núcleo", "Sim", "Sim"],
                ["Parede celular (reforço rígido)", "Não", "Sim"],
                ["Cloroplastos (fazem fotossíntese)", "Não", "Sim"],
                ["Vacúolo grande", "Não", "Sim"],
            ],
        },
        {
            type: "text",
            title: "Níveis de organização",
            paragraphs: ["Nos seres pluricelulares, as células se juntam em níveis cada vez mais complexos:"],
        },
        {
            type: "list",
            ordered: true,
            items: [
                "**Célula**: a unidade básica (ex.: célula muscular).",
                "**Tecido**: células parecidas que fazem a mesma função (ex.: tecido muscular).",
                "**Órgão**: tecidos diferentes trabalhando juntos (ex.: coração).",
                "**Sistema**: órgãos que realizam uma função juntos (ex.: sistema cardiovascular).",
                "**Organismo**: o ser vivo completo (ex.: o ser humano).",
            ],
        },
        {
            type: "example",
            title: "Exemplo · Colocar em ordem",
            statement: "Ordene do mais simples ao mais complexo: estômago, sistema digestório, célula, organismo, tecido.",
            steps: ["Começa pela célula, que forma tecidos.", "Tecidos formam o órgão (estômago).", "Órgãos formam o sistema (digestório), e os sistemas, o organismo."],
            answer: "Célula → tecido → estômago → sistema digestório → organismo.",
        },
        {
            type: "callout",
            tone: "tip",
            title: "Frase para decorar",
            text: "“**C**ada **T**ime **O**rganiza **S**eu **O**rganismo”: Célula, Tecido, Órgão, Sistema, Organismo.",
        },
    ],
    questions: [
        q("Qual é a menor unidade com vida de um ser vivo?", ["Órgão", "Tecido", "Célula", "Sistema"], "C", "A célula é a unidade básica da vida. Tudo começa nela."),
        q(
            "Qual parte da célula controla o que entra e o que sai?",
            ["Núcleo", "Membrana plasmática", "Citoplasma", "Parede celular"],
            "B",
            "A membrana plasmática envolve a célula e seleciona o que passa por ela.",
        ),
        q(
            "Onde fica o material genético (DNA) da célula?",
            ["No núcleo", "Na membrana", "Na parede celular", "No vacúolo"],
            "A",
            "O núcleo guarda o DNA e comanda as atividades da célula.",
        ),
        q(
            "O citoplasma é:",
            ["A parede rígida das plantas", "O material gelatinoso onde ocorrem as atividades da célula", "O comando da célula", "Um tipo de tecido"],
            "B",
            "É no citoplasma que ficam as estruturas e acontecem as atividades da célula.",
        ),
        q(
            "Qual estrutura existe na célula vegetal, mas NÃO na animal?",
            ["Núcleo", "Membrana plasmática", "Citoplasma", "Cloroplasto"],
            "D",
            "Os cloroplastos fazem a fotossíntese e só existem nas células das plantas (e algas).",
        ),
        q("Um conjunto de células parecidas com a mesma função forma um:", ["Órgão", "Tecido", "Sistema", "Organismo"], "B", "Células iguais trabalhando juntas formam um tecido."),
        q("O coração é um exemplo de:", ["Célula", "Tecido", "Órgão", "Sistema"], "C", "O coração é formado por vários tecidos que trabalham juntos: é um órgão."),
        q(
            "Qual é a ordem correta dos níveis de organização?",
            [
                "Tecido → célula → órgão → sistema → organismo",
                "Célula → tecido → órgão → sistema → organismo",
                "Célula → órgão → tecido → sistema → organismo",
                "Organismo → sistema → célula → tecido → órgão",
            ],
            "B",
            "Do mais simples ao mais complexo: célula, tecido, órgão, sistema e organismo.",
        ),
        q(
            "Seres formados por uma única célula são chamados de:",
            ["Pluricelulares", "Unicelulares", "Vegetais", "Tecidos"],
            "B",
            "Unicelular quer dizer “uma célula”, como as bactérias.",
        ),
        q(
            "Estômago, intestino e fígado trabalhando juntos formam o:",
            ["Tecido digestório", "Sistema digestório", "Órgão digestório", "Organismo digestório"],
            "B",
            "Vários órgãos que realizam juntos uma função (a digestão) formam um sistema.",
        ),
    ],
});

export const STUDY_NERVOUS = makeStudy(S, {
    id: "nervous-system-and-senses",
    title: "Sistema nervoso e sentidos",
    intro: "O sistema nervoso é a central de comando do corpo: recebe informações dos sentidos, decide o que fazer e manda ordens aos músculos. A visão é o sentido que mais cai na prova, com as lentes que corrigem miopia e hipermetropia.",
    blocks: [
        {
            type: "table",
            title: "Partes do sistema nervoso",
            headers: ["Parte", "Onde fica", "Função"],
            rows: [
                ["Encéfalo (cérebro, cerebelo, tronco)", "Dentro do crânio", "Pensamento, memória, emoções; o cerebelo cuida do equilíbrio"],
                ["Medula espinal", "Dentro da coluna vertebral", "Leva mensagens entre o encéfalo e o corpo; controla reflexos"],
                ["Nervos", "Espalhados pelo corpo", "Levam e trazem as mensagens, como fios"],
            ],
        },
        {
            type: "text",
            paragraphs: [
                "Encéfalo e medula formam o **sistema nervoso central**. Os nervos formam o **sistema nervoso periférico**. A célula do sistema nervoso é o **neurônio**.",
                "**Ato reflexo** é uma resposta rápida e involuntária comandada pela medula, como tirar a mão de uma panela quente antes mesmo de pensar.",
            ],
        },
        {
            type: "table",
            title: "Os cinco sentidos",
            headers: ["Sentido", "Órgão", "Percebe"],
            rows: [
                ["Visão", "Olhos", "Luz, cores, formas"],
                ["Audição", "Orelhas", "Sons; a orelha interna também ajuda no equilíbrio"],
                ["Olfato", "Nariz", "Cheiros"],
                ["Gustação", "Língua", "Sabores: doce, salgado, azedo, amargo e umami"],
                ["Tato", "Pele", "Temperatura, pressão, dor, textura"],
            ],
        },
        {
            type: "table",
            title: "Partes do olho",
            headers: ["Parte", "Função"],
            rows: [
                ["Córnea", "Camada transparente na frente do olho que deixa a luz entrar"],
                ["Íris", "A parte colorida; regula o tamanho da pupila"],
                ["Pupila", "A “bolinha preta”: abertura por onde a luz passa. Fica menor na claridade e maior no escuro"],
                ["Cristalino", "Lente natural que focaliza a imagem"],
                ["Retina", "Fundo do olho onde a imagem se forma; manda a informação ao cérebro pelo nervo óptico"],
            ],
        },
        {
            type: "table",
            title: "Problemas de visão e lentes",
            headers: ["Problema", "Enxerga mal", "Onde a imagem se forma", "Lente que corrige"],
            rows: [
                ["Miopia", "De **longe**", "Antes da retina", "**Divergente** (côncava)"],
                ["Hipermetropia", "De **perto**", "Depois da retina", "**Convergente** (convexa)"],
            ],
        },
        {
            type: "callout",
            tone: "tip",
            title: "Para não confundir",
            text: "**Mio**pia: vê bem de perto e mal de longe. Lembre: o míope senta na **frente** da sala para enxergar o quadro.",
        },
        {
            type: "example",
            title: "Exemplo · Qual lente?",
            statement: "Júlia não consegue ler as placas da rua, mas lê livros muito bem. Qual problema ela tem e que lente usa?",
            steps: ["Enxerga mal de longe e bem de perto.", "Isso é miopia, corrigida com lente divergente."],
            answer: "Miopia, corrigida com lente divergente.",
        },
    ],
    questions: [
        q(
            "Qual órgão do sistema nervoso fica dentro da coluna vertebral?",
            ["Cérebro", "Medula espinal", "Cerebelo", "Nervo óptico"],
            "B",
            "A medula espinal fica protegida dentro da coluna e liga o encéfalo ao resto do corpo.",
        ),
        q(
            "A célula do sistema nervoso é chamada de:",
            ["Neurônio", "Glóbulo vermelho", "Célula muscular", "Retina"],
            "A",
            "O neurônio é a célula que transmite as mensagens nervosas.",
        ),
        q(
            "Tirar a mão rapidamente de uma panela quente, sem pensar, é um:",
            ["Ato voluntário", "Ato reflexo", "Sentido do olfato", "Problema de visão"],
            "B",
            "É uma resposta rápida e involuntária, comandada pela medula: ato reflexo.",
        ),
        q("Qual parte do encéfalo é responsável pelo equilíbrio?", ["Cerebelo", "Medula", "Retina", "Íris"], "A", "O cerebelo coordena os movimentos e o equilíbrio do corpo."),
        q("A parte colorida do olho é a:", ["Pupila", "Retina", "Íris", "Córnea"], "C", "A íris dá a cor aos olhos e regula o tamanho da pupila."),
        q(
            "Em um lugar muito claro, a pupila:",
            ["Aumenta", "Diminui", "Fica do mesmo tamanho", "Muda de cor"],
            "B",
            "Com muita luz, a pupila fica menor para entrar menos luz e proteger o olho.",
        ),
        q(
            "Em qual parte do olho a imagem se forma?",
            ["Na córnea", "Na íris", "Na retina", "Na pupila"],
            "C",
            "A imagem se forma na retina, no fundo do olho, e segue para o cérebro pelo nervo óptico.",
        ),
        q(
            "Uma pessoa que enxerga bem de perto, mas mal de longe, tem:",
            ["Hipermetropia", "Miopia", "Daltonismo", "Surdez"],
            "B",
            "Na miopia, a imagem se forma antes da retina e os objetos distantes ficam embaçados.",
        ),
        q("A miopia é corrigida com lente:", ["Convergente", "Divergente", "Colorida", "Plana"], "B", "A lente divergente afasta os raios de luz e leva a imagem até a retina."),
        q(
            "Qual lente corrige a hipermetropia?",
            ["Divergente", "Convergente", "Escura", "Nenhuma"],
            "B",
            "Na hipermetropia, a imagem se forma depois da retina; a lente convergente aproxima os raios e corrige isso.",
        ),
    ],
});

export const STUDY_EARTH_LAYERS = makeStudy(S, {
    id: "earth-layers-rocks-fossils",
    title: "Camadas da Terra, rochas e fósseis",
    intro: "Por dentro, a Terra tem camadas bem diferentes. Na camada de fora, a crosta, estão as rochas, que se formam de três jeitos. Em algumas delas ficam guardados os fósseis, pistas de seres que viveram há milhões de anos.",
    blocks: [
        {
            type: "table",
            title: "As camadas da Terra",
            headers: ["Camada", "Como é"],
            rows: [
                ["Crosta", "A camada mais fina e externa, onde vivemos. Formada por rochas"],
                ["Manto", "Abaixo da crosta; muito quente, com rochas derretidas (magma) em movimento"],
                ["Núcleo", "O centro da Terra, o mais quente; formado principalmente por ferro e níquel. Tem uma parte externa líquida e uma interna sólida"],
            ],
        },
        {
            type: "callout",
            tone: "tip",
            title: "Pense num pêssego",
            text: "A casca fina é a **crosta**, a polpa é o **manto** e o caroço é o **núcleo**.",
        },
        {
            type: "table",
            title: "Os três tipos de rocha",
            headers: ["Tipo", "Como se forma", "Exemplos"],
            rows: [
                ["Magmática (ígnea)", "Magma ou lava que esfria e endurece", "granito, basalto, pedra-pomes"],
                ["Sedimentar", "Pedacinhos de outras rochas, areia e restos de seres vivos que se acumulam em camadas e se compactam", "arenito, calcário, argila"],
                ["Metamórfica", "Outra rocha que muda por causa de muito calor e pressão, sem derreter", "mármore (vem do calcário), ardósia, gnaisse"],
            ],
        },
        {
            type: "text",
            title: "Fósseis",
            paragraphs: [
                "**Fósseis** são restos ou marcas de seres vivos muito antigos que ficaram preservados: ossos, conchas, pegadas, folhas impressas na pedra.",
                "Eles se formam quase sempre em **rochas sedimentares**: o ser morre, é coberto por camadas de sedimentos (lama, areia), e ao longo de milhões de anos essas camadas viram rocha, guardando o fóssil.",
                "Os fósseis ajudam os cientistas a saber como era a vida e o ambiente no passado. Quem estuda fósseis é o **paleontólogo**.",
            ],
        },
        {
            type: "callout",
            tone: "remember",
            text: "Fóssil **não** se forma em rocha magmática, porque o calor do magma destruiria os restos do ser vivo.",
        },
        {
            type: "example",
            title: "Exemplo · Classificar a rocha",
            statement: "Um vulcão entrou em erupção e a lava esfriou formando uma rocha escura. Que tipo de rocha é essa?",
            steps: ["Lava é magma que chegou à superfície.", "Quando o magma ou a lava esfria e endurece, forma rocha magmática."],
            answer: "Rocha magmática (o basalto é um exemplo).",
        },
    ],
    questions: [
        q("Qual é a camada mais externa da Terra, onde vivemos?", ["Manto", "Núcleo", "Crosta", "Magma"], "C", "A crosta é a camada mais fina e externa, formada por rochas."),
        q(
            "A camada da Terra formada por rochas derretidas, abaixo da crosta, é o:",
            ["Núcleo", "Manto", "Crosta", "Fóssil"],
            "B",
            "O manto fica entre a crosta e o núcleo e tem material muito quente, o magma.",
        ),
        q(
            "O núcleo da Terra é formado principalmente por:",
            ["Água e gelo", "Ferro e níquel", "Areia e argila", "Granito"],
            "B",
            "O núcleo é feito principalmente de metais: ferro e níquel.",
        ),
        q(
            "Rochas que se formam quando o magma esfria e endurece são:",
            ["Sedimentares", "Metamórficas", "Magmáticas", "Fósseis"],
            "C",
            "Magma ou lava que solidifica forma rochas magmáticas (ígneas), como o granito e o basalto.",
        ),
        q(
            "O arenito, formado por grãos de areia compactados em camadas, é uma rocha:",
            ["Magmática", "Sedimentar", "Metamórfica", "Vulcânica"],
            "B",
            "Rochas formadas por sedimentos acumulados e compactados são sedimentares.",
        ),
        q(
            "O mármore se forma quando o calcário sofre muito calor e pressão. Ele é uma rocha:",
            ["Magmática", "Sedimentar", "Metamórfica", "Fóssil"],
            "C",
            "Rochas que se transformam por calor e pressão, sem derreter, são metamórficas.",
        ),
        q(
            "Os fósseis são encontrados principalmente em rochas:",
            ["Magmáticas", "Sedimentares", "Metamórficas", "De lava"],
            "B",
            "Os restos do ser vivo são cobertos por sedimentos que viram rocha ao longo de milhões de anos.",
        ),
        q(
            "Qual destes é um exemplo de fóssil?",
            ["Uma pedra de granito", "Uma pegada de dinossauro marcada na rocha", "Um osso de galinha do almoço", "Uma concha recém-achada na praia"],
            "B",
            "Fósseis são restos ou marcas muito antigas preservadas, como a pegada de um dinossauro na rocha.",
        ),
        q(
            "O cientista que estuda os fósseis é o:",
            ["Astrônomo", "Paleontólogo", "Geógrafo", "Meteorologista"],
            "B",
            "O paleontólogo estuda fósseis para entender a vida no passado.",
        ),
        q(
            "Por que fósseis praticamente não se formam em rochas magmáticas?",
            ["Porque são muito moles", "Porque o calor do magma destrói os restos dos seres vivos", "Porque ficam no espaço", "Porque são muito novas"],
            "B",
            "O magma é extremamente quente e destruiria ossos, conchas e outras marcas.",
        ),
    ],
});
