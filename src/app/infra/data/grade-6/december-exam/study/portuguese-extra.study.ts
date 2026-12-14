import { TpSubject } from "@domain/enums";

import { makeStudy, q } from "../../../helpers";

const S = TpSubject.Portuguese;

export const STUDY_ARTICLE_PRONOUN = makeStudy(S, {
    id: "article-numeral-pronoun",
    title: "Artigo, numeral e pronome",
    intro: "Artigos acompanham o substantivo, numerais indicam quantidade ou ordem e pronomes substituem ou acompanham nomes. Os pronomes são muito cobrados porque ajudam a entender a quem o texto se refere.",
    blocks: [
        {
            type: "table",
            title: "Artigos",
            headers: ["Tipo", "Palavras", "Uso", "Exemplo"],
            rows: [
                ["Definido", "o, a, os, as", "Ser já conhecido, específico", "**O** menino que mora aqui chegou."],
                ["Indefinido", "um, uma, uns, umas", "Ser qualquer, não específico", "**Um** menino bateu na porta."],
            ],
        },
        {
            type: "table",
            title: "Numerais",
            headers: ["Tipo", "Indica", "Exemplos"],
            rows: [
                ["Cardinal", "Quantidade", "um, dois, dez, cem"],
                ["Ordinal", "Ordem, posição", "primeiro, segundo, décimo"],
                ["Multiplicativo", "Multiplicação", "dobro, triplo"],
                ["Fracionário", "Divisão", "metade, um terço"],
            ],
        },
        {
            type: "table",
            title: "Pronomes pessoais do caso reto",
            headers: ["Pessoa", "Singular", "Plural"],
            rows: [
                ["1ª (quem fala)", "eu", "nós"],
                ["2ª (com quem se fala)", "tu", "vós"],
                ["3ª (de quem se fala)", "ele, ela", "eles, elas"],
            ],
        },
        {
            type: "text",
            title: "O pronome retoma palavras do texto",
            paragraphs: [
                "Em “A professora chegou. **Ela** trouxe as provas”, o pronome **ela** retoma “a professora”. Isso evita repetir palavras.",
                "Na prova, é comum perguntarem: “a palavra destacada se refere a quê?”. Volte ao trecho anterior e procure o nome que faz sentido no lugar do pronome.",
            ],
        },
        {
            type: "example",
            title: "Exemplo · A quem o pronome se refere?",
            statement: "“Os meninos encontraram um cachorro na rua e **o** levaram para casa.” A quem se refere o “o”?",
            steps: ["Troque o pronome pelas opções: “levaram os meninos para casa”? Não faz sentido.", "“Levaram o cachorro para casa”? Faz sentido."],
            answer: "Ao cachorro.",
        },
        {
            type: "callout",
            tone: "warning",
            text: "Em “**um** livro e **dois** cadernos”, “um” pode ser artigo indefinido. Já em “comprei **um**, não dois”, ele indica quantidade e é numeral. Veja o sentido na frase.",
        },
    ],
    questions: [
        q(
            "Em “A menina comprou um caderno”, os artigos são:",
            ["menina e caderno", "A e um", "comprou e um", "A e menina"],
            "B",
            "“A” é artigo definido e “um” é artigo indefinido.",
        ),
        q("Qual é um artigo indefinido?", ["o", "as", "uma", "os"], "C", "Um, uma, uns, umas são indefinidos; o, a, os, as são definidos."),
        q(
            "Em “Ele chegou em primeiro lugar”, “primeiro” é um numeral:",
            ["Cardinal", "Ordinal", "Multiplicativo", "Fracionário"],
            "B",
            "Primeiro indica posição, ordem: numeral ordinal.",
        ),
        q(
            "“O dobro de 5 é 10.” A palavra “dobro” é um numeral:",
            ["Ordinal", "Cardinal", "Multiplicativo", "Fracionário"],
            "C",
            "Dobro indica multiplicação por 2: numeral multiplicativo.",
        ),
        q("Qual pronome é da 1ª pessoa do plural?", ["eu", "nós", "eles", "vós"], "B", "Nós é a 1ª pessoa do plural (quem fala, junto com outros)."),
        q(
            "“Lucas e Ana foram ao parque. Eles se divertiram muito.” O pronome “Eles” retoma:",
            ["O parque", "Lucas e Ana", "Somente Ana", "Somente Lucas"],
            "B",
            "“Eles” está no plural e se refere às duas pessoas citadas antes.",
        ),
        q(
            "“A árvore caiu porque ela estava doente.” “Ela” se refere a:",
            ["A árvore", "A pessoa que conta", "A chuva", "Ninguém"],
            "A",
            "O pronome retoma o substantivo dito antes: a árvore.",
        ),
        q(
            "Em “Comi metade da pizza”, “metade” é um numeral:",
            ["Cardinal", "Fracionário", "Ordinal", "Multiplicativo"],
            "B",
            "Metade indica divisão em duas partes: numeral fracionário.",
        ),
        q(
            "Para que servem os pronomes num texto?",
            ["Para enfeitar as frases", "Para evitar repetir nomes, substituindo-os", "Para indicar quantidade", "Para terminar frases"],
            "B",
            "Os pronomes substituem ou acompanham nomes e evitam repetições.",
        ),
        q(
            "Em “Vi uma estrela cadente”, o artigo “uma” indica que a estrela:",
            ["É conhecida e específica", "É qualquer uma, não específica", "É a primeira estrela", "São duas estrelas"],
            "B",
            "O artigo indefinido apresenta um ser não específico.",
        ),
    ],
});

export const STUDY_PUNCTUATION = makeStudy(S, {
    id: "punctuation",
    title: "Pontuação",
    intro: "Os sinais de pontuação mostram pausas, perguntas, emoções e quem está falando. Uma vírgula no lugar errado pode até mudar o sentido de uma frase.",
    blocks: [
        {
            type: "table",
            title: "Os sinais mais usados",
            headers: ["Sinal", "Para que serve", "Exemplo"],
            rows: [
                ["Ponto final ( . )", "Termina uma frase declarativa", "Hoje é segunda-feira."],
                ["Interrogação ( ? )", "Pergunta direta", "Você fez a lição?"],
                ["Exclamação ( ! )", "Emoção: surpresa, alegria, medo, ordem", "Que susto!"],
                ["Vírgula ( , )", "Separa itens de uma lista, chamamentos e explicações", "Comprei arroz, feijão e ovos."],
                ["Dois-pontos ( : )", "Anuncia uma fala, uma lista ou uma explicação", "Mamãe disse:"],
                ["Travessão ( — )", "Indica a fala de um personagem no diálogo", "— Vamos brincar?"],
                ["Reticências ( … )", "Pensamento interrompido, dúvida ou suspense", "Eu acho que…"],
            ],
        },
        {
            type: "example",
            title: "Exemplo 1 · Diálogo",
            statement: "Pontue: Pedro perguntou Você vem comigo",
            steps: ["Antes da fala, dois-pontos.", "A fala começa com travessão em nova linha.", "É uma pergunta: termina com interrogação."],
            answer: "Pedro perguntou: — Você vem comigo?",
        },
        {
            type: "example",
            title: "Exemplo 2 · A vírgula muda o sentido",
            statement: "Compare: “Vamos comer, crianças!” e “Vamos comer crianças!”",
            steps: ["Com vírgula, “crianças” é um chamamento: alguém chama as crianças para comer.", "Sem vírgula, parece que as crianças vão ser comidas."],
            answer: "A vírgula separa o chamamento (vocativo) e evita o mal-entendido.",
        },
        {
            type: "callout",
            tone: "tip",
            text: "Na lista, a vírgula separa os itens, mas antes do **e** final normalmente não se usa vírgula: “lápis, borracha **e** régua”.",
        },
    ],
    questions: [
        q(
            "Qual sinal deve terminar a frase “Que dia maravilhoso”?",
            ["Ponto final", "Interrogação", "Exclamação", "Vírgula"],
            "C",
            "A frase expressa emoção (admiração), então pede exclamação.",
        ),
        q("Qual sinal deve terminar “Onde você mora”?", ["Ponto final", "Interrogação", "Exclamação", "Reticências"], "B", "É uma pergunta direta: ponto de interrogação."),
        q("No diálogo, o travessão indica:", ["O fim do texto", "A fala de um personagem", "Uma lista", "Um número"], "B", "O travessão introduz a fala direta dos personagens."),
        q(
            "Os dois-pontos em “A professora avisou: amanhã tem prova” servem para:",
            ["Fazer uma pergunta", "Anunciar o que foi dito", "Mostrar surpresa", "Terminar a frase"],
            "B",
            "Os dois-pontos anunciam a fala ou a explicação que vem a seguir.",
        ),
        q(
            "Qual frase usa a vírgula corretamente numa lista?",
            ["Comprei, maçã banana e uva.", "Comprei maçã, banana e uva.", "Comprei maçã banana, e, uva.", "Comprei maçã banana e uva,"],
            "B",
            "A vírgula separa os itens da lista, e antes do “e” final não se usa vírgula.",
        ),
        q(
            "Em “Eu queria te contar uma coisa…”, as reticências indicam:",
            ["Uma pergunta", "Uma pausa ou suspense, a ideia ficou no ar", "Uma ordem", "Uma lista"],
            "B",
            "As reticências mostram que o pensamento foi interrompido ou criam suspense.",
        ),
        q(
            "Em “Ana, venha jantar!”, a vírgula separa:",
            ["Dois verbos", "O chamamento (Ana)", "Uma lista", "Uma pergunta"],
            "B",
            "A vírgula separa o vocativo, o nome de quem é chamado.",
        ),
        q(
            "Qual é a pontuação correta?",
            ["— Que susto? gritou Lia.", "— Que susto! — gritou Lia.", "Que susto, gritou Lia?", "— Que susto. gritou Lia!"],
            "B",
            "A fala com emoção leva exclamação, e o travessão separa a fala da indicação de quem falou.",
        ),
        q(
            "Uma frase declarativa, que só informa algo, termina com:",
            ["Ponto final", "Interrogação", "Exclamação", "Dois-pontos"],
            "A",
            "Frases que apenas afirmam ou negam algo terminam com ponto final.",
        ),
        q(
            "Por que “Não, espere!” e “Não espere!” têm sentidos diferentes?",
            [
                "Não têm, são iguais",
                "A vírgula muda o sentido: na primeira, a pessoa pede para esperar; na segunda, para não esperar",
                "Por causa da exclamação",
                "Por causa da letra maiúscula",
            ],
            "B",
            "Com vírgula, “não” responde algo e “espere” é um pedido para esperar. Sem vírgula, a ordem é não esperar.",
        ),
    ],
});

export const STUDY_FIGURATIVE = makeStudy(S, {
    id: "synonyms-antonyms-figurative",
    title: "Sinônimos, antônimos e linguagem figurada",
    intro: "Sinônimos têm sentidos parecidos, antônimos têm sentidos opostos. A linguagem figurada usa as palavras fora do sentido comum para criar imagens, como em “ela é uma flor”.",
    blocks: [
        {
            type: "table",
            title: "Sinônimos e antônimos",
            headers: ["Palavra", "Sinônimo", "Antônimo"],
            rows: [
                ["alegre", "contente, feliz", "triste"],
                ["rápido", "veloz, ligeiro", "lento, devagar"],
                ["começo", "início", "fim, final"],
                ["corajoso", "valente", "medroso, covarde"],
                ["bonito", "belo, lindo", "feio"],
            ],
        },
        {
            type: "text",
            title: "Sentido literal × figurado",
            paragraphs: [
                "**Literal** é o sentido comum, de dicionário: “o gelo é frio”.",
                "**Figurado** é um sentido diferente, criado pelo contexto: “ele tem um coração de gelo” quer dizer que a pessoa é insensível.",
            ],
        },
        {
            type: "table",
            title: "Comparação e metáfora",
            headers: ["Figura", "Como é", "Exemplo"],
            rows: [
                ["Comparação", "Aproxima duas coisas usando **como, feito, igual a, parece**", "Seus olhos brilham **como** estrelas."],
                ["Metáfora", "Diz que uma coisa **é** a outra, sem a palavra de comparação", "Seus olhos **são** estrelas."],
            ],
        },
        {
            type: "callout",
            tone: "tip",
            title: "Achou “como”? Provavelmente é comparação.",
            text: "Na metáfora a palavra “como” some: em vez de “ele é forte **como** um touro”, fica “ele é um touro”.",
        },
        {
            type: "example",
            title: "Exemplo · Qual figura?",
            statement: "“A sala de aula virou um zoológico.”",
            steps: ["Não há “como”, “feito” ou “parece”.", "A sala não virou zoológico de verdade: quer dizer que estava muito bagunçada."],
            answer: "Metáfora (sentido figurado).",
        },
    ],
    questions: [
        q("Qual é o sinônimo de “veloz”?", ["Lento", "Rápido", "Pesado", "Calmo"], "B", "Veloz e rápido têm sentidos parecidos."),
        q("Qual é o antônimo de “corajoso”?", ["Valente", "Forte", "Medroso", "Ousado"], "C", "Medroso é o oposto de corajoso. Valente é sinônimo."),
        q(
            "Qual par é de antônimos?",
            ["Início e começo", "Alegre e contente", "Cheio e vazio", "Belo e bonito"],
            "C",
            "Cheio e vazio têm sentidos opostos. Os outros pares são sinônimos.",
        ),
        q(
            "Em “Ela tem um coração de ouro”, a expressão significa que ela:",
            ["Tem um coração de metal", "É muito bondosa", "É rica", "Está doente"],
            "B",
            "É sentido figurado: coração de ouro quer dizer bondade.",
        ),
        q(
            "“O menino é esperto como uma raposa.” Essa frase tem uma:",
            ["Metáfora", "Comparação", "Rima", "Pergunta"],
            "B",
            "A palavra “como” aproxima o menino e a raposa: é uma comparação.",
        ),
        q(
            "“O menino é uma raposa.” Essa frase tem uma:",
            ["Comparação", "Metáfora", "Frase literal", "Onomatopeia"],
            "B",
            "Diz que o menino é uma raposa, sem “como”: é uma metáfora.",
        ),
        q(
            "Qual frase está no sentido literal?",
            ["Ele é uma fera no futebol", "O gato dormiu no sofá", "Choveu canivetes", "Meu irmão é um anjo"],
            "B",
            "“O gato dormiu no sofá” significa exatamente o que diz. As outras usam sentido figurado.",
        ),
        q(
            "Em “Estou morrendo de fome”, há:",
            ["Sentido literal", "Exagero, sentido figurado", "Uma pergunta", "Um antônimo"],
            "B",
            "A pessoa não está morrendo de verdade; é um exagero para dizer que está com muita fome.",
        ),
        q("Qual palavra pode substituir “iniciar” sem mudar o sentido?", ["Terminar", "Começar", "Parar", "Esquecer"], "B", "Iniciar e começar são sinônimos."),
        q(
            "“Os olhos dela pareciam duas jabuticabas.” É exemplo de:",
            ["Metáfora", "Comparação", "Antônimo", "Sentido literal"],
            "B",
            "A palavra “pareciam” aproxima os olhos das jabuticabas: é uma comparação.",
        ),
    ],
});

export const STUDY_LANGUAGE_VARIATION = makeStudy(S, {
    id: "language-variation",
    title: "Variação linguística",
    intro: "Ninguém fala exatamente igual. A língua muda conforme a região, a idade, o grupo e a situação. Saber escolher entre a linguagem formal e a informal é adequar a fala ao momento.",
    blocks: [
        {
            type: "text",
            title: "A língua varia",
            paragraphs: [
                "Um gaúcho diz “bergamota”, um paulista diz “mexerica” e um carioca diz “tangerina”: é a mesma fruta. Isso é **variação linguística**.",
                "Não existe jeito “errado” de falar a própria língua. Existe jeito **adequado** ou **inadequado** para cada situação.",
            ],
        },
        {
            type: "table",
            title: "Tipos de variação",
            headers: ["Tipo", "Muda conforme", "Exemplo"],
            rows: [
                ["Regional", "O lugar", "“Oxente!” (Nordeste), “Bah!” (Sul), “Uai!” (Minas)"],
                ["Social / de grupo", "O grupo, a idade, a profissão", "Gírias de jovens: “top”, “mó legal”"],
                ["Histórica", "A época", "“Vossa mercê” virou “você”"],
                ["Situacional", "A situação: formal ou informal", "“Prezado diretor” × “E aí, mano?”"],
            ],
        },
        {
            type: "table",
            title: "Formal × informal",
            headers: ["Formal", "Informal"],
            rows: [
                ["Situações sérias: entrevista de emprego, discurso, carta oficial, prova", "Situações do dia a dia: conversa com amigos e família, mensagem no celular"],
                ["Segue a norma-padrão, vocabulário cuidadoso", "Mais solto, com gírias e abreviações"],
                ["“Bom dia. Gostaria de solicitar uma informação.”", "“Oi, tudo bem? Me fala uma coisa…”"],
            ],
        },
        {
            type: "callout",
            tone: "remember",
            text: "Na prova, a resposta certa costuma ser a que **respeita** as variações e fala em **adequação** à situação, não em “certo e errado”.",
        },
    ],
    questions: [
        q(
            "“Mandioca”, “aipim” e “macaxeira” são nomes do mesmo alimento em regiões diferentes. Isso é variação:",
            ["Histórica", "Regional", "Formal", "Errada"],
            "B",
            "A palavra muda conforme a região do país: variação regional.",
        ),
        q(
            "Qual situação pede linguagem formal?",
            ["Conversa com um amigo no recreio", "Mensagem para o irmão", "Discurso na formatura da escola", "Bate-papo em casa"],
            "C",
            "Situações oficiais e públicas, como um discurso, pedem linguagem formal.",
        ),
        q(
            "Qual frase está na linguagem informal?",
            ["Prezado senhor, solicito sua presença.", "E aí, beleza? Bora jogar?", "Bom dia, gostaria de uma informação.", "Atenciosamente, a direção."],
            "B",
            "Gírias como “beleza” e “bora” são marcas da linguagem informal.",
        ),
        q(
            "Sobre a variação linguística, é correto dizer que:",
            [
                "Só existe um jeito certo de falar",
                "As pessoas falam de jeitos diferentes, e cada forma é adequada ou não a uma situação",
                "Gíria é sempre errada",
                "Quem fala diferente não sabe português",
            ],
            "B",
            "Todas as variedades são legítimas; o importante é a adequação à situação.",
        ),
        q(
            "“Vossa mercê” se transformou em “você” ao longo do tempo. Isso é variação:",
            ["Regional", "Histórica", "Situacional", "Social"],
            "B",
            "A mudança aconteceu com o passar do tempo: variação histórica.",
        ),
        q(
            "Ao escrever um e-mail para pedir um estágio, o mais adequado é usar:",
            ["Gírias", "Linguagem formal", "Abreviações como “vc” e “tb”", "Só emojis"],
            "B",
            "Um pedido profissional é uma situação formal.",
        ),
        q("“Bah, tchê!” é uma expressão típica de qual região?", ["Nordeste", "Sul", "Norte", "Centro-Oeste"], "B", "“Bah” e “tchê” são marcas do falar gaúcho, no Sul."),
        q(
            "Gírias como “top” e “mó legal” são mais usadas por:",
            ["Documentos oficiais", "Grupos de jovens, em conversas informais", "Juízes em sentenças", "Livros de leis"],
            "B",
            "Gírias são variações de grupo, comuns entre jovens em conversas informais.",
        ),
        q(
            "Usar linguagem informal numa conversa com amigos é:",
            ["Errado sempre", "Adequado à situação", "Proibido", "Formal"],
            "B",
            "Entre amigos, a linguagem informal é a mais adequada.",
        ),
        q(
            "Qual é o objetivo de estudar variação linguística?",
            ["Rir do jeito dos outros falarem", "Respeitar as diferenças e escolher a linguagem adequada a cada situação", "Falar só com gírias", "Decorar palavras difíceis"],
            "B",
            "Entender a variação combate o preconceito linguístico e ajuda a adequar a fala.",
        ),
    ],
});

export const STUDY_STRESS = makeStudy(S, {
    id: "stress-and-accents",
    title: "Acentuação e sílaba tônica",
    intro: "Toda palavra com mais de uma sílaba tem uma sílaba falada mais forte: a sílaba tônica. Pela posição dela, as palavras recebem nomes, e isso ajuda a saber quando usar acento.",
    blocks: [
        {
            type: "table",
            title: "Classificação pela sílaba tônica",
            headers: ["Nome", "Sílaba tônica", "Exemplos"],
            rows: [
                ["Oxítona", "Última", "ca-**FÉ**, a-ni-**MAL**, ja-ca-**RÉ**"],
                ["Paroxítona", "Penúltima", "**ME**-sa, ca-**DER**-no, **LÁ**-pis"],
                ["Proparoxítona", "Antepenúltima", "**LÂM**-pa-da, **MÚ**-si-ca, **PÁS**-sa-ro"],
            ],
        },
        {
            type: "callout",
            tone: "tip",
            title: "Como achar a sílaba tônica",
            text: "Fale a palavra como se estivesse chamando alguém de longe: a sílaba que você “estica” é a tônica. Ca-**DEEER**-no.",
        },
        {
            type: "list",
            title: "Regras principais de acentuação",
            items: [
                "**Toda proparoxítona é acentuada**: árvore, matemática, pássaro.",
                "Oxítonas terminadas em **a, e, o** (seguidas ou não de **s**) e em **em, ens** são acentuadas: sofá, café, avô, também, parabéns.",
                "Paroxítonas terminadas em **l, r, x, ps, ã, ão, i, us** e em ditongo são acentuadas: fácil, açúcar, tórax, órfã, lápis, vírus, história.",
            ],
        },
        {
            type: "example",
            title: "Exemplo · Classificar",
            statement: "Classifique: relógio, jacaré e médico.",
            steps: ["re-**LÓ**-gio: tônica na penúltima, paroxítona.", "ja-ca-**RÉ**: tônica na última, oxítona.", "**MÉ**-di-co: tônica na antepenúltima, proparoxítona."],
            answer: "Relógio: paroxítona; jacaré: oxítona; médico: proparoxítona.",
        },
    ],
    questions: [
        q("Qual é a sílaba tônica de “caderno”?", ["ca", "der", "no", "Não tem"], "B", "Ca-DER-no: a sílaba mais forte é “der”."),
        q("A palavra “sofá” é:", ["Oxítona", "Paroxítona", "Proparoxítona", "Monossílaba"], "A", "So-FÁ: a tônica é a última sílaba."),
        q("Qual palavra é proparoxítona?", ["Janela", "Música", "Papel", "Jacaré"], "B", "MÚ-si-ca: a tônica é a antepenúltima sílaba."),
        q(
            "Por que “lâmpada” tem acento?",
            ["Porque é oxítona terminada em a", "Porque toda proparoxítona é acentuada", "Porque tem a letra m", "Não deveria ter acento"],
            "B",
            "Lâm-pa-da é proparoxítona, e todas as proparoxítonas levam acento.",
        ),
        q("Qual palavra é paroxítona?", ["Café", "Mesa", "Árvore", "Animal"], "B", "ME-sa: tônica na penúltima sílaba."),
        q(
            "Qual palavra está acentuada corretamente?",
            ["Cafe", "Sofa", "Você", "Jacare"],
            "C",
            "“Você” é oxítona terminada em e, por isso leva acento. As outras deveriam ter acento: café, sofá, jacaré.",
        ),
        q("Em “pássaro”, a sílaba tônica é:", ["pás", "sa", "ro", "Nenhuma"], "A", "PÁS-sa-ro: a primeira sílaba, que é a antepenúltima, é a tônica."),
        q("“Animal” é uma palavra:", ["Oxítona", "Paroxítona", "Proparoxítona", "Sem sílaba tônica"], "A", "A-ni-MAL: a tônica é a última sílaba."),
        q(
            "Qual grupo tem SÓ oxítonas?",
            ["Café, jacaré, avô", "Mesa, livro, casa", "Lâmpada, música, médico", "Lápis, fácil, açúcar"],
            "A",
            "Ca-FÉ, ja-ca-RÉ, a-VÔ: todas têm a tônica na última sílaba.",
        ),
        q(
            "“Fácil” leva acento porque é:",
            ["Oxítona terminada em l", "Paroxítona terminada em l", "Proparoxítona", "Monossílaba"],
            "B",
            "FÁ-cil é paroxítona e termina em l, um dos finais que pedem acento nas paroxítonas.",
        ),
    ],
});
