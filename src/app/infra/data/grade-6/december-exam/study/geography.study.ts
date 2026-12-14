import { TpSubject } from "@domain/enums";

import { makeStudy, q } from "../../../helpers";

const S = TpSubject.Geography;

export const STUDY_LANDSCAPE = makeStudy(S, {
    id: "place-landscape-space",
    title: "Lugar, paisagem e espaço geográfico",
    intro: "A Geografia estuda a relação entre as pessoas e o lugar onde vivem. Para isso usa alguns conceitos básicos: paisagem, lugar e espaço geográfico.",
    blocks: [
        {
            type: "table",
            title: "Conceitos básicos",
            headers: ["Conceito", "O que é", "Exemplo"],
            rows: [
                ["Paisagem", "Tudo o que a gente **vê e percebe** com os sentidos num lugar (formas, cores, sons, cheiros)", "a vista da janela da sua casa"],
                ["Lugar", "Espaço com o qual temos **ligação afetiva**, onde vivemos e temos memórias", "sua casa, sua rua, sua escola"],
                ["Espaço geográfico", "O espaço **transformado pela sociedade** ao longo do tempo, com suas relações", "uma cidade com ruas, prédios e pessoas trabalhando"],
            ],
        },
        {
            type: "table",
            title: "Tipos de paisagem",
            headers: ["Tipo", "Como é", "Exemplos"],
            rows: [
                ["Natural", "Quase sem interferência humana", "uma floresta intocada, o alto de uma montanha"],
                ["Modificada (humanizada / cultural)", "Transformada pelo ser humano", "uma cidade, uma plantação, uma estrada, uma represa"],
            ],
        },
        {
            type: "table",
            title: "Elementos da paisagem",
            headers: ["Elementos naturais", "Elementos culturais (humanos)"],
            rows: [
                ["rios, montanhas, árvores, mar", "prédios, pontes, estradas, plantações"],
                ["chuva, vento, animais silvestres", "praças, fábricas, pastos, represas"],
            ],
        },
        {
            type: "text",
            title: "A paisagem muda",
            paragraphs: [
                "A paisagem se transforma com o tempo: pela **natureza** (erosão, chuva, vulcões) e principalmente pelo **trabalho humano** (construir, plantar, desmatar). Comparar fotos antigas e atuais de um lugar mostra essas mudanças.",
            ],
        },
        {
            type: "example",
            title: "Exemplo · Classificar",
            statement: "Numa foto aparecem um rio, uma ponte, uma plantação de milho e um morro com mata. Quais são os elementos naturais e quais são os culturais?",
            steps: ["Naturais: o rio e o morro com mata.", "Culturais, feitos pelo ser humano: a ponte e a plantação."],
            answer: "É uma paisagem modificada, com elementos naturais (rio, morro) e culturais (ponte, plantação).",
        },
        {
            type: "callout",
            tone: "warning",
            text: "Plantação **não** é elemento natural, mesmo tendo plantas: foi o ser humano que plantou. Por isso é elemento **cultural**.",
        },
    ],
    questions: [
        q(
            "Tudo aquilo que conseguimos ver e perceber em um lugar é chamado de:",
            ["Paisagem", "Clima", "Mapa", "Escala"],
            "A",
            "Paisagem é o que percebemos com os sentidos: formas, cores, sons, cheiros.",
        ),
        q(
            "Uma floresta sem interferência humana é um exemplo de paisagem:",
            ["Modificada", "Natural", "Urbana", "Cultural"],
            "B",
            "Paisagem natural é a que quase não sofreu interferência humana.",
        ),
        q(
            "Qual destes é um elemento cultural da paisagem?",
            ["Rio", "Montanha", "Ponte", "Chuva"],
            "C",
            "A ponte foi construída pelo ser humano. Rio, montanha e chuva são elementos naturais.",
        ),
        q(
            "Uma plantação de soja é um elemento:",
            ["Natural, porque tem plantas", "Cultural, porque foi feita pelo ser humano", "Do relevo", "Do clima"],
            "B",
            "Mesmo sendo plantas, a plantação foi organizada pelo trabalho humano: é elemento cultural.",
        ),
        q(
            "O lugar onde vivemos e com o qual temos laços afetivos é chamado, na Geografia, de:",
            ["Lugar", "Paisagem natural", "Território", "Fuso horário"],
            "A",
            "Lugar é o espaço vivido, ligado às nossas experiências e memórias.",
        ),
        q(
            "O espaço transformado pela sociedade ao longo do tempo é o:",
            ["Espaço geográfico", "Espaço sideral", "Mapa", "Relevo"],
            "A",
            "O espaço geográfico é resultado da ação humana sobre a natureza.",
        ),
        q(
            "Uma cidade com prédios, ruas e avenidas é um exemplo de paisagem:",
            ["Natural", "Modificada (humanizada)", "Intocada", "Selvagem"],
            "B",
            "A cidade é totalmente construída pelo ser humano: paisagem modificada.",
        ),
        q(
            "Comparar uma foto de 1950 com uma foto atual da mesma rua serve para perceber:",
            ["Que a paisagem nunca muda", "As transformações da paisagem ao longo do tempo", "O fuso horário", "A latitude"],
            "B",
            "As fotos mostram como a paisagem foi transformada com o tempo.",
        ),
        q(
            "Qual alternativa tem SÓ elementos naturais?",
            ["Rio, mar e vento", "Prédio, rua e praça", "Ponte, rio e estrada", "Plantação, pasto e cerca"],
            "A",
            "Rio, mar e vento existem sem a ação humana. As outras trazem elementos construídos.",
        ),
        q(
            "A paisagem pode ser transformada:",
            ["Só pela natureza", "Só pelo ser humano", "Pela natureza e pelo ser humano", "Não pode ser transformada"],
            "C",
            "Chuva, vento e vulcões mudam a paisagem, e o trabalho humano também.",
        ),
    ],
});

export const STUDY_ORIENTATION = makeStudy(S, {
    id: "orientation",
    title: "Orientação",
    intro: "Orientar-se é saber onde você está e para que direção vai. Para isso usamos os pontos cardeais e colaterais, a rosa dos ventos, o Sol e a bússola.",
    blocks: [
        {
            type: "table",
            title: "Pontos cardeais",
            headers: ["Ponto", "Sigla", "Dica"],
            rows: [
                ["Norte", "N", "Para cima, nos mapas"],
                ["Sul", "S", "Oposto ao norte"],
                ["Leste (ou Este)", "L ou E", "Onde o Sol **nasce**"],
                ["Oeste", "O ou W", "Onde o Sol **se põe**"],
            ],
        },
        {
            type: "text",
            title: "Pontos colaterais",
            paragraphs: [
                "Ficam **entre** os cardeais: **Nordeste (NE)** entre norte e leste; **Sudeste (SE)** entre sul e leste; **Sudoeste (SO)** entre sul e oeste; **Noroeste (NO)** entre norte e oeste.",
                "A **rosa dos ventos** é o desenho que mostra todos esses pontos.",
            ],
        },
        {
            type: "text",
            title: "Orientar-se pelo Sol",
            paragraphs: [
                "Abra os braços com o **braço direito apontando para onde o Sol nasce** (leste). O braço esquerdo aponta para o **oeste**, sua frente é o **norte** e suas costas, o **sul**.",
            ],
        },
        {
            type: "callout",
            tone: "warning",
            text: "O Sol nasce no **leste** e se põe no **oeste** de forma aproximada: a posição exata muda um pouco durante o ano.",
        },
        {
            type: "text",
            title: "Bússola e GPS",
            paragraphs: [
                "A **bússola** tem uma agulha magnetizada que aponta sempre para o **norte magnético**. Hoje também usamos o **GPS**, que funciona com satélites e indica nossa localização exata.",
            ],
        },
        {
            type: "example",
            title: "Exemplo 1 · Direção oposta",
            statement: "Qual é o ponto oposto ao nordeste?",
            steps: ["Nordeste = norte + leste.", "O oposto do norte é o sul e o oposto do leste é o oeste."],
            answer: "Sudoeste (SO).",
        },
        {
            type: "example",
            title: "Exemplo 2 · Pelo Sol",
            statement: "De manhã, Lia ficou de frente para o Sol. Para que direção ela está olhando? O que está às costas dela?",
            steps: ["De manhã, o Sol está no lado em que nasce: o leste.", "O oposto do leste é o oeste."],
            answer: "Ela olha para o leste; às costas dela está o oeste.",
        },
    ],
    questions: [
        q("O Sol nasce aproximadamente no:", ["Norte", "Sul", "Leste", "Oeste"], "C", "O Sol nasce a leste (nascente) e se põe a oeste (poente)."),
        q(
            "Quais são os quatro pontos cardeais?",
            ["Norte, Sul, Leste e Oeste", "Nordeste, Sudeste, Sudoeste e Noroeste", "Direita, Esquerda, Frente e Trás", "Equador, Trópico, Polo e Meridiano"],
            "A",
            "Os pontos cardeais são norte, sul, leste e oeste. Nordeste, sudeste, sudoeste e noroeste são pontos colaterais.",
        ),
        q("O ponto colateral entre o norte e o leste é o:", ["Noroeste", "Nordeste", "Sudeste", "Sudoeste"], "B", "Nordeste (NE) fica entre norte e leste."),
        q("Qual é o ponto oposto ao sudeste?", ["Nordeste", "Noroeste", "Sudoeste", "Norte"], "B", "Sudeste = sul + leste. O oposto é norte + oeste: noroeste."),
        q(
            "Com o braço direito apontando para o nascer do Sol, à sua frente fica o:",
            ["Sul", "Norte", "Leste", "Oeste"],
            "B",
            "Braço direito no leste, esquerdo no oeste, frente no norte e costas no sul.",
        ),
        q(
            "O desenho que mostra os pontos cardeais e colaterais é a:",
            ["Escala", "Legenda", "Rosa dos ventos", "Linha do Equador"],
            "C",
            "A rosa dos ventos mostra todas as direções.",
        ),
        q(
            "A agulha da bússola aponta sempre para o:",
            ["Sul geográfico", "Norte magnético", "Leste", "Equador"],
            "B",
            "A agulha magnetizada da bússola se alinha ao campo magnético da Terra e aponta para o norte magnético.",
        ),
        q("No fim da tarde, o Sol está se pondo do lado:", ["Leste", "Oeste", "Norte", "Sul"], "B", "O Sol se põe no oeste (poente)."),
        q("O GPS indica nossa localização usando:", ["Estrelas", "Satélites", "O vento", "Mapas de papel"], "B", "O GPS recebe sinais de satélites para calcular a posição."),
        q(
            "Pedro anda para o sul e depois vira totalmente para trás. Para onde ele fica olhando?",
            ["Leste", "Oeste", "Norte", "Sul"],
            "C",
            "Virar para trás é ir para a direção oposta: o oposto do sul é o norte.",
        ),
    ],
});

export const STUDY_CARTOGRAPHY = makeStudy(S, {
    id: "cartography",
    title: "Cartografia",
    intro: "Cartografia é a ciência que faz mapas. Um mapa é uma representação reduzida de um lugar visto de cima. Para lê-lo, precisamos entender título, legenda, escala e as coordenadas geográficas.",
    blocks: [
        {
            type: "table",
            title: "Elementos de um mapa",
            headers: ["Elemento", "Para que serve"],
            rows: [
                ["Título", "Diz **o que** o mapa mostra (ex.: “Brasil: divisão política”)"],
                ["Legenda", "Explica os **símbolos e cores** usados"],
                ["Escala", "Mostra **quantas vezes** o lugar foi reduzido"],
                ["Orientação (rosa dos ventos)", "Mostra as direções, principalmente o norte"],
                ["Fonte", "De onde vieram as informações"],
            ],
        },
        {
            type: "text",
            title: "Escala",
            paragraphs: [
                "Na escala **1 : 100 000** (lê-se “um para cem mil”), cada **1 cm** no mapa vale **100 000 cm** no real, ou seja, **1 km**.",
                "Lembre: 100 cm = 1 m e 100 000 cm = 1 km.",
            ],
        },
        {
            type: "example",
            title: "Exemplo 1 · Distância real",
            statement: "Num mapa de escala 1 : 100 000, duas cidades estão a 5 cm uma da outra. Qual a distância real?",
            steps: ["Cada 1 cm vale 1 km.", "5 cm × 1 km = 5 km."],
            answer: "5 km.",
        },
        {
            type: "callout",
            tone: "remember",
            text: "Escala **grande** (ex.: 1 : 1 000) = muitos **detalhes** de uma área pequena (planta de bairro). Escala **pequena** (ex.: 1 : 50 000 000) = área **grande** com poucos detalhes (mapa-múndi).",
        },
        {
            type: "table",
            title: "Linhas imaginárias",
            headers: ["Linha", "Como é", "Mais importante"],
            rows: [
                ["Paralelos", "Linhas **horizontais**, paralelas ao Equador", "**Equador** (0°): divide a Terra em hemisférios **Norte** e **Sul**"],
                ["Meridianos", "Linhas **verticais**, de um polo ao outro", "**Greenwich** (0°): divide a Terra em hemisférios **Leste** (oriental) e **Oeste** (ocidental)"],
            ],
        },
        {
            type: "table",
            title: "Coordenadas geográficas",
            headers: ["Coordenada", "Mede a distância até…", "Vai de", "Medida pelos"],
            rows: [
                ["**Latitude**", "a Linha do **Equador**", "0° a 90° norte ou sul", "Paralelos"],
                ["**Longitude**", "o Meridiano de **Greenwich**", "0° a 180° leste ou oeste", "Meridianos"],
            ],
        },
        {
            type: "callout",
            tone: "tip",
            title: "Para não confundir",
            text: "**Latitude** sobe e desce, como degraus de uma escada: norte ou sul do Equador. **Longitude** é como uma estrada **longa** que vai de leste a oeste, a partir de Greenwich.",
        },
        {
            type: "example",
            title: "Exemplo 2 · Hemisférios do Brasil",
            statement: "Em quais hemisférios fica a maior parte do Brasil?",
            steps: ["A maior parte do Brasil fica abaixo do Equador: hemisfério Sul.", "Todo o Brasil fica a oeste de Greenwich: hemisfério Oeste (ocidental)."],
            answer: "Hemisfério Sul e hemisfério Oeste (ocidental).",
        },
    ],
    questions: [
        q(
            "Qual elemento do mapa explica o significado dos símbolos e cores?",
            ["Título", "Legenda", "Escala", "Fonte"],
            "B",
            "A legenda é a “chave” para entender os símbolos e as cores do mapa.",
        ),
        q(
            "Qual elemento mostra quantas vezes o lugar real foi reduzido no mapa?",
            ["Legenda", "Título", "Escala", "Rosa dos ventos"],
            "C",
            "A escala indica a proporção entre o mapa e a realidade.",
        ),
        q("Num mapa de escala 1 : 100 000, 3 cm correspondem a:", ["3 m", "30 km", "3 km", "300 km"], "C", "Nessa escala, 1 cm = 100 000 cm = 1 km. Então 3 cm = 3 km."),
        q(
            "A Linha do Equador divide a Terra nos hemisférios:",
            ["Leste e Oeste", "Norte e Sul", "Oriental e Ocidental", "Ártico e Antártico"],
            "B",
            "O Equador é o paralelo 0° e separa os hemisférios Norte e Sul.",
        ),
        q(
            "O Meridiano de Greenwich divide a Terra nos hemisférios:",
            ["Norte e Sul", "Leste e Oeste", "Equatorial e Tropical", "Superior e Inferior"],
            "B",
            "Greenwich é o meridiano 0° e separa os hemisférios Leste (oriental) e Oeste (ocidental).",
        ),
        q(
            "Os paralelos são linhas imaginárias:",
            ["Verticais, de polo a polo", "Horizontais, paralelas ao Equador", "Que mostram as estradas", "Que indicam o relevo"],
            "B",
            "Paralelos são horizontais e paralelos à Linha do Equador.",
        ),
        q(
            "A latitude é a distância, em graus, até:",
            ["O Meridiano de Greenwich", "A Linha do Equador", "O Polo Sul", "O Trópico de Capricórnio"],
            "B",
            "Latitude é medida a partir do Equador, de 0° a 90° norte ou sul.",
        ),
        q(
            "A longitude é medida a partir do:",
            ["Equador", "Meridiano de Greenwich", "Trópico de Câncer", "Polo Norte"],
            "B",
            "Longitude é a distância até Greenwich, de 0° a 180° leste ou oeste.",
        ),
        q(
            "Uma planta de bairro, com muitos detalhes de uma área pequena, usa escala:",
            ["Pequena", "Grande", "Nenhuma", "Só numérica"],
            "B",
            "Escala grande mostra áreas pequenas com muitos detalhes.",
        ),
        q(
            "O Brasil está totalmente no hemisfério:",
            ["Leste (oriental)", "Oeste (ocidental)", "Norte", "Sul"],
            "B",
            "Todo o território brasileiro fica a oeste de Greenwich. Já em relação ao Equador, a maior parte está no Sul, mas uma parte está no Norte.",
        ),
    ],
});

export const STUDY_RELIEF = makeStudy(S, {
    id: "earth-structure-and-relief",
    title: "Estrutura da Terra e relevo",
    intro: "Relevo são as formas da superfície da Terra: montanhas, planaltos, planícies e depressões. Essas formas são criadas por forças de dentro da Terra e modeladas por forças de fora, como chuva, vento e rios.",
    blocks: [
        {
            type: "table",
            title: "Camadas da Terra",
            headers: ["Camada", "Como é"],
            rows: [
                ["Crosta", "Camada fina e sólida, onde vivemos; dividida em **placas tectônicas**"],
                ["Manto", "Abaixo da crosta, com rochas pastosas e muito quentes (**magma**)"],
                ["Núcleo", "O centro, formado principalmente por ferro e níquel; o mais quente"],
            ],
        },
        {
            type: "text",
            title: "Quem forma e quem modela o relevo",
            paragraphs: [
                "**Agentes internos** (de dentro da Terra) formam o relevo: o movimento das **placas tectônicas**, os **vulcões** e os **terremotos**. Grandes cordilheiras, como os Andes, surgiram do choque entre placas.",
                "**Agentes externos** (de fora) desgastam e modelam o relevo: **chuva, vento, rios, mar, gelo** e também o **ser humano**. Esse desgaste se chama **erosão**.",
            ],
        },
        {
            type: "table",
            title: "Formas de relevo",
            headers: ["Forma", "Como é", "O que predomina"],
            rows: [
                ["Montanha", "Grande elevação com altitudes elevadas", "Agentes internos"],
                ["Planalto", "Terreno elevado e mais ou menos plano, com bordas onde há **mais desgaste** (erosão) do que acúmulo", "Erosão"],
                ["Planície", "Terreno plano e baixo, onde há **mais acúmulo de sedimentos** do que desgaste", "Sedimentação"],
                ["Depressão", "Área **mais baixa** que as áreas em volta", "Erosão"],
            ],
        },
        {
            type: "callout",
            tone: "tip",
            title: "Planalto × planície",
            text: "No **planalto**, os sedimentos **saem** (erosão). Na **planície**, os sedimentos **chegam e se acumulam** (sedimentação), como nas margens de um rio.",
        },
        {
            type: "text",
            title: "O relevo do Brasil",
            paragraphs: [
                "No Brasil predominam **planaltos** e **depressões**. Não temos grandes cordilheiras porque o país fica no meio de uma placa tectônica, longe das bordas onde as placas se chocam. Por isso também quase não temos vulcões ativos nem grandes terremotos.",
                "Exemplo de planície: a **Planície do Pantanal**. O ponto mais alto do Brasil é o **Pico da Neblina** (AM).",
            ],
        },
        {
            type: "example",
            title: "Exemplo · Qual forma de relevo?",
            statement: "Uma área plana, baixa, nas margens de um grande rio, onde o rio deposita lama e areia nas cheias. Que forma de relevo é essa?",
            steps: ["É plana e baixa.", "Recebe sedimentos (há mais acúmulo do que desgaste)."],
            answer: "Planície.",
        },
    ],
    questions: [
        q(
            "A camada da Terra dividida em placas tectônicas, onde vivemos, é a:",
            ["Crosta", "Manto", "Núcleo", "Atmosfera"],
            "A",
            "A crosta é a camada externa e sólida, dividida em placas tectônicas.",
        ),
        q(
            "Qual destes é um agente INTERNO de formação do relevo?",
            ["Chuva", "Vento", "Vulcanismo", "Rios"],
            "C",
            "Vulcões são forças que vêm de dentro da Terra. Chuva, vento e rios são agentes externos.",
        ),
        q(
            "O desgaste do relevo pela chuva, vento e rios chama-se:",
            ["Vulcanismo", "Erosão", "Tectonismo", "Fusão"],
            "B",
            "Erosão é o desgaste e o transporte de material da superfície pelos agentes externos.",
        ),
        q(
            "Terreno plano e baixo onde há mais acúmulo de sedimentos do que desgaste é a:",
            ["Planície", "Montanha", "Depressão", "Planalto"],
            "A",
            "Na planície predomina a sedimentação, como nas margens dos rios.",
        ),
        q(
            "Terreno elevado, mais ou menos plano, onde a erosão é maior que a sedimentação, é o:",
            ["Planície", "Planalto", "Vale", "Litoral"],
            "B",
            "No planalto, o desgaste é maior que o acúmulo de sedimentos.",
        ),
        q(
            "Uma área mais baixa que as áreas ao seu redor é uma:",
            ["Montanha", "Depressão", "Serra", "Cordilheira"],
            "B",
            "Depressão é uma área rebaixada em relação ao que está em volta.",
        ),
        q(
            "As grandes cordilheiras, como os Andes, foram formadas principalmente:",
            ["Pela chuva", "Pelo choque entre placas tectônicas", "Pelo vento", "Pela ação dos rios"],
            "B",
            "Quando placas tectônicas se chocam, a crosta se dobra e se eleva, formando cordilheiras.",
        ),
        q(
            "Quais formas de relevo predominam no Brasil?",
            ["Montanhas e cordilheiras", "Planaltos e depressões", "Vulcões e geleiras", "Só planícies"],
            "B",
            "O relevo brasileiro é formado principalmente por planaltos e depressões.",
        ),
        q(
            "Por que o Brasil quase não tem terremotos fortes nem vulcões ativos?",
            ["Porque é um país muito quente", "Porque fica no meio de uma placa tectônica, longe das bordas", "Porque não tem rios", "Porque está no hemisfério Norte"],
            "B",
            "Terremotos e vulcões são mais comuns nas bordas das placas. O Brasil fica no centro da Placa Sul-Americana.",
        ),
        q(
            "O Pantanal é um exemplo de:",
            ["Montanha", "Planície", "Planalto", "Cordilheira"],
            "B",
            "O Pantanal é uma grande planície que alaga nas cheias e recebe sedimentos dos rios.",
        ),
    ],
});
