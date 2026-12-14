import { TpSubject } from "@domain/enums";

import { makeStudy, q } from "../../../helpers";

const S = TpSubject.Portuguese;

export const STUDY_READING = makeStudy(S, {
    id: "reading-comprehension",
    title: "Interpretação de texto",
    intro: "Interpretar é entender o que o texto diz e também o que ele dá a entender. Quase todas as questões de Português começam com um texto, então esse tópico vale pontos em toda a prova.",
    blocks: [
        {
            type: "list",
            title: "Passo a passo para ler um texto na prova",
            ordered: true,
            items: [
                "Leia o **título** e veja de onde o texto foi tirado (jornal, livro, propaganda). Isso já diz muito sobre ele.",
                "Leia o texto inteiro uma vez, sem parar, para entender a ideia geral.",
                "Leia a **pergunta** com atenção: ela quer uma informação que está escrita ou uma conclusão?",
                "Volte ao texto e **procure o trecho** que responde. Não responda só de memória.",
                "Elimine as alternativas que dizem algo que **o texto não diz**, mesmo que pareçam verdade.",
            ],
        },
        {
            type: "table",
            title: "Tipos de pergunta",
            headers: ["Tipo", "O que pede", "Como achar"],
            rows: [
                ["Informação explícita", "Algo que está escrito no texto", "Localize o trecho; a resposta está lá com outras palavras"],
                ["Informação implícita", "Algo que o texto dá a entender", "Junte pistas do texto e conclua"],
                ["Ideia principal", "O assunto central", "Pergunte: “do que o texto inteiro fala?”"],
                ["Finalidade", "Para que o texto foi escrito", "Informar, convencer, ensinar, divertir, emocionar"],
                ["Sentido de palavra", "O significado no contexto", "Troque a palavra pelas opções e veja qual mantém o sentido"],
            ],
        },
        {
            type: "example",
            title: "Exemplo 1 · Implícito",
            statement: "Texto: “Bia chegou da rua, largou o guarda-chuva pingando na porta e tirou os sapatos encharcados.” O que podemos concluir?",
            steps: ["O texto não diz “estava chovendo”.", "Mas o guarda-chuva pingando e os sapatos encharcados são pistas."],
            answer: "Estava chovendo lá fora. É uma informação implícita.",
        },
        {
            type: "example",
            title: "Exemplo 2 · Sentido pelo contexto",
            statement: "“O menino ficou **radiante** com o presente.” O que significa radiante nessa frase?",
            steps: ["Ganhar um presente costuma deixar a pessoa feliz.", "Trocando por “muito feliz”, a frase continua com o mesmo sentido."],
            answer: "Muito feliz, contente.",
        },
        {
            type: "example",
            title: "Exemplo 3 · Finalidade",
            statement: "“Vacine seu cão contra a raiva! Campanha gratuita neste sábado, das 8h às 17h, no posto do bairro.” Qual é a finalidade do texto?",
            steps: ["Usa verbo no imperativo (“vacine”), que é um chamado.", "Dá data, horário e local."],
            answer: "Convidar e convencer as pessoas a vacinar seus cães, informando onde e quando.",
        },
        {
            type: "callout",
            tone: "warning",
            title: "Cuidado com a alternativa “verdadeira, mas fora do texto”",
            text: "Uma alternativa pode trazer algo que é verdade no mundo, mas que **o texto não fala**. Na interpretação, vale o que o texto diz.",
        },
        {
            type: "callout",
            tone: "tip",
            text: "Palavras como **sempre, nunca, todos, nenhum, apenas** costumam deixar uma alternativa exagerada e, por isso, errada.",
        },
    ],
    questions: [
        q(
            "Leia: “Carlos abriu a geladeira, olhou as prateleiras vazias e suspirou.” O que se pode concluir?",
            ["Carlos estava com frio", "A geladeira estava quebrada", "Não havia comida e Carlos ficou desanimado", "Carlos tinha acabado de fazer compras"],
            "C",
            "As prateleiras vazias e o suspiro são pistas de que não havia o que comer e ele ficou chateado. É uma conclusão implícita.",
        ),
        q(
            "Leia: “A tartaruga-de-couro pode pesar mais de 500 kg e mergulhar a mais de 1 000 metros de profundidade.” A finalidade desse texto é:",
            ["Convencer o leitor a comprar algo", "Informar sobre uma espécie animal", "Contar uma história inventada", "Ensinar uma receita"],
            "B",
            "O texto traz dados sobre um animal, sem história nem pedido. A finalidade é informar.",
        ),
        q(
            "Em “Depois da maratona, o atleta estava **exausto**”, a palavra destacada significa:",
            ["Muito cansado", "Muito alegre", "Com fome", "Atrasado"],
            "A",
            "Correr uma maratona cansa muito. Trocando “exausto” por “muito cansado”, o sentido se mantém.",
        ),
        q(
            "Leia: “Mariana estudou todos os dias da semana. Na sexta, saiu da sala sorrindo com a prova na mão.” Qual informação está implícita?",
            ["Mariana estudou todos os dias", "Mariana foi bem na prova", "A prova era na sexta", "Mariana tem uma mochila"],
            "B",
            "O texto não diz que ela foi bem, mas o estudo e o sorriso com a prova na mão dão a entender isso. “Estudou todos os dias” está escrito, então é explícito.",
        ),
        q(
            "Leia: “Feche a torneira enquanto escova os dentes. Cada minuto com a água aberta desperdiça cerca de 12 litros.” A ideia principal é:",
            ["Escovar os dentes três vezes ao dia", "Economizar água no dia a dia", "Comprar torneiras novas", "A água é uma substância líquida"],
            "B",
            "O texto inteiro gira em torno de não desperdiçar água. As outras opções não são o assunto do texto.",
        ),
        q(
            "Leia: “O cachorro latiu a noite toda. De manhã, os vizinhos bateram à porta com cara de poucos amigos.” Por que os vizinhos estavam com “cara de poucos amigos”?",
            ["Queriam adotar o cachorro", "Estavam irritados com o barulho", "Vieram fazer uma festa", "Tinham perdido a chave"],
            "B",
            "“Cara de poucos amigos” é uma expressão para cara de irritado. A pista é o cachorro ter latido a noite toda.",
        ),
        q(
            "Num anúncio está escrito: “Só hoje! Leve 3 e pague 2!”. Qual é o objetivo principal?",
            ["Informar a história da loja", "Convencer o leitor a comprar", "Ensinar a fazer contas", "Divertir o leitor com uma piada"],
            "B",
            "Anúncio com oferta e urgência (“só hoje”) quer convencer o leitor a comprar.",
        ),
        q(
            "Em “A notícia **se espalhou** rapidamente pela escola”, a expressão destacada quer dizer:",
            ["Foi apagada", "Ficou conhecida por muitas pessoas", "Caiu no chão", "Foi escrita no quadro"],
            "B",
            "No contexto, uma notícia que se espalha é uma notícia que muita gente passa a saber.",
        ),
        q(
            "Leia: “Joana pegou o casaco, as luvas e o gorro antes de sair.” O que é mais provável?",
            ["Fazia muito calor", "Fazia frio", "Joana ia à praia", "Joana ia dormir"],
            "B",
            "Casaco, luvas e gorro são roupas de frio. A conclusão vem das pistas do texto.",
        ),
        q(
            "Qual destas atitudes ajuda MAIS a acertar questões de interpretação?",
            [
                "Ler só as alternativas",
                "Responder pelo que você já sabia do assunto",
                "Voltar ao texto e achar o trecho que comprova a resposta",
                "Escolher a alternativa mais longa",
            ],
            "C",
            "Na interpretação, vale o que está no texto. Encontrar o trecho que comprova a resposta evita cair em alternativas que parecem certas, mas o texto não diz.",
        ),
    ],
});

export const STUDY_GENRES = makeStudy(S, {
    id: "text-genres",
    title: "Gêneros textuais",
    intro: "Gênero textual é o “tipo” de texto que usamos em cada situação: uma notícia, uma fábula, um bilhete. Cada gênero tem uma finalidade e um jeito de ser escrito, e a prova costuma pedir para reconhecê-lo.",
    blocks: [
        {
            type: "table",
            title: "Os gêneros que mais caem",
            headers: ["Gênero", "Para que serve", "Como reconhecer"],
            rows: [
                ["Conto", "Contar uma história curta", "Narrador, personagens, tempo, lugar, conflito e desfecho"],
                ["Fábula", "Contar uma história que ensina algo", "Animais que falam e agem como pessoas; **moral** no final"],
                ["Notícia", "Informar um fato real e recente", "Manchete, linguagem objetiva; responde o quê, quem, quando, onde, como e por quê"],
                ["Tirinha / HQ", "Contar algo, geralmente com humor", "Quadrinhos, balões de fala e pensamento, onomatopeias"],
                ["Poema", "Expressar sentimentos com ritmo", "**Versos** (linhas) e **estrofes** (grupos de versos), às vezes rimas"],
                ["Carta / e-mail", "Comunicar-se com alguém", "Local e data, saudação (“Querida…”), despedida e assinatura"],
                ["Anúncio", "Convencer a comprar ou fazer algo", "Frases curtas, imagens, verbos no imperativo (“compre”, “venha”)"],
                ["Receita", "Ensinar a fazer algo", "Lista de ingredientes e modo de preparo com verbos de comando"],
            ],
        },
        {
            type: "text",
            title: "Os elementos da narrativa",
            paragraphs: [
                "Contos e fábulas são **narrativas**. Elas têm **narrador** (quem conta), **personagens**, **tempo**, **espaço** (lugar) e um **enredo**: situação inicial → conflito (o problema) → clímax (o momento de maior tensão) → desfecho (como termina).",
                "O narrador pode ser **personagem** (conta em 1ª pessoa: “eu fui…”) ou **observador** (conta em 3ª pessoa: “ele foi…”).",
            ],
        },
        {
            type: "example",
            title: "Exemplo 1 · Qual é o gênero?",
            statement: "“A raposa, sem conseguir alcançar as uvas, disse: — Estão verdes mesmo! Moral: é fácil desprezar o que não se pode ter.”",
            steps: ["Um animal fala como gente.", "Há uma moral no final."],
            answer: "Fábula.",
        },
        {
            type: "example",
            title: "Exemplo 2 · Qual é o gênero?",
            statement: "“Chuva forte alaga ruas do centro nesta segunda. Segundo a Defesa Civil, choveu em 2 horas o esperado para o mês.”",
            steps: ["Fato real e recente, com quando (nesta segunda) e onde (centro).", "Linguagem objetiva e uma fonte (Defesa Civil)."],
            answer: "Notícia.",
        },
        {
            type: "example",
            title: "Exemplo 3 · Narrador",
            statement: "“Eu nunca tinha visto o mar. Quando cheguei à praia, fiquei parado olhando.” Que tipo de narrador é esse?",
            steps: ["Os verbos estão na 1ª pessoa: “eu… cheguei… fiquei”.", "Quem conta participa da história."],
            answer: "Narrador-personagem (1ª pessoa).",
        },
        {
            type: "callout",
            tone: "remember",
            text: "Em poema, cada linha é um **verso** e cada grupo de versos é uma **estrofe**. Não se fala em parágrafos.",
        },
    ],
    questions: [
        q(
            "Qual gênero costuma ter animais que falam e uma moral no final?",
            ["Notícia", "Fábula", "Receita", "Carta"],
            "B",
            "Fábula é a narrativa curta, geralmente com animais, que termina com um ensinamento (moral).",
        ),
        q(
            "Um texto com manchete, que conta um fato real e recente de forma objetiva, é uma:",
            ["Fábula", "Notícia", "Poesia", "Tirinha"],
            "B",
            "A notícia informa fatos reais e recentes, com linguagem objetiva e manchete.",
        ),
        q(
            "Balões de fala, quadrinhos e onomatopeias (como “POW!”) são marcas de:",
            ["Tirinha / HQ", "Receita", "Carta", "Anúncio"],
            "A",
            "Esses recursos visuais são típicos das histórias em quadrinhos e tirinhas.",
        ),
        q("Num poema, cada linha recebe o nome de:", ["Parágrafo", "Estrofe", "Verso", "Rima"], "C", "Cada linha é um verso; um grupo de versos forma uma estrofe."),
        q(
            "“Compre já! Últimas unidades!” Esse trecho é típico de qual gênero?",
            ["Anúncio", "Conto", "Notícia", "Poema"],
            "A",
            "Verbos no imperativo e urgência para convencer o leitor a comprar são marcas do anúncio.",
        ),
        q(
            "Qual é a finalidade principal de uma receita?",
            ["Emocionar", "Ensinar a fazer algo", "Informar um fato do dia", "Contar uma aventura"],
            "B",
            "A receita é um texto instrucional: ensina, passo a passo, como preparar algo.",
        ),
        q(
            "“Querida vovó, estou com saudades. Aqui na escola tudo vai bem. Beijos, Lia.” Esse texto é um(a):",
            ["Notícia", "Fábula", "Carta / bilhete", "Anúncio"],
            "C",
            "Tem saudação para alguém (“Querida vovó”), mensagem pessoal e despedida com assinatura: é uma carta ou bilhete.",
        ),
        q(
            "“Ele correu até o portão, mas já era tarde.” O narrador desse trecho é:",
            ["Personagem, em 1ª pessoa", "Observador, em 3ª pessoa", "O leitor", "Não há narrador"],
            "B",
            "O verbo está na 3ª pessoa (“ele correu”): quem conta observa a história de fora.",
        ),
        q(
            "Em uma narrativa, o momento de maior tensão, logo antes do desfecho, é o:",
            ["Situação inicial", "Clímax", "Título", "Moral"],
            "B",
            "O clímax é o ponto alto do conflito; depois dele vem o desfecho.",
        ),
        q(
            "A pergunta “o quê, quem, quando, onde, como e por quê” ajuda a escrever qual gênero?",
            ["Poema", "Notícia", "Fábula", "Tirinha"],
            "B",
            "O primeiro parágrafo de uma notícia (o lide) costuma responder essas perguntas sobre o fato.",
        ),
    ],
});

export const STUDY_NOUNS = makeStudy(S, {
    id: "nouns-and-adjectives",
    title: "Substantivo e adjetivo",
    intro: "Substantivo é a palavra que dá nome aos seres, coisas, lugares e sentimentos. Adjetivo é a palavra que dá uma característica ao substantivo. Juntos, eles formam boa parte de qualquer frase.",
    blocks: [
        {
            type: "text",
            title: "Substantivo",
            paragraphs: ["Substantivo **nomeia**: pessoas (menino), animais (gato), objetos (mesa), lugares (Brasil), sentimentos (alegria) e ações vistas como coisas (corrida)."],
        },
        {
            type: "table",
            title: "Classificação do substantivo",
            headers: ["Tipo", "O que é", "Exemplos"],
            rows: [
                ["Comum", "Nome geral de qualquer ser da espécie", "cidade, cachorro, rio"],
                ["Próprio", "Nome específico; começa com **letra maiúscula**", "Recife, Totó, Amazonas"],
                ["Coletivo", "Nome de um conjunto de seres da mesma espécie, no singular", "cardume, enxame, rebanho"],
                ["Concreto", "Ser que existe por si (real ou imaginário)", "casa, fada, vento"],
                ["Abstrato", "Sentimento, qualidade, estado ou ação", "amor, coragem, saudade"],
            ],
        },
        {
            type: "table",
            title: "Coletivos que mais caem",
            headers: ["Coletivo", "De quê"],
            rows: [
                ["Alcateia", "lobos"],
                ["Cardume", "peixes"],
                ["Enxame", "abelhas"],
                ["Manada", "elefantes, búfalos"],
                ["Rebanho", "ovelhas, gado"],
                ["Matilha", "cães"],
                ["Constelação", "estrelas"],
                ["Arquipélago", "ilhas"],
                ["Biblioteca", "livros"],
                ["Fauna / flora", "animais / plantas de uma região"],
            ],
        },
        {
            type: "text",
            title: "Adjetivo",
            paragraphs: [
                "O adjetivo **caracteriza** o substantivo e concorda com ele: menino **alto**, meninas **altas**.",
                "**Locução adjetiva** é uma expressão (geralmente preposição + substantivo) com valor de adjetivo: amor **de mãe** = amor **materno**; luz **do sol** = luz **solar**.",
            ],
        },
        {
            type: "table",
            title: "Locuções e adjetivos equivalentes",
            headers: ["Locução", "Adjetivo"],
            rows: [
                ["de criança", "infantil"],
                ["da escola", "escolar"],
                ["de pai", "paterno"],
                ["da chuva", "pluvial"],
                ["da cidade", "urbano"],
                ["do campo", "rural"],
            ],
        },
        {
            type: "example",
            title: "Exemplo · Classificar na frase",
            statement: "“O **cardume** colorido nadou perto de **Fernando** com **alegria**.”",
            steps: [
                "cardume: substantivo comum e coletivo (de peixes).",
                "colorido: adjetivo (característica do cardume).",
                "Fernando: substantivo próprio.",
                "alegria: substantivo abstrato.",
            ],
            answer: "Cardume (coletivo), colorido (adjetivo), Fernando (próprio), alegria (abstrato).",
        },
        {
            type: "callout",
            tone: "tip",
            title: "Truque para achar o adjetivo",
            text: "Pergunte “como é?” para o substantivo. “Casa **velha**” → como é a casa? Velha. Então “velha” é adjetivo.",
        },
    ],
    questions: [
        q(
            "Qual palavra é um substantivo próprio?",
            ["cidade", "rio", "Amazonas", "menino"],
            "C",
            "Substantivo próprio nomeia um ser específico e começa com letra maiúscula: Amazonas.",
        ),
        q(
            "O coletivo de abelhas é:",
            ["Cardume", "Enxame", "Alcateia", "Manada"],
            "B",
            "Enxame é o conjunto de abelhas. Cardume é de peixes, alcateia de lobos, manada de elefantes ou búfalos.",
        ),
        q("Qual é o coletivo de lobos?", ["Matilha", "Alcateia", "Rebanho", "Bando"], "B", "Alcateia é o coletivo de lobos. Matilha é de cães."),
        q("Qual destas palavras é um substantivo abstrato?", ["Pedra", "Saudade", "Cadeira", "Gato"], "B", "Saudade é um sentimento, e sentimentos são substantivos abstratos."),
        q(
            "Na frase “O céu azul estava lindo”, os adjetivos são:",
            ["céu e azul", "azul e lindo", "céu e lindo", "estava e lindo"],
            "B",
            "Azul e lindo dão características ao céu. “Céu” é substantivo e “estava” é verbo.",
        ),
        q(
            "A locução “de criança”, em “brincadeira de criança”, equivale ao adjetivo:",
            ["infantil", "juvenil", "paterno", "escolar"],
            "A",
            "Brincadeira de criança = brincadeira infantil.",
        ),
        q("“Água da chuva” pode ser trocada por:", ["água urbana", "água pluvial", "água rural", "água solar"], "B", "O adjetivo correspondente a “da chuva” é pluvial."),
        q(
            "Em “As flores amarelas murcharam”, qual palavra é substantivo?",
            ["As", "flores", "amarelas", "murcharam"],
            "B",
            "Flores nomeia os seres; “amarelas” é adjetivo e “murcharam” é verbo.",
        ),
        q(
            "Qual alternativa tem SÓ substantivos coletivos?",
            ["Cardume, rebanho, arquipélago", "Peixe, ovelha, ilha", "Bonito, alto, feliz", "Correr, pular, nadar"],
            "A",
            "Cardume (peixes), rebanho (ovelhas ou gado) e arquipélago (ilhas) são coletivos. As outras opções trazem substantivos simples, adjetivos e verbos.",
        ),
        q(
            "Complete com o adjetivo no plural correto: “As meninas estavam muito ___.”",
            ["cansado", "cansada", "cansadas", "cansados"],
            "C",
            "O adjetivo concorda com o substantivo: meninas é feminino e plural, então “cansadas”.",
        ),
    ],
});

export const STUDY_VERBS = makeStudy(S, {
    id: "verbs",
    title: "Verbo",
    intro: "Verbo é a palavra que indica ação, estado ou fenômeno da natureza, e ele muda conforme o tempo (presente, passado, futuro) e a pessoa (eu, você, nós…). Sem verbo, quase não existe frase.",
    blocks: [
        {
            type: "table",
            title: "O que o verbo indica",
            headers: ["Indica", "Exemplos"],
            rows: [
                ["Ação", "correr, escrever, comer, estudar"],
                ["Estado", "ser, estar, ficar, parecer, permanecer"],
                ["Fenômeno da natureza", "chover, ventar, nevar, trovejar, amanhecer"],
            ],
        },
        {
            type: "text",
            title: "Como reconhecer um verbo",
            paragraphs: [
                "Tente colocar a palavra em tempos diferentes: “hoje eu ___, ontem eu ___, amanhã eu ___”. Se ela muda, é verbo. Exemplo: canto, cantei, cantarei.",
                "No **infinitivo** (a forma do dicionário), o verbo termina em **-ar** (1ª conjugação: falar), **-er** (2ª: vender) ou **-ir** (3ª: partir). O verbo **pôr** e seus derivados ficam na 2ª conjugação.",
            ],
        },
        {
            type: "table",
            title: "Os três tempos com o verbo ESTUDAR",
            headers: ["Pessoa", "Presente", "Passado (pretérito perfeito)", "Futuro"],
            rows: [
                ["eu", "estudo", "estudei", "estudarei"],
                ["tu", "estudas", "estudaste", "estudarás"],
                ["ele / ela / você", "estuda", "estudou", "estudará"],
                ["nós", "estudamos", "estudamos", "estudaremos"],
                ["vós", "estudais", "estudastes", "estudareis"],
                ["eles / elas / vocês", "estudam", "estudaram", "estudarão"],
            ],
        },
        {
            type: "callout",
            tone: "tip",
            title: "Atenção a “estudaram” e “estudarão”",
            text: "Terminado em **-aram** é passado (ontem eles estudaram). Terminado em **-arão** é futuro (amanhã eles estudarão).",
        },
        {
            type: "example",
            title: "Exemplo 1 · Achar os verbos",
            statement: "“Ontem choveu muito, mas hoje o dia está lindo e as crianças brincam no parque.”",
            steps: ["choveu: fenômeno da natureza, passado.", "está: estado, presente.", "brincam: ação, presente."],
            answer: "Os verbos são choveu, está e brincam.",
        },
        {
            type: "example",
            title: "Exemplo 2 · Mudar o tempo",
            statement: "Passe para o futuro: “Nós viajamos para a praia.”",
            steps: ["Infinitivo: viajar.", "Futuro com “nós”: viajaremos."],
            answer: "Nós viajaremos para a praia.",
        },
        {
            type: "example",
            title: "Exemplo 3 · Conjugação",
            statement: "A que conjugação pertencem os verbos partir, beber e cantar?",
            steps: ["partir termina em -ir: 3ª.", "beber termina em -er: 2ª.", "cantar termina em -ar: 1ª."],
            answer: "Partir: 3ª; beber: 2ª; cantar: 1ª.",
        },
        {
            type: "callout",
            tone: "remember",
            text: "Palavras indicadoras de tempo ajudam: **hoje, agora** (presente); **ontem, no ano passado** (passado); **amanhã, no futuro** (futuro).",
        },
    ],
    questions: [
        q(
            "Qual palavra é um verbo?",
            ["alegria", "rápido", "pular", "mesa"],
            "C",
            "Pular indica ação e muda com o tempo (pulo, pulei, pularei). As outras são substantivos ou adjetivo.",
        ),
        q("Na frase “Ontem ventou muito”, o verbo indica:", ["Ação de uma pessoa", "Estado", "Fenômeno da natureza", "Qualidade"], "C", "Ventar é um fenômeno da natureza."),
        q(
            "Em “A menina está feliz”, o verbo “está” indica:",
            ["Ação", "Estado", "Fenômeno da natureza", "Lugar"],
            "B",
            "Estar é verbo de estado: mostra como a menina se encontra, não uma ação.",
        ),
        q("Qual frase está no tempo futuro?", ["Eu comi bolo", "Eu como bolo", "Eu comerei bolo", "Eu comia bolo"], "C", "Comerei indica algo que ainda vai acontecer."),
        q("“Eles jogaram bola.” O verbo está no:", ["Presente", "Passado", "Futuro", "Infinitivo"], "B", "Jogaram (terminação -aram) indica passado. No futuro seria “jogarão”."),
        q("O verbo “vender” pertence a qual conjugação?", ["1ª (-ar)", "2ª (-er)", "3ª (-ir)", "Nenhuma"], "B", "Verbos terminados em -er no infinitivo são da 2ª conjugação."),
        q(
            "Passe para o passado: “Nós corremos no parque amanhã.” A forma correta é:",
            ["Nós corremos no parque ontem", "Nós correremos no parque ontem", "Nós correm no parque ontem", "Nós corria no parque ontem"],
            "A",
            "No passado, com “nós”, fica “corremos” (igual ao presente) e trocamos “amanhã” por “ontem”.",
        ),
        q("Quantos verbos há em “Cheguei, tomei banho e dormi”?", ["1", "2", "3", "4"], "C", "Os verbos são cheguei, tomei e dormi. “Banho” é substantivo."),
        q("Qual alternativa completa corretamente: “Amanhã, vocês ___ a prova.”", ["fizeram", "fazem", "farão", "fez"], "C", "“Amanhã” pede futuro: vocês farão."),
        q(
            "Qual destas palavras NÃO é verbo?",
            ["chover", "sorrir", "felicidade", "parecer"],
            "C",
            "Felicidade é substantivo abstrato. Chover, sorrir e parecer terminam em -er/-ir e podem ser conjugados.",
        ),
    ],
});
