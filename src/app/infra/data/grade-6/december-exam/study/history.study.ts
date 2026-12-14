import { TpSubject } from "@domain/enums";

import { makeStudy, q } from "../../../helpers";

const S = TpSubject.History;

export const STUDY_HISTORICAL_TIME = makeStudy(S, {
    id: "historical-time-and-sources",
    title: "Tempo histórico e fontes",
    intro: "Para estudar História, precisamos medir o tempo (décadas, séculos, antes e depois de Cristo) e saber de onde vêm as informações sobre o passado: as fontes históricas. A aula de datas antes de Cristo tem uma calculadora para praticar.",
    blocks: [
        {
            type: "table",
            title: "Medidas de tempo",
            headers: ["Medida", "Quantos anos"],
            rows: [
                ["Década", "10 anos"],
                ["Século", "100 anos"],
                ["Milênio", "1 000 anos"],
            ],
        },
        {
            type: "text",
            title: "Descobrir o século de um ano",
            paragraphs: [
                "Os séculos são escritos em **números romanos**. O século I vai do ano 1 ao 100; o século II, do 101 ao 200; o século XXI, de 2001 a 2100.",
                "**Regra rápida:** se o ano termina em **00**, o século é o número sem os dois zeros (1900 → século **XIX**). Se não termina em 00, tire os dois últimos algarismos e **some 1** (1822 → 18 + 1 = século **XIX**).",
            ],
        },
        {
            type: "example",
            title: "Exemplo 1 · Século",
            statement: "Em que século foi a chegada dos portugueses ao Brasil, em 1500? E a Independência, em 1822?",
            steps: ["1500 termina em 00: século XV.", "1822 não termina em 00: 18 + 1 = 19, século XIX."],
            answer: "1500 → século XV; 1822 → século XIX.",
        },
        {
            type: "text",
            title: "Antes e depois de Cristo",
            paragraphs: [
                "No nosso calendário, a contagem parte do ano do nascimento de Jesus Cristo. O que veio antes é **a.C.** (antes de Cristo) e conta **para trás**: 500 a.C. é mais antigo que 100 a.C.",
                "O que veio depois é **d.C.** (depois de Cristo) e normalmente nem escrevemos a sigla. **Não existe ano zero**: do ano 1 a.C. passa-se direto ao ano 1 d.C.",
            ],
        },
        {
            type: "example",
            title: "Exemplo 2 · Quantos anos se passaram?",
            statement: "Quantos anos se passaram entre 300 a.C. e o ano 200 d.C.?",
            steps: ["As datas estão em lados diferentes do nascimento de Cristo.", "Então somamos: 300 + 200 = 500."],
            answer: "500 anos. (Se as duas datas fossem a.C., subtrairíamos.)",
        },
        {
            type: "table",
            title: "Fontes históricas",
            headers: ["Tipo", "Exemplos"],
            rows: [
                ["Escritas", "cartas, jornais, diários, leis, livros, certidões"],
                ["Materiais (objetos)", "ferramentas, roupas, moedas, construções, ossos"],
                ["Visuais / iconográficas", "pinturas, fotografias, mapas, pinturas rupestres"],
                ["Orais", "relatos e entrevistas, histórias contadas pelos mais velhos"],
            ],
        },
        {
            type: "callout",
            tone: "remember",
            text: "Fonte histórica é **qualquer vestígio** deixado pelos seres humanos que ajuda a entender o passado. O historiador analisa as fontes, compara e interpreta.",
        },
    ],
    questions: [
        q("Um século corresponde a:", ["10 anos", "100 anos", "1 000 anos", "50 anos"], "B", "Século = 100 anos. Década = 10 e milênio = 1 000."),
        q("O ano de 1500 pertence a qual século?", ["XIV", "XV", "XVI", "V"], "B", "1500 termina em 00: o século é o número sem os zeros, 15 = XV."),
        q("O ano de 1822 pertence a qual século?", ["XVIII", "XIX", "XX", "XVII"], "B", "Não termina em 00: 18 + 1 = 19, século XIX."),
        q("Em que século estamos (ano de 2026)?", ["XX", "XXI", "XXII", "XIX"], "B", "20 + 1 = 21, século XXI, que vai de 2001 a 2100."),
        q(
            "Qual data é a mais antiga?",
            ["200 a.C.", "800 a.C.", "100 d.C.", "500 d.C."],
            "B",
            "Antes de Cristo se conta para trás: quanto maior o número a.C., mais antigo. 800 a.C. é a mais antiga.",
        ),
        q("Quantos anos se passaram de 500 a.C. até 100 a.C.?", ["600", "400", "500", "100"], "B", "As duas datas são a.C., então subtraímos: 500 − 100 = 400 anos."),
        q("Quantos anos se passaram de 100 a.C. até o ano 300 d.C.?", ["200", "300", "400", "100"], "C", "Lados diferentes do nascimento de Cristo: somamos 100 + 300 = 400 anos."),
        q(
            "Uma carta antiga escrita por um viajante é uma fonte:",
            ["Material", "Escrita", "Oral", "Visual"],
            "B",
            "Documentos com texto, como cartas e diários, são fontes escritas.",
        ),
        q(
            "As pinturas rupestres feitas nas paredes de cavernas são fontes:",
            ["Orais", "Escritas", "Visuais (iconográficas)", "Digitais"],
            "C",
            "São imagens feitas pelos seres humanos pré-históricos, então são fontes visuais.",
        ),
        q(
            "Uma entrevista com a avó sobre como era a cidade antigamente é uma fonte:",
            ["Oral", "Escrita", "Material", "Visual"],
            "A",
            "Relatos contados por pessoas são fontes orais.",
        ),
    ],
});

export const STUDY_PREHISTORY = makeStudy(S, {
    id: "prehistory",
    title: "Origem do ser humano e Pré-História",
    intro: "A Pré-História é o período antes da invenção da escrita. É uma época enorme, em que os seres humanos aprenderam a fazer ferramentas, dominar o fogo, plantar e criar animais.",
    blocks: [
        {
            type: "text",
            title: "De onde viemos",
            paragraphs: [
                "Segundo a ciência, os primeiros ancestrais humanos surgiram na **África**. Nossa espécie, o **Homo sapiens**, também surgiu lá e depois se espalhou pelos outros continentes.",
                "A Pré-História termina com a **invenção da escrita**, por volta de **4000 a.C.**, na Mesopotâmia.",
            ],
        },
        {
            type: "table",
            title: "Os três períodos",
            headers: ["Período", "Como viviam", "Marcas importantes"],
            rows: [
                [
                    "Paleolítico (Idade da Pedra Lascada)",
                    "**Nômades**: mudavam de lugar atrás de comida; viviam da **caça, pesca e coleta**",
                    "Ferramentas de pedra lascada, domínio do **fogo**, pinturas rupestres",
                ],
                [
                    "Neolítico (Idade da Pedra Polida)",
                    "**Sedentários**: fixavam-se num lugar perto de rios",
                    "**Agricultura**, criação de animais, primeiras aldeias, cerâmica, pedra polida",
                ],
                ["Idade dos Metais", "Aldeias crescem e viram cidades", "Uso do **cobre**, do **bronze** e do **ferro**; comércio e divisão do trabalho"],
            ],
        },
        {
            type: "text",
            title: "A Revolução Neolítica",
            paragraphs: [
                "A grande mudança do Neolítico foi a **agricultura**. Com ela, as pessoas não precisavam mais andar atrás de comida: podiam **ficar num lugar só** (sedentarização), guardar alimentos e formar aldeias. Por isso essa mudança é chamada de **Revolução Neolítica** ou Agrícola.",
            ],
        },
        {
            type: "callout",
            tone: "tip",
            title: "Para não confundir",
            text: "**Paleo** = antigo (pedra **lascada**, nômade, caça e coleta). **Neo** = novo (pedra **polida**, sedentário, agricultura).",
        },
        {
            type: "text",
            title: "Pinturas rupestres",
            paragraphs: [
                "São desenhos feitos nas paredes de cavernas e rochas, mostrando animais, pessoas e caçadas. São fontes importantes para entender como viviam esses grupos. No Brasil, a **Serra da Capivara**, no Piauí, tem milhares delas.",
            ],
        },
        {
            type: "example",
            title: "Exemplo · Qual período?",
            statement: "Um grupo vive numa aldeia perto de um rio, planta trigo e cria cabras. Usa machados de pedra polida. Em que período ele vive?",
            steps: ["Vive num lugar fixo (sedentário).", "Pratica agricultura e criação de animais.", "Usa pedra polida."],
            answer: "Neolítico.",
        },
    ],
    questions: [
        q(
            "O que marca o fim da Pré-História?",
            ["A descoberta do fogo", "A invenção da escrita", "A agricultura", "O uso do ferro"],
            "B",
            "A Pré-História é o período antes da escrita; ela termina com a invenção da escrita, por volta de 4000 a.C.",
        ),
        q(
            "Segundo a ciência, em que continente surgiram os primeiros seres humanos?",
            ["Europa", "América", "África", "Ásia"],
            "C",
            "Os fósseis mais antigos de ancestrais humanos e do Homo sapiens foram encontrados na África.",
        ),
        q(
            "No Paleolítico, os seres humanos eram:",
            ["Sedentários e agricultores", "Nômades, vivendo de caça, pesca e coleta", "Moradores de grandes cidades", "Usuários de ferro"],
            "B",
            "No Paleolítico, os grupos se mudavam em busca de alimento: eram nômades caçadores e coletores.",
        ),
        q(
            "Qual destas conquistas aconteceu no Paleolítico?",
            ["Domínio do fogo", "Uso do bronze", "Invenção da escrita", "Construção de pirâmides"],
            "A",
            "O domínio do fogo é uma das grandes conquistas do Paleolítico: aquecia, protegia e permitia cozinhar.",
        ),
        q(
            "A principal mudança do Neolítico foi:",
            ["O surgimento da escrita", "O início da agricultura e da criação de animais", "A invenção da roda de bicicleta", "O uso do ferro"],
            "B",
            "A agricultura e a criação de animais permitiram que as pessoas se fixassem num lugar: a Revolução Neolítica.",
        ),
        q(
            "Ser sedentário significa:",
            ["Mudar sempre de lugar", "Viver fixo em um lugar", "Caçar animais grandes", "Morar em cavernas"],
            "B",
            "Sedentário é quem se fixa num local, o que se tornou possível com a agricultura.",
        ),
        q(
            "Ferramentas de pedra polida são características do:",
            ["Paleolítico", "Neolítico", "Idade dos Metais", "Idade Média"],
            "B",
            "O Neolítico também é chamado de Idade da Pedra Polida.",
        ),
        q(
            "Na Idade dos Metais, os seres humanos passaram a usar:",
            ["Plástico e vidro", "Cobre, bronze e ferro", "Apenas pedra lascada", "Papel e tinta"],
            "B",
            "Esse período recebe o nome pelo uso dos metais: primeiro cobre, depois bronze e ferro.",
        ),
        q(
            "As pinturas rupestres são:",
            ["Livros antigos", "Desenhos em paredes de cavernas e rochas", "Esculturas de bronze", "Mapas da Grécia"],
            "B",
            "São pinturas feitas em rochas e cavernas por grupos pré-históricos.",
        ),
        q(
            "No Brasil, um lugar famoso pelas pinturas rupestres é:",
            ["Serra da Capivara (PI)", "Pão de Açúcar (RJ)", "Avenida Paulista (SP)", "Pelourinho (BA)"],
            "A",
            "O Parque Nacional da Serra da Capivara, no Piauí, tem milhares de pinturas rupestres.",
        ),
    ],
});

export const STUDY_MESOPOTAMIA_EGYPT = makeStudy(S, {
    id: "mesopotamia-and-egypt",
    title: "Mesopotâmia e Egito",
    intro: "Mesopotâmia e Egito foram duas das primeiras grandes civilizações. As duas nasceram perto de rios, que davam água e terra fértil para a agricultura, e as duas criaram sistemas de escrita.",
    blocks: [
        {
            type: "text",
            title: "Por que perto dos rios?",
            paragraphs: [
                "Os rios ofereciam água para beber e irrigar, peixes e terra fértil. As cheias deixavam nas margens uma lama rica (o **húmus** ou limo) que adubava a terra. Por isso essas civilizações são chamadas de **civilizações hidráulicas** ou **dos rios**.",
            ],
        },
        {
            type: "table",
            title: "Comparando as duas civilizações",
            headers: ["", "Mesopotâmia", "Egito"],
            rows: [
                ["Onde", "Entre os rios **Tigre** e **Eufrates** (atual Iraque)", "Às margens do rio **Nilo**, no norte da África"],
                ["Nome", "“Terra entre rios”, em grego", "“O Egito é uma dádiva do Nilo” (Heródoto)"],
                ["Escrita", "**Cuneiforme**: sinais em forma de cunha marcados em placas de argila", "**Hieróglifos**: desenhos e símbolos, escritos em papiro e paredes"],
                ["Governo", "Cidades-Estado com reis; depois impérios (Babilônia)", "Um rei com poder de deus: o **faraó**"],
                ["Destaques", "Código de **Hamurábi** (leis escritas), zigurates, roda", "**Pirâmides** (túmulos dos faraós), múmias, calendário"],
            ],
        },
        {
            type: "text",
            title: "Mesopotâmia",
            paragraphs: [
                "Foi lá que surgiu a **escrita**, por volta de 4000 a.C. Povos como **sumérios**, **babilônios** e **assírios** viveram na região.",
                "O rei babilônio **Hamurábi** criou um dos primeiros conjuntos de leis escritas, conhecido pela ideia “**olho por olho, dente por dente**”.",
            ],
        },
        {
            type: "text",
            title: "Egito",
            paragraphs: [
                "O **faraó** era considerado um deus vivo e tinha poder total. Os egípcios acreditavam na **vida após a morte**, por isso **mumificavam** os corpos e construíam túmulos como as **pirâmides de Gizé**.",
                "A sociedade era dividida: faraó no topo; depois sacerdotes, nobres e escribas; abaixo, camponeses, artesãos e, por último, escravizados.",
            ],
        },
        {
            type: "callout",
            tone: "tip",
            title: "Não troque os rios",
            text: "**T**igre e **E**ufrates → Mesopotâmia (são dois rios: “entre rios”). **N**ilo → Egito (um rio só).",
        },
        {
            type: "example",
            title: "Exemplo · Associar",
            statement: "Uma placa de argila com marcas em forma de cunha foi achada perto do rio Eufrates. A que civilização e escrita ela pertence?",
            steps: ["O rio Eufrates fica na Mesopotâmia.", "Marcas em forma de cunha na argila são escrita cuneiforme."],
            answer: "Mesopotâmia, escrita cuneiforme.",
        },
    ],
    questions: [
        q(
            "A Mesopotâmia ficava entre quais rios?",
            ["Nilo e Amazonas", "Tigre e Eufrates", "Nilo e Tigre", "Ganges e Indo"],
            "B",
            "Mesopotâmia quer dizer “terra entre rios”: os rios Tigre e Eufrates.",
        ),
        q("A civilização egípcia se desenvolveu às margens do rio:", ["Tigre", "Eufrates", "Nilo", "Tibre"], "C", "O Egito Antigo dependia do rio Nilo, no norte da África."),
        q(
            "A escrita feita com sinais em forma de cunha, em placas de argila, era a:",
            ["Hieroglífica", "Cuneiforme", "Alfabética grega", "Romana"],
            "B",
            "A escrita cuneiforme foi criada na Mesopotâmia e era marcada na argila com uma cunha.",
        ),
        q(
            "Os hieróglifos eram a escrita de qual povo?",
            ["Mesopotâmicos", "Gregos", "Egípcios", "Romanos"],
            "C",
            "Os egípcios usavam hieróglifos, símbolos e desenhos escritos em papiro e paredes.",
        ),
        q(
            "No Egito Antigo, o faraó era considerado:",
            ["Um comerciante rico", "Um deus vivo, com poder total", "Um escravizado", "Um sacerdote comum"],
            "B",
            "O faraó concentrava todo o poder e era visto como um deus na Terra.",
        ),
        q(
            "As pirâmides do Egito serviam principalmente como:",
            ["Mercados", "Túmulos dos faraós", "Escolas", "Fortalezas de guerra"],
            "B",
            "As pirâmides eram túmulos construídos para os faraós, ligados à crença na vida após a morte.",
        ),
        q(
            "Por que os egípcios mumificavam os mortos?",
            ["Para vender os corpos", "Porque acreditavam na vida após a morte", "Para estudar medicina", "Por causa do frio"],
            "B",
            "Acreditavam que o corpo precisava ser preservado para a vida após a morte.",
        ),
        q(
            "O Código de Hamurábi, conhecido pela ideia “olho por olho, dente por dente”, era:",
            ["Um conjunto de leis escritas da Mesopotâmia", "Um calendário egípcio", "Um poema grego", "Uma pirâmide"],
            "A",
            "Foi criado pelo rei babilônio Hamurábi e é um dos primeiros conjuntos de leis escritas.",
        ),
        q(
            "Por que as primeiras civilizações surgiram perto de rios?",
            ["Por causa das montanhas", "Porque os rios davam água e terra fértil para a agricultura", "Porque não havia rios em outros lugares", "Para fugir da agricultura"],
            "B",
            "A água e a terra fértil das margens permitiam plantar e alimentar muita gente.",
        ),
        q(
            "Em qual região surgiu a escrita, por volta de 4000 a.C.?",
            ["Grécia", "Mesopotâmia", "Roma", "Brasil"],
            "B",
            "A escrita cuneiforme, criada pelos sumérios na Mesopotâmia, é considerada a mais antiga.",
        ),
    ],
});

export const STUDY_GREECE = makeStudy(S, {
    id: "ancient-greece",
    title: "Grécia Antiga",
    intro: "A Grécia Antiga deixou muita coisa que usamos até hoje: a democracia, os Jogos Olímpicos, palavras, a filosofia e o teatro. Ela não era um país único, mas um conjunto de cidades-Estado independentes.",
    blocks: [
        {
            type: "text",
            title: "As cidades-Estado (pólis)",
            paragraphs: [
                "Cada **pólis** era uma cidade com governo, leis e exército próprios. Elas falavam a mesma língua e tinham os mesmos deuses, mas eram independentes e às vezes guerreavam entre si. As duas mais famosas são **Atenas** e **Esparta**.",
            ],
        },
        {
            type: "table",
            title: "Atenas × Esparta",
            headers: ["", "Atenas", "Esparta"],
            rows: [
                ["Governo", "**Democracia** (governo do povo)", "**Oligarquia** (governo de poucos), com dois reis"],
                ["Foco", "Comércio, artes, filosofia, política", "**Militar**: guerra e disciplina"],
                ["Educação", "Escola, leitura, música, esporte", "Meninos iam para o treinamento militar aos 7 anos"],
                ["Mulheres", "Pouca liberdade, cuidavam da casa", "Mais liberdade; faziam exercícios físicos"],
            ],
        },
        {
            type: "text",
            title: "A democracia ateniense",
            paragraphs: [
                "Em Atenas, os **cidadãos** votavam diretamente as leis na assembleia. Mas atenção: só eram cidadãos os **homens adultos, livres e filhos de atenienses**. Mulheres, estrangeiros (metecos) e escravizados **não votavam**.",
            ],
        },
        {
            type: "callout",
            tone: "warning",
            text: "A democracia de Atenas era **para poucos**. Essa pegadinha cai muito: mulheres, estrangeiros e escravizados ficavam de fora.",
        },
        {
            type: "text",
            title: "Mitologia e Jogos Olímpicos",
            paragraphs: [
                "Os gregos eram **politeístas** (acreditavam em vários deuses). Os deuses moravam no **Monte Olimpo** e tinham sentimentos humanos: **Zeus** (rei dos deuses), **Atena** (sabedoria), **Poseidon** (mares), **Hades** (mundo dos mortos), **Afrodite** (amor).",
                "Os **Jogos Olímpicos** começaram em **Olímpia**, por volta de **776 a.C.**, em homenagem a Zeus. Durante os jogos, as guerras entre as cidades eram suspensas.",
            ],
        },
        {
            type: "example",
            title: "Exemplo · Qual cidade?",
            statement: "Em uma cidade grega, os meninos saíam de casa aos 7 anos para treinar para a guerra. Que cidade era essa?",
            steps: ["Educação voltada para a guerra é a marca de Esparta."],
            answer: "Esparta.",
        },
    ],
    questions: [
        q(
            "As cidades gregas independentes, com governo próprio, eram chamadas de:",
            ["Feudos", "Pólis (cidades-Estado)", "Províncias", "Capitanias"],
            "B",
            "Cada pólis tinha governo, leis e exército próprios.",
        ),
        q("Qual cidade grega ficou famosa pela democracia?", ["Esparta", "Atenas", "Roma", "Babilônia"], "B", "Atenas criou a democracia, em que os cidadãos votavam as leis."),
        q(
            "Esparta era conhecida principalmente por:",
            ["Sua filosofia", "Sua educação militar", "Seus mercados", "Suas pirâmides"],
            "B",
            "Esparta era uma sociedade militar: os meninos treinavam para a guerra desde os 7 anos.",
        ),
        q(
            "Na democracia ateniense, quem podia votar?",
            ["Todos os moradores", "Homens adultos, livres e filhos de atenienses", "Mulheres e escravizados", "Apenas estrangeiros"],
            "B",
            "Só os cidadãos votavam; mulheres, estrangeiros e escravizados ficavam de fora.",
        ),
        q(
            "A palavra democracia significa:",
            ["Governo de um só", "Governo do povo", "Governo dos militares", "Governo dos deuses"],
            "B",
            "Do grego: demos (povo) + kratos (poder).",
        ),
        q("Os gregos acreditavam em vários deuses. Por isso eram:", ["Monoteístas", "Politeístas", "Ateus", "Cristãos"], "B", "Politeísmo é a crença em vários deuses."),
        q(
            "Zeus era, na mitologia grega:",
            ["O deus dos mares", "O rei dos deuses", "A deusa da sabedoria", "O deus do mundo dos mortos"],
            "B",
            "Zeus era o rei dos deuses e morava no Monte Olimpo. Poseidon era o dos mares e Hades, o dos mortos.",
        ),
        q(
            "Os Jogos Olímpicos da Antiguidade começaram em:",
            ["Atenas, em homenagem a Atena", "Olímpia, em homenagem a Zeus", "Roma, em homenagem a Júpiter", "Esparta, em homenagem a Ares"],
            "B",
            "Começaram em Olímpia, por volta de 776 a.C., para homenagear Zeus.",
        ),
        q(
            "Durante os Jogos Olímpicos antigos:",
            ["As guerras entre as cidades eram suspensas", "Só mulheres competiam", "Atenas e Esparta não participavam", "Havia jogos de futebol"],
            "A",
            "Havia uma trégua: os conflitos paravam para que atletas e público pudessem viajar.",
        ),
        q(
            "Esparta era governada por:",
            ["Uma democracia direta", "Uma oligarquia, com dois reis", "Um faraó", "Um imperador romano"],
            "B",
            "Em Esparta, poucos governavam (oligarquia), com dois reis e um conselho.",
        ),
    ],
});

export const STUDY_ROME = makeStudy(S, {
    id: "ancient-rome",
    title: "Roma Antiga",
    intro: "Roma começou como uma pequena cidade na península Itálica e virou um enorme império ao redor do mar Mediterrâneo. Sua história se divide em três fases: Monarquia, República e Império.",
    blocks: [
        {
            type: "text",
            title: "A lenda da fundação",
            paragraphs: [
                "Segundo a lenda, Roma foi fundada em **753 a.C.** pelos gêmeos **Rômulo e Remo**, que teriam sido amamentados por uma loba. Rômulo teria sido o primeiro rei.",
            ],
        },
        {
            type: "table",
            title: "As três fases de Roma",
            headers: ["Fase", "Período", "Quem governava"],
            rows: [
                ["**Monarquia**", "753 a.C. a 509 a.C.", "Um **rei**, aconselhado pelo **Senado**"],
                ["**República**", "509 a.C. a 27 a.C.", "Dois **cônsules** eleitos e o **Senado**, dominado pelos patrícios"],
                ["**Império**", "27 a.C. a 476 d.C. (no Ocidente)", "Um **imperador** com muito poder; o primeiro foi **Otávio Augusto**"],
            ],
        },
        {
            type: "table",
            title: "A sociedade romana",
            headers: ["Grupo", "Quem eram"],
            rows: [
                ["Patrícios", "A elite: grandes proprietários de terras, com direitos políticos"],
                ["Plebeus", "A maioria: comerciantes, artesãos, camponeses; no começo, sem direitos políticos"],
                ["Clientes", "Pessoas que dependiam de um patrício e o apoiavam em troca de proteção"],
                ["Escravizados", "Em geral prisioneiros de guerra; sem direitos"],
            ],
        },
        {
            type: "text",
            title: "As lutas dos plebeus",
            paragraphs: [
                "Na República, os plebeus lutaram por direitos e conseguiram, por exemplo, os **tribunos da plebe** (representantes que podiam vetar leis) e a **Lei das Doze Tábuas**, as primeiras leis escritas de Roma, válidas para todos.",
            ],
        },
        {
            type: "text",
            title: "O Império e seu fim",
            paragraphs: [
                "No Império, Roma dominou todo o Mediterrâneo, que chamava de “nosso mar”. Construiu estradas, aquedutos e o Coliseu, e espalhou o **latim**, de onde vem o português.",
                "Em **476 d.C.**, o Império Romano do Ocidente caiu, invadido por povos que os romanos chamavam de bárbaros. Essa data marca o **início da Idade Média**.",
            ],
        },
        {
            type: "callout",
            tone: "tip",
            title: "Ordem das fases",
            text: "**M-R-I**: **M**onarquia (rei) → **R**epública (cônsules e Senado) → **I**mpério (imperador).",
        },
        {
            type: "example",
            title: "Exemplo · Qual fase?",
            statement: "Roma era governada por dois cônsules eleitos e pelo Senado. Em que fase ela estava?",
            steps: ["Cônsules e Senado no comando, sem rei nem imperador."],
            answer: "República.",
        },
    ],
    questions: [
        q(
            "Segundo a lenda, Roma foi fundada por:",
            ["Zeus e Hera", "Rômulo e Remo", "Júlio César", "Alexandre, o Grande"],
            "B",
            "A lenda conta que os gêmeos Rômulo e Remo fundaram Roma em 753 a.C.",
        ),
        q(
            "Qual é a ordem correta das fases da história de Roma?",
            ["Império, República, Monarquia", "Monarquia, República, Império", "República, Monarquia, Império", "Monarquia, Império, República"],
            "B",
            "Primeiro reis (Monarquia), depois cônsules e Senado (República) e por fim imperadores (Império).",
        ),
        q(
            "Na República romana, o governo era exercido principalmente por:",
            ["Um faraó", "Dois cônsules e o Senado", "Um imperador", "Os plebeus sozinhos"],
            "B",
            "Na República, dois cônsules eleitos governavam junto com o Senado.",
        ),
        q(
            "Os patrícios eram:",
            ["Escravizados", "A elite proprietária de terras, com direitos políticos", "Estrangeiros", "Soldados gregos"],
            "B",
            "Os patrícios formavam a aristocracia romana e controlavam o Senado.",
        ),
        q(
            "Os plebeus eram:",
            ["Os imperadores", "A maioria da população, como comerciantes, artesãos e camponeses", "Os sacerdotes egípcios", "Os senadores"],
            "B",
            "A plebe era a maior parte do povo e no começo não tinha direitos políticos.",
        ),
        q(
            "A Lei das Doze Tábuas foi importante porque:",
            ["Criou os Jogos Olímpicos", "Foram as primeiras leis escritas de Roma, válidas para todos", "Acabou com o Império", "Criou a democracia em Atenas"],
            "B",
            "Com leis escritas, os patrícios não podiam mais interpretá-las só a seu favor.",
        ),
        q(
            "Quem foi o primeiro imperador de Roma?",
            ["Rômulo", "Otávio Augusto", "Hamurábi", "Péricles"],
            "B",
            "Otávio recebeu o título de Augusto em 27 a.C., iniciando o Império.",
        ),
        q(
            "Os tribunos da plebe eram:",
            ["Representantes dos plebeus que podiam vetar leis", "Gladiadores", "Reis etruscos", "Sacerdotes de Júpiter"],
            "A",
            "Foram uma conquista dos plebeus para defender seus interesses.",
        ),
        q(
            "A língua dos romanos, que deu origem ao português, era o:",
            ["Grego", "Latim", "Árabe", "Hebraico"],
            "B",
            "O português, o espanhol, o italiano e o francês vêm do latim.",
        ),
        q(
            "A queda do Império Romano do Ocidente, em 476 d.C., marca o início da:",
            ["Pré-História", "Idade Média", "Idade Moderna", "República romana"],
            "B",
            "Por convenção, a Idade Média começa com a queda de Roma, em 476.",
        ),
    ],
});
