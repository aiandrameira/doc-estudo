import { TpSubject } from "@domain/enums";

import { makeStudy, q } from "../../../helpers";

const S = TpSubject.History;

export const STUDY_FIRST_PEOPLES = makeStudy(S, {
    id: "first-peoples-of-america",
    title: "Primeiros povos da América e do Brasil",
    intro: "Muito antes da chegada dos europeus, a América já era habitada havia milhares de anos. Fósseis, pinturas e objetos encontrados no Brasil ajudam a contar essa história.",
    blocks: [
        {
            type: "text",
            title: "Como os humanos chegaram à América",
            paragraphs: [
                "A teoria mais aceita diz que grupos vindos da **Ásia** atravessaram o **Estreito de Bering** (entre a Sibéria e o Alasca) durante a **Era do Gelo**, quando o mar estava mais baixo e havia uma passagem de terra.",
                "Outra hipótese é a de que alguns grupos teriam chegado pelo **Oceano Pacífico**, navegando de ilha em ilha. Os cientistas ainda pesquisam e debatem as datas.",
            ],
        },
        {
            type: "table",
            title: "Vestígios importantes no Brasil",
            headers: ["Vestígio", "Onde", "Por que é importante"],
            rows: [
                ["**Luzia**", "Lagoa Santa (MG)", "Crânio de cerca de 11 mil anos, um dos fósseis humanos mais antigos da América"],
                ["**Serra da Capivara**", "Piauí", "Milhares de pinturas rupestres e vestígios muito antigos de ocupação humana"],
                ["**Sambaquis**", "Litoral (principalmente Sul e Sudeste)", "Montes de conchas, ossos e objetos deixados por povos pescadores e coletores"],
                ["**Cerâmica marajoara**", "Ilha de Marajó (PA)", "Peças de cerâmica decoradas, mostrando sociedades organizadas na Amazônia"],
            ],
        },
        {
            type: "text",
            title: "Os povos indígenas",
            paragraphs: [
                "Quando os portugueses chegaram, em 1500, havia **milhões de indígenas** vivendo no território, divididos em centenas de povos com línguas, costumes e crenças diferentes, como os tupis, os jês e os aruaques.",
                "Os povos indígenas não são coisa do passado: hoje vivem no Brasil **mais de 300 povos**, que falam mais de 270 línguas.",
            ],
        },
        {
            type: "callout",
            tone: "warning",
            text: "Não diga que os portugueses “descobriram” um lugar vazio: o território já era habitado por muitos povos havia milhares de anos.",
        },
    ],
    questions: [
        q(
            "Segundo a teoria mais aceita, os primeiros humanos chegaram à América pelo:",
            ["Oceano Atlântico, vindos da Europa", "Estreito de Bering, vindos da Ásia", "Rio Amazonas", "Canal do Panamá"],
            "B",
            "Durante a Era do Gelo, grupos asiáticos atravessaram a passagem de terra no Estreito de Bering.",
        ),
        q(
            "Luzia é:",
            ["Uma pintura rupestre", "Um dos fósseis humanos mais antigos da América, encontrado em Minas Gerais", "Uma cidade indígena", "Uma rainha portuguesa"],
            "B",
            "O crânio de Luzia, com cerca de 11 mil anos, foi achado em Lagoa Santa (MG).",
        ),
        q(
            "A Serra da Capivara, no Piauí, é famosa por:",
            ["Pirâmides", "Pinturas rupestres", "Castelos medievais", "Moedas romanas"],
            "B",
            "O parque tem milhares de pinturas rupestres e vestígios antigos de ocupação humana.",
        ),
        q(
            "Os sambaquis são:",
            ["Templos indígenas de pedra", "Montes de conchas e restos deixados por povos antigos do litoral", "Rios do Nordeste", "Ferramentas de metal"],
            "B",
            "Sambaquis são grandes acúmulos de conchas, ossos e objetos feitos por povos pescadores e coletores.",
        ),
        q(
            "A cerâmica marajoara foi produzida por povos que viviam:",
            ["No Pampa", "Na Ilha de Marajó, no Pará", "Na Serra do Mar", "Em Portugal"],
            "B",
            "A cerâmica marajoara vem da Ilha de Marajó, na foz do Amazonas.",
        ),
        q(
            "Em 1500, o território que hoje é o Brasil:",
            ["Estava vazio", "Era habitado por milhões de indígenas de muitos povos", "Era habitado só por europeus", "Era coberto de gelo"],
            "B",
            "Havia centenas de povos indígenas, com línguas e culturas diferentes.",
        ),
        q(
            "Por que a Era do Gelo facilitou a chegada à América?",
            [
                "Porque o mar congelou e virou estrada",
                "Porque o nível do mar baixou e surgiu uma passagem de terra",
                "Porque havia barcos a motor",
                "Porque a Ásia e a América eram um país só",
            ],
            "B",
            "Com muita água presa no gelo, o mar ficou mais baixo e apareceu uma ligação de terra entre Ásia e América.",
        ),
        q(
            "Hoje, os povos indígenas no Brasil:",
            ["Não existem mais", "São mais de 300 povos, com muitas línguas", "Falam todos a mesma língua", "Vivem só em museus"],
            "B",
            "Os povos indígenas continuam existindo, com mais de 300 povos e mais de 270 línguas.",
        ),
        q(
            "Pinturas rupestres e fósseis são, para o historiador:",
            ["Lendas", "Fontes históricas", "Brinquedos", "Mapas"],
            "B",
            "São vestígios que ajudam a conhecer como viviam os primeiros povos.",
        ),
        q(
            "Os tupis e os jês eram:",
            ["Navegadores fenícios", "Grupos de povos indígenas do Brasil", "Reis europeus", "Deuses gregos"],
            "B",
            "Tupis, jês e aruaques são grandes grupos linguísticos de povos indígenas.",
        ),
    ],
});

export const STUDY_HEBREWS_PHOENICIANS_PERSIANS = makeStudy(S, {
    id: "hebrews-phoenicians-persians",
    title: "Hebreus, fenícios e persas",
    intro: "Na Antiguidade, além de mesopotâmicos e egípcios, outros povos do Oriente deixaram heranças importantes: os hebreus com o monoteísmo, os fenícios com o alfabeto e os persas com um grande império organizado.",
    blocks: [
        {
            type: "table",
            title: "Os três povos",
            headers: ["Povo", "Onde viviam", "Destaques"],
            rows: [
                ["**Hebreus**", "Palestina (Canaã), perto do rio Jordão", "**Monoteísmo** (crença em um só Deus); sua história está na Bíblia; origem do judaísmo"],
                [
                    "**Fenícios**",
                    "Litoral do atual Líbano, no mar Mediterrâneo",
                    "**Navegadores e comerciantes**; criaram um **alfabeto** de 22 letras; fundaram cidades como Cartago",
                ],
                [
                    "**Persas**",
                    "Planalto do Irã",
                    "Grande **império**; divisão em províncias (satrapias); **Estrada Real**; moeda própria; respeito a costumes dos povos dominados",
                ],
            ],
        },
        {
            type: "text",
            title: "Por que os fenícios viraram navegadores?",
            paragraphs: [
                "A Fenícia era uma faixa estreita de terra entre as montanhas e o mar, com pouco espaço para plantar. Por isso os fenícios se voltaram para o **mar**: construíam barcos com a madeira dos cedros e comerciavam tecidos tingidos de púrpura, vidro e metais por todo o Mediterrâneo.",
                "Para registrar o comércio, criaram um **alfabeto** simples, com sinais para sons. Os gregos o adaptaram, e dele vieram o alfabeto latino que usamos hoje.",
            ],
        },
        {
            type: "callout",
            tone: "tip",
            title: "Para lembrar",
            text: "**H**ebreus → um só Deus. **F**enícios → barcos e alfabeto. **P**ersas → império e estradas.",
        },
        {
            type: "example",
            title: "Exemplo · Qual povo?",
            statement: "Um povo vivia num litoral estreito, sem muitas terras férteis, e ficou conhecido por comerciar pelo mar e criar um alfabeto. Que povo era esse?",
            steps: ["Litoral estreito e comércio marítimo.", "Criação do alfabeto."],
            answer: "Os fenícios.",
        },
    ],
    questions: [
        q(
            "Os hebreus se diferenciavam de muitos povos antigos por serem:",
            ["Politeístas", "Monoteístas", "Navegadores", "Faraós"],
            "B",
            "Os hebreus acreditavam em um só Deus, enquanto a maioria dos povos da época era politeísta.",
        ),
        q("Qual religião tem origem nos antigos hebreus?", ["Hinduísmo", "Judaísmo", "Budismo", "Religião grega"], "B", "O judaísmo nasceu da crença monoteísta dos hebreus."),
        q(
            "Os fenícios ficaram famosos como:",
            ["Construtores de pirâmides", "Navegadores e comerciantes do Mediterrâneo", "Agricultores do Nilo", "Guerreiros espartanos"],
            "B",
            "Com pouca terra para plantar, os fenícios se dedicaram ao mar e ao comércio.",
        ),
        q(
            "Uma herança dos fenícios usada até hoje é:",
            ["A pirâmide", "O alfabeto, que influenciou o grego e o latino", "A democracia", "O Coliseu"],
            "B",
            "O alfabeto fenício foi adaptado pelos gregos e depois pelos romanos.",
        ),
        q(
            "Por que os fenícios se voltaram para o mar?",
            ["Porque não gostavam de terra", "Porque viviam numa faixa estreita de litoral com pouca terra fértil", "Porque eram gregos", "Porque moravam no deserto"],
            "B",
            "O território era estreito, entre montanhas e mar, então o comércio marítimo era a melhor saída.",
        ),
        q("O Império Persa ficava principalmente no atual:", ["Egito", "Irã", "Brasil", "Itália"], "B", "Os persas viviam no planalto do Irã."),
        q(
            "Os persas dividiam seu império em províncias chamadas:",
            ["Pólis", "Satrapias", "Feudos", "Capitanias"],
            "B",
            "Cada satrapia era governada por um sátrapa, que respondia ao rei.",
        ),
        q(
            "A Estrada Real dos persas servia para:",
            ["Corridas de cavalo", "Ligar regiões do império, facilitando comércio e comunicação", "Separar o império em dois", "Levar água para o Egito"],
            "B",
            "A estrada ligava cidades distantes e ajudava o rei a controlar o império.",
        ),
        q(
            "Os persas costumavam tratar os povos dominados:",
            ["Proibindo todas as suas religiões", "Respeitando, em geral, seus costumes e religiões, desde que pagassem impostos", "Escravizando todos", "Ignorando-os"],
            "B",
            "Essa tolerância ajudou a manter o enorme império unido.",
        ),
        q(
            "A história dos antigos hebreus é contada principalmente:",
            ["Na Ilíada", "Na Bíblia", "No Código de Hamurábi", "Nos hieróglifos"],
            "B",
            "Grande parte da história hebraica está registrada no Antigo Testamento da Bíblia.",
        ),
    ],
});

export const STUDY_MIDDLE_AGES = makeStudy(S, {
    id: "middle-ages",
    title: "Idade Média",
    intro: "A Idade Média vai da queda de Roma, em 476, até a tomada de Constantinopla, em 1453. Na Europa Ocidental, a vida girava em torno do feudo, do senhor feudal e da Igreja Católica.",
    blocks: [
        {
            type: "text",
            title: "O feudalismo",
            paragraphs: [
                "Com a queda de Roma e as invasões, as cidades e o comércio diminuíram. As pessoas foram para o campo em busca de proteção. Surgiu o **feudo**: uma grande propriedade de terra, com castelo, aldeia, plantações e moinho, pertencente a um **senhor feudal**.",
                "A economia era **rural** e quase tudo era produzido no próprio feudo.",
            ],
        },
        {
            type: "table",
            title: "A sociedade feudal",
            headers: ["Grupo", "Quem eram", "Função"],
            rows: [
                ["**Clero**", "Membros da Igreja (papa, bispos, padres, monges)", "Rezar; cuidavam da religião e da educação"],
                ["**Nobreza**", "Senhores feudais, cavaleiros, reis", "Lutar e proteger; donos das terras"],
                ["**Servos**", "Camponeses, a maioria da população", "Trabalhar a terra; pagavam tributos e não podiam deixar o feudo"],
            ],
        },
        {
            type: "callout",
            tone: "remember",
            text: "A sociedade feudal era **estamental**: quem nascia servo quase sempre morria servo. Quase não havia como mudar de grupo.",
        },
        {
            type: "text",
            title: "O poder da Igreja",
            paragraphs: [
                "A **Igreja Católica** era a instituição mais poderosa: tinha muitas terras, influenciava reis e organizava a vida das pessoas (batizados, casamentos, festas). Nos **mosteiros**, monges copiavam livros à mão e guardavam o conhecimento.",
            ],
        },
        {
            type: "example",
            title: "Exemplo · Qual grupo?",
            statement: "Um camponês trabalhava nas terras do senhor, entregava parte da colheita e não podia sair do feudo. A que grupo ele pertencia?",
            steps: ["Trabalhava a terra de outro.", "Pagava tributos e estava preso ao feudo."],
            answer: "Aos servos.",
        },
    ],
    questions: [
        q(
            "A Idade Média começa com:",
            ["A invenção da escrita", "A queda do Império Romano do Ocidente, em 476", "A chegada dos portugueses ao Brasil", "Os Jogos Olímpicos"],
            "B",
            "Por convenção, a Idade Média começa em 476, com a queda de Roma.",
        ),
        q(
            "O feudo era:",
            ["Uma cidade grega", "Uma grande propriedade de terra de um senhor feudal", "Um tipo de navio", "Um templo egípcio"],
            "B",
            "O feudo era a terra do senhor, com castelo, aldeia e plantações.",
        ),
        q(
            "Na sociedade feudal, a função do clero era:",
            ["Trabalhar a terra", "Rezar e cuidar da religião", "Lutar nas guerras", "Comerciar no mar"],
            "B",
            "O clero era formado pelos membros da Igreja, responsáveis pela vida religiosa.",
        ),
        q(
            "Os nobres, na sociedade feudal, eram:",
            ["Os que rezavam", "Os que lutavam e eram donos das terras", "Os que trabalhavam a terra", "Os escravizados romanos"],
            "B",
            "A nobreza (senhores e cavaleiros) tinha as terras e a função de proteger.",
        ),
        q(
            "Os servos:",
            ["Eram donos dos feudos", "Trabalhavam a terra do senhor e pagavam tributos", "Governavam a Igreja", "Viviam nas cidades como comerciantes"],
            "B",
            "Os servos eram camponeses presos à terra, que entregavam parte da produção ao senhor.",
        ),
        q(
            "A economia feudal era principalmente:",
            ["Industrial", "Rural, baseada na agricultura", "Baseada no comércio marítimo", "Digital"],
            "B",
            "Quase tudo vinha do trabalho no campo, dentro do feudo.",
        ),
        q(
            "A instituição mais poderosa da Europa medieval era:",
            ["A Igreja Católica", "O Senado romano", "A Assembleia de Atenas", "O faraó"],
            "A",
            "A Igreja tinha terras, riqueza e influência sobre reis e sobre a vida das pessoas.",
        ),
        q(
            "Nos mosteiros medievais, os monges:",
            ["Fabricavam armas", "Copiavam livros à mão e guardavam o conhecimento", "Organizavam corridas de carro", "Eram servos"],
            "B",
            "Os monges copistas preservaram muitos textos antigos.",
        ),
        q(
            "Por que a sociedade feudal é chamada de estamental?",
            ["Porque tinha estátuas", "Porque era quase impossível mudar de grupo social", "Porque todos eram iguais", "Porque o rei era eleito"],
            "B",
            "A posição era definida pelo nascimento e quase não mudava.",
        ),
        q(
            "Com a queda de Roma e as invasões, muitas pessoas:",
            ["Foram para as cidades", "Foram para o campo em busca de proteção", "Viajaram para a América", "Viraram navegadores"],
            "B",
            "A insegurança fez as pessoas buscarem proteção nas terras dos senhores, no campo.",
        ),
    ],
});
