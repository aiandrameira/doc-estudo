import { TpSubject } from "@domain/enums";

import { makeStudy, q } from "../../../helpers";

const S = TpSubject.Geography;

export const STUDY_SOLAR_SYSTEM = makeStudy(S, {
    id: "earth-in-the-solar-system",
    title: "Terra no Sistema Solar",
    intro: "A Terra é um dos oito planetas que giram em torno do Sol. Os movimentos de rotação e translação marcam os dias, os anos e as estações.",
    blocks: [
        {
            type: "text",
            title: "O Sistema Solar",
            paragraphs: [
                "O **Sol** é uma **estrela**: tem luz e calor próprios. Ao redor dele giram **8 planetas**, além de satélites, asteroides e cometas.",
                "Os planetas **não têm luz própria**: refletem a luz do Sol. A **Lua** é o **satélite natural** da Terra.",
            ],
        },
        {
            type: "table",
            title: "Os planetas, a partir do Sol",
            headers: ["Ordem", "Planeta", "Curiosidade"],
            rows: [
                ["1º", "Mercúrio", "O menor e o mais próximo do Sol"],
                ["2º", "Vênus", "O mais quente"],
                ["3º", "**Terra**", "Único com vida conhecida e água líquida na superfície"],
                ["4º", "Marte", "O planeta vermelho"],
                ["5º", "Júpiter", "O maior"],
                ["6º", "Saturno", "Famoso pelos anéis"],
                ["7º", "Urano", "Gira “deitado”"],
                ["8º", "Netuno", "O mais distante do Sol"],
            ],
        },
        {
            type: "callout",
            tone: "tip",
            title: "Frase para decorar a ordem",
            text: "“**M**inha **V**ó **T**em **M**uitas **J**oias, **S**ó **U**sa **N**o domingo”: Mercúrio, Vênus, Terra, Marte, Júpiter, Saturno, Urano, Netuno.",
        },
        {
            type: "table",
            title: "Movimentos da Terra",
            headers: ["Movimento", "Duração", "Consequência"],
            rows: [
                ["Rotação (em torno de si)", "Cerca de 24 horas", "Dia e noite"],
                ["Translação (em torno do Sol)", "Cerca de 365 dias", "O ano e, com a inclinação do eixo, as estações"],
            ],
        },
        {
            type: "text",
            title: "As estações do ano",
            paragraphs: [
                "Como o eixo da Terra é **inclinado**, durante a translação cada hemisfério recebe mais luz em uma época e menos em outra. Por isso as estações são **opostas** nos dois hemisférios: quando é verão no Brasil (Sul), é inverno nos Estados Unidos (Norte).",
            ],
        },
    ],
    questions: [
        q("O Sol é:", ["Um planeta", "Uma estrela", "Um satélite", "Um cometa"], "B", "O Sol é uma estrela, com luz e calor próprios."),
        q("Quantos planetas tem o Sistema Solar?", ["7", "8", "9", "10"], "B", "São 8 planetas: Mercúrio, Vênus, Terra, Marte, Júpiter, Saturno, Urano e Netuno."),
        q("Qual é a posição da Terra a partir do Sol?", ["1º", "2º", "3º", "4º"], "C", "A Terra é o 3º planeta, depois de Mercúrio e Vênus."),
        q("Qual é o maior planeta do Sistema Solar?", ["Terra", "Saturno", "Júpiter", "Netuno"], "C", "Júpiter é o maior planeta."),
        q("A Lua é:", ["Uma estrela", "O satélite natural da Terra", "Um planeta", "Um asteroide"], "B", "A Lua gira em torno da Terra e reflete a luz do Sol."),
        q(
            "Os planetas brilham no céu porque:",
            ["Têm luz própria", "Refletem a luz do Sol", "São estrelas", "Pegam fogo"],
            "B",
            "Planetas não produzem luz; refletem a luz que recebem do Sol.",
        ),
        q("Qual planeta é conhecido como “planeta vermelho”?", ["Vênus", "Marte", "Mercúrio", "Urano"], "B", "Marte tem um solo rico em óxido de ferro, que dá a cor avermelhada."),
        q(
            "O movimento de translação da Terra, junto com a inclinação do eixo, provoca:",
            ["O dia e a noite", "As estações do ano", "Os terremotos", "As marés"],
            "B",
            "Durante a translação, a inclinação faz cada hemisfério receber mais ou menos luz: as estações.",
        ),
        q(
            "Quando é verão no Brasil, nos países do hemisfério Norte é:",
            ["Verão também", "Inverno", "Sempre primavera", "Não há estação"],
            "B",
            "As estações são opostas nos dois hemisférios.",
        ),
        q("Qual planeta é famoso pelos seus anéis?", ["Saturno", "Marte", "Terra", "Mercúrio"], "A", "Saturno tem os anéis mais visíveis, formados por gelo e rochas."),
    ],
});

export const STUDY_HYDROGRAPHY = makeStudy(S, {
    id: "hydrography",
    title: "Hidrografia",
    intro: "Hidrografia estuda as águas da Terra: rios, lagos, oceanos e o ciclo que faz a água circular entre o céu e o chão. O Brasil tem uma das maiores reservas de água doce do mundo.",
    blocks: [
        {
            type: "list",
            title: "O ciclo da água",
            ordered: true,
            items: [
                "**Evaporação**: o calor do Sol faz a água de rios, lagos e mares virar vapor. As plantas também liberam vapor (transpiração).",
                "**Condensação**: no alto, o vapor esfria e forma gotinhas, que viram as **nuvens**.",
                "**Precipitação**: as gotas ficam pesadas e caem como **chuva**, neve ou granizo.",
                "**Infiltração e escoamento**: a água penetra no solo (formando lençóis subterrâneos) ou corre para os rios e mares. E o ciclo recomeça.",
            ],
        },
        {
            type: "table",
            title: "As partes de um rio",
            headers: ["Parte", "O que é"],
            rows: [
                ["Nascente", "Onde o rio começa"],
                ["Foz", "Onde o rio termina (deságua em outro rio, lago ou no mar)"],
                ["Leito", "O “caminho” por onde a água corre"],
                ["Margens", "Os lados do rio (direita e esquerda, olhando para a foz)"],
                ["Afluente", "Rio menor que deságua em um rio principal"],
                ["Bacia hidrográfica", "Toda a área drenada por um rio principal e seus afluentes"],
            ],
        },
        {
            type: "text",
            title: "Os rios do Brasil",
            paragraphs: [
                "A **Bacia Amazônica** é a maior do mundo. O rio **São Francisco**, o “Velho Chico”, atravessa o sertão e é muito importante para o Nordeste. Muitos rios brasileiros de planalto são usados para gerar energia nas **usinas hidrelétricas**.",
            ],
        },
        {
            type: "callout",
            tone: "remember",
            text: "A maior parte da água da Terra é **salgada** (oceanos). Só uma pequena parte é água doce disponível, por isso é preciso economizar e não poluir.",
        },
    ],
    questions: [
        q(
            "No ciclo da água, a passagem da água dos rios e mares para vapor é a:",
            ["Condensação", "Evaporação", "Precipitação", "Infiltração"],
            "B",
            "Com o calor do Sol, a água líquida vira vapor: evaporação.",
        ),
        q("As nuvens se formam por:", ["Evaporação", "Condensação do vapor de água", "Infiltração", "Fusão"], "B", "No alto, o vapor esfria e forma gotinhas: condensação."),
        q("A chuva é uma forma de:", ["Precipitação", "Evaporação", "Transpiração", "Infiltração"], "A", "Quando as gotas ficam pesadas, caem: é a precipitação."),
        q("O lugar onde o rio nasce é chamado de:", ["Foz", "Nascente", "Leito", "Afluente"], "B", "A nascente é o começo do rio."),
        q(
            "A foz de um rio é:",
            ["Onde ele começa", "Onde ele deságua", "Sua margem", "Seu afluente"],
            "B",
            "A foz é o fim do rio, onde ele deságua no mar, num lago ou em outro rio.",
        ),
        q("Um rio menor que deságua num rio principal é um:", ["Afluente", "Oceano", "Lago", "Delta"], "A", "Afluentes alimentam o rio principal com suas águas."),
        q(
            "A área formada por um rio principal e todos os seus afluentes é a:",
            ["Foz", "Bacia hidrográfica", "Nascente", "Margem"],
            "B",
            "Bacia hidrográfica é toda a região drenada por um rio e seus afluentes.",
        ),
        q(
            "Qual é a maior bacia hidrográfica do mundo?",
            ["Bacia do São Francisco", "Bacia Amazônica", "Bacia do Paraná", "Bacia do Nilo"],
            "B",
            "A Bacia Amazônica é a maior do planeta em área e volume de água.",
        ),
        q(
            "Usinas hidrelétricas usam a força da água dos rios para:",
            ["Produzir sal", "Gerar energia elétrica", "Fazer chover", "Criar peixes"],
            "B",
            "A água movimenta turbinas que geram eletricidade.",
        ),
        q(
            "Por que é importante economizar água doce?",
            ["Porque ela é infinita", "Porque só uma pequena parte da água da Terra é doce e disponível", "Porque a água salgada acabou", "Não é importante"],
            "B",
            "A maior parte da água é salgada; a água doce disponível é pouca e precisa ser preservada.",
        ),
    ],
});

export const STUDY_CLIMATE_VEGETATION = makeStudy(S, {
    id: "climate-and-vegetation",
    title: "Clima e vegetação",
    intro: "Tempo e clima não são a mesma coisa. E o clima de cada região, junto com o solo e o relevo, define a vegetação. No Brasil, isso forma seis grandes biomas.",
    blocks: [
        {
            type: "table",
            title: "Tempo × clima",
            headers: ["", "Tempo", "Clima"],
            rows: [
                ["O que é", "Como está a atmosfera **agora**", "O padrão observado durante **muitos anos**"],
                ["Exemplo", "“Hoje está chovendo e frio.”", "“No Sul, os invernos são frios.”"],
            ],
        },
        {
            type: "text",
            title: "O que influencia o clima",
            paragraphs: [
                "**Latitude** (perto do Equador é mais quente; perto dos polos, mais frio), **altitude** (quanto mais alto, mais frio), **proximidade do mar**, **massas de ar** e **vegetação**.",
            ],
        },
        {
            type: "table",
            title: "Os biomas brasileiros",
            headers: ["Bioma", "Onde", "Características"],
            rows: [
                ["Amazônia", "Norte", "Maior floresta tropical do mundo; quente e muito úmida; enorme biodiversidade"],
                ["Cerrado", "Centro-Oeste principalmente", "Árvores baixas de troncos tortos e casca grossa; estação seca e chuvosa; “berço das águas”"],
                ["Caatinga", "Nordeste (sertão)", "Clima semiárido; plantas que perdem as folhas na seca; cactos como o mandacaru"],
                ["Mata Atlântica", "Litoral", "Floresta úmida; o bioma mais desmatado, restam poucos trechos"],
                ["Pantanal", "Mato Grosso e Mato Grosso do Sul", "Maior planície alagável do mundo; cheias e secas; muitos animais"],
                ["Pampa", "Rio Grande do Sul", "Campos com vegetação rasteira (gramíneas); usado para criar gado"],
            ],
        },
        {
            type: "callout",
            tone: "tip",
            text: "Planta que perde as folhas na seca e guarda água (cacto) → **Caatinga**. Árvore de tronco torto e casca grossa → **Cerrado**. Campo de grama → **Pampa**.",
        },
    ],
    questions: [
        q("“Hoje está muito quente” fala sobre:", ["O clima", "O tempo", "A vegetação", "O relevo"], "B", "Descreve como está a atmosfera neste momento: é o tempo."),
        q("“O Nordeste tem verões quentes e secos” fala sobre:", ["O tempo", "O clima", "A hidrografia", "A cartografia"], "B", "É um padrão de muitos anos: é o clima."),
        q(
            "Quanto maior a altitude, o clima tende a ser:",
            ["Mais quente", "Mais frio", "Mais chuvoso sempre", "Igual"],
            "B",
            "Em lugares mais altos, a temperatura costuma ser menor.",
        ),
        q(
            "Lugares próximos à Linha do Equador costumam ser:",
            ["Frios", "Quentes", "Gelados", "Sem estações de chuva"],
            "B",
            "Perto do Equador, a luz do Sol chega mais direta, e o clima é quente.",
        ),
        q("A maior floresta tropical do mundo é a:", ["Mata Atlântica", "Amazônia", "Caatinga", "Cerrado"], "B", "A Floresta Amazônica é a maior floresta tropical do planeta."),
        q(
            "O bioma com árvores de troncos tortos e casca grossa, no Centro-Oeste, é o:",
            ["Pampa", "Cerrado", "Pantanal", "Amazônia"],
            "B",
            "Troncos retorcidos e casca grossa são marcas do Cerrado.",
        ),
        q(
            "O mandacaru e as plantas que perdem as folhas na seca são típicos da:",
            ["Caatinga", "Mata Atlântica", "Amazônia", "Pampa"],
            "A",
            "A Caatinga tem clima semiárido, com plantas adaptadas à falta de água.",
        ),
        q(
            "O bioma brasileiro mais desmatado é a:",
            ["Amazônia", "Mata Atlântica", "Caatinga", "Pampa"],
            "B",
            "A Mata Atlântica ocupava o litoral, onde estão as maiores cidades, e restam poucos trechos.",
        ),
        q("A maior planície alagável do mundo é o:", ["Pampa", "Pantanal", "Cerrado", "Sertão"], "B", "O Pantanal alaga nas cheias e tem enorme diversidade de animais."),
        q(
            "Os campos com vegetação rasteira do Rio Grande do Sul formam o:",
            ["Pampa", "Cerrado", "Pantanal", "Caatinga"],
            "A",
            "O Pampa tem campos de gramíneas, muito usados para criar gado.",
        ),
    ],
});

export const STUDY_ECONOMY = makeStudy(S, {
    id: "economic-activities",
    title: "Atividades econômicas",
    intro: "As atividades econômicas são os trabalhos que as pessoas fazem para produzir bens e serviços. Elas se dividem em três setores e ligam o campo à cidade.",
    blocks: [
        {
            type: "table",
            title: "Os três setores da economia",
            headers: ["Setor", "O que faz", "Exemplos"],
            rows: [
                ["**Primário**", "Retira produtos da natureza", "Agricultura, pecuária, pesca, extrativismo (madeira, minérios)"],
                ["**Secundário**", "Transforma matéria-prima em produtos: a indústria", "Fábricas de roupas, carros, alimentos; construção civil"],
                ["**Terciário**", "Comércio e serviços", "Lojas, escolas, hospitais, bancos, transporte, turismo"],
            ],
        },
        {
            type: "example",
            title: "Exemplo · Do campo à mesa",
            statement: "Siga o caminho de uma calça jeans: em que setor está cada etapa?",
            steps: ["Plantar e colher o algodão: setor **primário**.", "Fiar, tecer e costurar na fábrica: setor **secundário**.", "Vender a calça na loja: setor **terciário**."],
            answer: "Os três setores dependem uns dos outros.",
        },
        {
            type: "text",
            title: "Campo e cidade",
            paragraphs: [
                "O **campo** (espaço rural) produz alimentos e matérias-primas. A **cidade** (espaço urbano) concentra indústrias, comércio e serviços.",
                "Os dois estão ligados: a cidade compra os alimentos do campo, e o campo usa máquinas, remédios e serviços da cidade.",
            ],
        },
        {
            type: "callout",
            tone: "remember",
            text: "Hoje a maior parte da população brasileira vive nas cidades, e o setor que mais emprega é o **terciário** (comércio e serviços).",
        },
    ],
    questions: [
        q("Plantar soja é uma atividade do setor:", ["Primário", "Secundário", "Terciário", "Industrial"], "A", "Agricultura retira produtos da natureza: setor primário."),
        q(
            "Uma fábrica de chocolates pertence ao setor:",
            ["Primário", "Secundário", "Terciário", "Extrativo"],
            "B",
            "A indústria transforma matéria-prima em produtos: setor secundário.",
        ),
        q("Um professor dando aula trabalha no setor:", ["Primário", "Secundário", "Terciário", "Agrícola"], "C", "Educação é um serviço: setor terciário."),
        q("A pesca pertence ao setor:", ["Primário", "Secundário", "Terciário", "Comercial"], "A", "A pesca retira recursos da natureza."),
        q("O comércio (lojas, supermercados) faz parte do setor:", ["Primário", "Secundário", "Terciário", "Pecuário"], "C", "Comércio e serviços formam o setor terciário."),
        q(
            "A extração de minério de ferro é uma atividade:",
            ["Do setor primário (extrativismo)", "Do setor terciário", "De serviço", "Industrial de transformação"],
            "A",
            "Retirar minérios da natureza é extrativismo mineral, setor primário.",
        ),
        q("O espaço rural é:", ["A cidade", "O campo", "O centro comercial", "O shopping"], "B", "Rural é o espaço do campo, com plantações e criações."),
        q(
            "Qual alternativa mostra a ligação entre campo e cidade?",
            [
                "O campo não precisa da cidade",
                "A cidade consome alimentos do campo e o campo usa máquinas e serviços da cidade",
                "A cidade produz todo o seu alimento",
                "Não há ligação",
            ],
            "B",
            "Campo e cidade dependem um do outro.",
        ),
        q("A criação de gado é chamada de:", ["Agricultura", "Pecuária", "Indústria", "Comércio"], "B", "Pecuária é a criação de animais, atividade do setor primário."),
        q("No caminho “algodão → tecido → loja”, a etapa da loja é do setor:", ["Primário", "Secundário", "Terciário", "Nenhum"], "C", "Vender é comércio: setor terciário."),
    ],
});
