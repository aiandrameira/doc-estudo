import { TpSubject } from "@domain/enums";
import type { PracticeRoundDto } from "@domain/schemas";

export const PRACTICE_ROUND_3: PracticeRoundDto = {
    id: "round-3",
    title: "Rodada 3",
    isNew: false,
    sets: [
        {
            id: "round-3-science",
            title: "Ciências",
            subject: TpSubject.Science,
            isReinforcement: true,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Qual parte da célula é um material gelatinoso onde ficam as estruturas internas?",
                    options: ["núcleo", "citoplasma", "membrana plasmática", "parede celular"],
                    answer: "B",
                    explanation:
                        "O citoplasma preenche a célula entre a membrana e o núcleo. Nele ficam as pequenas estruturas que fazem a célula funcionar. A membrana envolve a célula, e o núcleo guarda o material genético.",
                },
                {
                    id: "2",
                    prompt: "Um grupo de órgãos que trabalham juntos, como boca, estômago e intestinos, forma um:",
                    options: ["tecido", "célula", "sistema", "organismo"],
                    answer: "C",
                    explanation:
                        "Órgãos que trabalham juntos numa mesma função formam um sistema. Boca, estômago e intestinos formam o sistema digestório. A ordem é: célula, tecido, órgão, sistema, organismo.",
                },
                {
                    id: "3",
                    prompt: "Areia misturada com pedrinhas pode ser separada com uma peneira. Esse método se chama:",
                    options: ["peneiração", "destilação", "evaporação", "condensação"],
                    answer: "A",
                    explanation:
                        "Na peneiração, os grãos pequenos passam pelos furos da peneira e os maiores ficam presos. Serve para separar sólidos de tamanhos diferentes, como areia e pedrinhas, ou farinha com grumos.",
                },
                {
                    id: "4",
                    prompt: "Para separar pedrinhas do feijão antes de cozinhar, pegamos as pedrinhas com a mão. Esse método se chama:",
                    options: ["imantação", "filtração", "decantação", "catação"],
                    answer: "D",
                    explanation:
                        "Na catação, separamos com as mãos (ou uma pinça) uma parte da mistura que dá para ver e pegar, como pedrinhas no feijão. Funciona bem quando os componentes são grandes e fáceis de identificar.",
                },
                {
                    id: "5",
                    prompt: "A mistura de água com álcool é:",
                    options: ["heterogênea", "homogênea", "sólida", "uma substância pura"],
                    answer: "B",
                    explanation:
                        "Água e álcool se misturam completamente e ficam com uma única fase: olhando, não dá para ver onde está cada um. Por isso a mistura é homogênea. Ela não é uma substância pura, porque tem dois componentes.",
                },
                {
                    id: "6",
                    prompt: "Qual destes fenômenos é uma transformação química?",
                    options: ["gelo derretendo", "suco congelando", "palito de fósforo queimando", "vidro quebrando"],
                    answer: "C",
                    explanation:
                        "Quando o fósforo queima, surgem novas substâncias, como cinza e fumaça, e há liberação de luz e calor. Não dá para voltar a ter o palito inteiro. Nas outras opções o material muda de forma ou de estado, mas continua o mesmo.",
                },
                {
                    id: "7",
                    prompt: "Qual camada da Terra fica entre a crosta e o núcleo e é formada por rochas muito quentes e pastosas?",
                    options: ["atmosfera", "manto", "litosfera", "hidrosfera"],
                    answer: "B",
                    explanation:
                        "O manto fica abaixo da crosta e é formado por rochas muito quentes, parte delas derretida (o magma). A atmosfera é o ar, a hidrosfera é a água do planeta e a litosfera é a camada rochosa da superfície.",
                },
                {
                    id: "8",
                    prompt: "Quando o magma sai de um vulcão e chega à superfície, ele passa a se chamar:",
                    options: ["lava", "areia", "fóssil", "petróleo"],
                    answer: "A",
                    explanation:
                        "Magma é a rocha derretida dentro da Terra. Quando ela sai pela abertura do vulcão, passa a se chamar lava. Ao esfriar, a lava endurece e forma rochas magmáticas.",
                },
                {
                    id: "9",
                    prompt: "O granito, usado em pias e pisos, se forma pelo resfriamento lento do magma dentro da Terra. Ele é uma rocha:",
                    options: ["sedimentar", "metamórfica", "magmática", "fóssil"],
                    answer: "C",
                    explanation:
                        "Rochas magmáticas (ou ígneas) se formam quando o magma esfria e endurece. O granito esfria devagar, dentro da Terra, e por isso tem grãos grandes e coloridos que dá para ver a olho nu.",
                },
                {
                    id: "10",
                    prompt: "Qual sistema do corpo recebe as informações dos sentidos e comanda os movimentos?",
                    options: ["digestório", "respiratório", "circulatório", "nervoso"],
                    answer: "D",
                    explanation:
                        "O sistema nervoso, formado pelo encéfalo, pela medula espinal e pelos nervos, recebe as informações dos olhos, ouvidos e pele e manda ordens para os músculos. Ele trabalha junto com o sistema locomotor para nos movimentarmos.",
                },
                {
                    id: "11",
                    prompt: "Os músculos se prendem aos ossos por meio dos:",
                    options: ["tendões", "nervos", "vasos sanguíneos", "neurônios"],
                    answer: "A",
                    explanation:
                        "Os tendões são cordões fortes que ligam o músculo ao osso. Quando o músculo se contrai, ele puxa o osso pelo tendão e o movimento acontece. Um exemplo é o tendão de Aquiles, no calcanhar.",
                },
                {
                    id: "12",
                    prompt: "A Terra dá uma volta completa em torno de si mesma (rotação) em aproximadamente:",
                    options: ["1 hora", "24 horas", "7 dias", "365 dias"],
                    answer: "B",
                    explanation:
                        "A rotação dura cerca de 24 horas, que é um dia, e provoca o dia e a noite. Os 365 dias são da translação, a volta da Terra em torno do Sol, que dura um ano.",
                },
            ],
        },
        {
            id: "round-3-geography",
            title: "Geografia",
            subject: TpSubject.Geography,
            isReinforcement: true,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Se você está de frente para o Leste, o Norte fica:",
                    options: ["à sua esquerda", "à sua direita", "atrás de você", "à sua frente"],
                    answer: "A",
                    explanation:
                        "De frente para o Leste, o Oeste fica atrás, o Norte à esquerda e o Sul à direita. Dica: imagine a rosa dos ventos e gire o corpo junto com ela, sempre na ordem Norte, Leste, Sul, Oeste no sentido do relógio.",
                },
                {
                    id: "2",
                    prompt: "Qual direção fica entre o Norte e o Leste?",
                    options: ["Noroeste", "Nordeste", "Sudeste", "Sudoeste"],
                    answer: "B",
                    explanation:
                        "Entre o Norte e o Leste fica o Nordeste (NE). O nome junta os dois cardeais vizinhos, começando pelo Norte. É também o nome da região do Brasil que fica nessa direção do país.",
                },
                {
                    id: "3",
                    prompt: "Em um mapa, um rio costuma ser representado por:",
                    options: ["pontos vermelhos", "triângulos pretos", "linhas azuis", "manchas amarelas"],
                    answer: "C",
                    explanation:
                        "Nos mapas, a cor azul costuma indicar água: rios aparecem como linhas azuis, e lagos e mares como áreas azuis. Para ter certeza do que cada símbolo quer dizer, consulte sempre a legenda.",
                },
                {
                    id: "4",
                    prompt: "Um mapa-múndi com escala 1:50.000.000 mostra:",
                    options: ["uma área pequena com muitos detalhes", "uma área muito grande com poucos detalhes", "só um bairro", "apenas uma rua"],
                    answer: "B",
                    explanation:
                        "Quanto maior o número da escala, mais o espaço foi reduzido. Por isso cabe uma área enorme (o mundo todo), mas sem detalhes como ruas. Um mapa de bairro tem escala com número menor e mostra muitos detalhes.",
                },
                {
                    id: "5",
                    prompt: "Uma cidade com latitude 20° S fica:",
                    options: ["ao norte do Equador", "a leste de Greenwich", "ao sul do Equador", "exatamente sobre o Equador"],
                    answer: "C",
                    explanation:
                        "A latitude mostra a distância do Equador, e a letra diz o lado: N para norte e S para sul. Então 20° S fica 20 graus ao sul do Equador. Um lugar sobre o Equador tem latitude 0°.",
                },
                {
                    id: "6",
                    prompt: "Qual é o maior planeta do Sistema Solar?",
                    options: ["Saturno", "Terra", "Netuno", "Júpiter"],
                    answer: "D",
                    explanation:
                        "Júpiter é o maior planeta do Sistema Solar, feito principalmente de gases. Saturno, famoso pelos anéis, é o segundo maior. A Terra é o terceiro planeta a partir do Sol e é bem menor que eles.",
                },
                {
                    id: "7",
                    prompt: "O tempo que a Terra leva para dar uma volta completa em torno do Sol corresponde a:",
                    options: ["um ano", "um dia", "um mês", "uma semana"],
                    answer: "A",
                    explanation:
                        "A volta da Terra em torno do Sol é a translação e dura cerca de 365 dias, ou seja, um ano. A volta em torno de si mesma é a rotação e dura um dia.",
                },
                {
                    id: "8",
                    prompt: "Qual forma de relevo tem as maiores elevações, com encostas íngremes?",
                    options: ["planície", "depressão", "montanha", "vale"],
                    answer: "C",
                    explanation:
                        "Montanhas são grandes elevações do terreno, com encostas inclinadas. Um conjunto de montanhas forma uma cordilheira, como os Andes. Planície e depressão são áreas baixas, e o vale fica entre elevações.",
                },
                {
                    id: "9",
                    prompt: "O vapor de água que vira gotinhas nas nuvens e a água que cai como chuva são, nessa ordem:",
                    options: ["evaporação e infiltração", "condensação e precipitação", "fusão e solidificação", "infiltração e evaporação"],
                    answer: "B",
                    explanation:
                        "Quando o vapor sobe e esfria, vira gotinhas e forma nuvens: é a condensação. Quando as gotas ficam pesadas e caem como chuva, neve ou granizo, é a precipitação. Depois a água infiltra no solo ou escoa para os rios.",
                },
                {
                    id: "10",
                    prompt: "Qual bioma acompanhava grande parte do litoral brasileiro e hoje está muito devastado?",
                    options: ["Mata Atlântica", "Caatinga", "Pampa", "Pantanal"],
                    answer: "A",
                    explanation:
                        "A Mata Atlântica ocupava uma grande faixa do litoral, justamente onde surgiram as primeiras cidades e onde vive hoje a maior parte dos brasileiros. Por isso foi muito desmatada e restam só pequenas partes da floresta original.",
                },
                {
                    id: "11",
                    prompt: "O Pampa, com campos e vegetação rasteira, fica principalmente em qual estado?",
                    options: ["Bahia", "Amazonas", "Goiás", "Rio Grande do Sul"],
                    answer: "D",
                    explanation:
                        "O Pampa é um bioma de campos com gramíneas e poucas árvores, no sul do país, principalmente no Rio Grande do Sul. Por ser bom para pastagem, é muito usado na criação de gado.",
                },
                {
                    id: "12",
                    prompt: "A pesca e a extração de madeira fazem parte de qual setor da economia?",
                    options: ["primário", "secundário", "terciário", "industrial"],
                    answer: "A",
                    explanation:
                        "O setor primário tira recursos diretamente da natureza: agricultura, pecuária, pesca, extração de madeira e mineração. A indústria, que transforma esses recursos, é o setor secundário, e o comércio e os serviços formam o terciário.",
                },
            ],
        },
        {
            id: "round-3-history",
            title: "História",
            subject: TpSubject.History,
            isReinforcement: true,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Uma década corresponde a quantos anos?",
                    options: ["10 anos", "100 anos", "1.000 anos", "5 anos"],
                    answer: "A",
                    explanation: 'Década vem de "dez": é um período de 10 anos. Século tem 100 anos e milênio tem 1.000 anos. Por exemplo, a década de 1990 vai de 1990 a 1999.',
                },
                {
                    id: "2",
                    prompt: "O ano de 1789, da Revolução Francesa, pertence a qual século?",
                    options: ["XVII", "XVIII", "XIX", "XVI"],
                    answer: "B",
                    explanation:
                        "1789 não termina em 00, então pegamos os dois primeiros algarismos (17) e somamos 1: 17 + 1 = 18, século XVIII. O século XVIII vai de 1701 a 1800.",
                },
                {
                    id: "3",
                    prompt: "Qual ano é mais antigo: 300 a.C. ou 100 a.C.?",
                    options: ["100 a.C.", "os dois são do mesmo ano", "300 a.C.", "não dá para saber"],
                    answer: "C",
                    explanation:
                        "Antes de Cristo, os anos são contados de trás para frente: quanto maior o número, mais antigo. Então 300 a.C. aconteceu 200 anos antes de 100 a.C. Depois de Cristo é o contrário: quanto maior, mais recente.",
                },
                {
                    id: "4",
                    prompt: "As ferramentas de pedra lascada são típicas de qual período?",
                    options: ["Neolítico", "Idade dos Metais", "Idade Média", "Paleolítico"],
                    answer: "D",
                    explanation:
                        "O Paleolítico também é chamado de Idade da Pedra Lascada: as ferramentas eram feitas batendo uma pedra na outra. No Neolítico (Idade da Pedra Polida), as pedras passaram a ser polidas, ficando mais lisas e afiadas.",
                },
                {
                    id: "5",
                    prompt: "A Mesopotâmia ficava principalmente na região onde hoje está o:",
                    options: ["Iraque", "Brasil", "Egito", "Itália"],
                    answer: "A",
                    explanation:
                        'Mesopotâmia quer dizer "terra entre rios", porque ficava entre os rios Tigre e Eufrates, no Oriente Médio, onde hoje fica principalmente o Iraque. O Egito tinha outro rio importante, o Nilo.',
                },
                {
                    id: "6",
                    prompt: "As pirâmides do Egito serviam principalmente como:",
                    options: ["moradia do povo", "túmulos dos faraós", "mercados", "escolas"],
                    answer: "B",
                    explanation:
                        "As grandes pirâmides foram construídas para guardar o corpo mumificado dos faraós e objetos para a vida após a morte, em que os egípcios acreditavam. As mais famosas ficam em Gizé.",
                },
                {
                    id: "7",
                    prompt: "Os Jogos Olímpicos da Grécia Antiga eram realizados em homenagem a qual deus?",
                    options: ["Hércules", "Atena", "Zeus", "Júlio César"],
                    answer: "C",
                    explanation:
                        "Os Jogos aconteciam na cidade de Olímpia, em homenagem a Zeus, o principal deus grego. Durante os jogos, as guerras entre as cidades gregas eram interrompidas. Hércules era um herói, Atena uma deusa e Júlio César um romano.",
                },
                {
                    id: "8",
                    prompt: "Segundo a lenda, Roma foi fundada por:",
                    options: ["Rômulo e Remo", "Zeus e Hera", "Alexandre e Péricles", "Hamurábi e Moisés"],
                    answer: "A",
                    explanation:
                        "A lenda conta que os gêmeos Rômulo e Remo foram abandonados e criados por uma loba. Depois, Rômulo fundou Roma, que recebeu o seu nome. É uma lenda, não um fato comprovado, mas explica como os romanos contavam a própria origem.",
                },
                {
                    id: "9",
                    prompt: "Em Roma Antiga, os plebeus eram:",
                    options: ["a família do imperador", "os sacerdotes", "os donos das grandes terras", "a maior parte da população: camponeses, artesãos e comerciantes"],
                    answer: "D",
                    explanation:
                        "Os plebeus eram a maioria do povo e no começo tinham poucos direitos. Os patrícios eram os ricos donos de terras que controlavam o governo. Com o tempo, os plebeus lutaram e conquistaram mais direitos.",
                },
                {
                    id: "10",
                    prompt: "Na Idade Média, o castelo do senhor feudal servia principalmente para:",
                    options: ["funcionar como mercado", "proteger e abrigar o senhor e sua família contra ataques", "ser uma igreja", "ser uma escola"],
                    answer: "B",
                    explanation:
                        "Na Idade Média havia muitas guerras e invasões, por isso os castelos tinham muralhas grossas, torres e fossos. Além de moradia do senhor, eram lugares de defesa, e em caso de ataque os servos também se abrigavam ali.",
                },
            ],
        },
        {
            id: "round-3-math",
            title: "Matemática",
            subject: TpSubject.Math,
            isReinforcement: false,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Quanto é 7 + 3 × 5 − 4?",
                    options: ["46", "18", "26", "22"],
                    answer: "B",
                    explanation:
                        "A multiplicação vem antes da soma e da subtração: 3 × 5 = 15. Depois, da esquerda para a direita: 7 + 15 = 22 e 22 − 4 = 18. Quem faz 7 + 3 primeiro chega em 10 × 5 − 4 = 46, que está errado.",
                },
                {
                    id: "2",
                    prompt: "Qual é o próximo número primo depois de 13?",
                    options: ["15", "14", "17", "19"],
                    answer: "C",
                    explanation:
                        "Número primo só pode ser dividido por 1 e por ele mesmo. O 14 é divisível por 2, o 15 é divisível por 3 e 5, o 16 é divisível por 2. O 17 só divide por 1 e 17, então é o próximo primo. O 19 também é primo, mas vem depois do 17.",
                },
                {
                    id: "3",
                    prompt: "Quanto é 5/6 − 2/6?",
                    options: ["3/12", "7/6", "7/12", "1/2"],
                    answer: "D",
                    explanation:
                        "Com denominadores iguais, subtraímos só os numeradores: 5 − 2 = 3, então 3/6. Simplificando por 3: 3/6 = 1/2. Repare que 3 é a metade de 6, por isso a resposta é meio.",
                },
                {
                    id: "4",
                    prompt: "Um terreno retangular mede 12 m por 7 m. Qual é a sua área?",
                    options: ["84 m²", "38 m²", "19 m²", "74 m²"],
                    answer: "A",
                    explanation:
                        "A área do retângulo é comprimento × largura: 12 × 7 = 84 m². O 38 seria o perímetro (12 + 7 + 12 + 7 = 38 m), que é a medida da volta, e não do espaço de dentro.",
                },
                {
                    id: "5",
                    prompt: "Quanto é 30% de 200?",
                    options: ["30", "60", "6", "600"],
                    answer: "B",
                    explanation:
                        "10% de 200 é 200 ÷ 10 = 20. Como 30% são três vezes 10%: 3 × 20 = 60. Outro jeito: 30% quer dizer 30 de cada 100, e 200 tem dois 100, então 30 + 30 = 60.",
                },
                {
                    id: "6",
                    prompt: "Quantos gramas há em 1,5 kg?",
                    options: ["15 g", "150 g", "1.500 g", "15.000 g"],
                    answer: "C",
                    explanation:
                        "1 kg tem 1.000 gramas. Então 1,5 kg = 1,5 × 1.000 = 1.500 g. Para passar de kg para g, multiplicamos por 1.000, ou seja, andamos a vírgula três casas para a direita.",
                },
                {
                    id: "7",
                    prompt: "O número romano XIX corresponde a:",
                    options: ["21", "11", "9", "19"],
                    answer: "D",
                    explanation:
                        'X vale 10. Depois vem IX: o I antes do X quer dizer "um a menos que dez", ou seja, 9. Então XIX = 10 + 9 = 19. Lembre: um símbolo menor antes de um maior é subtraído; depois, é somado.',
                },
                {
                    id: "8",
                    prompt: "Num gráfico de barras, a biblioteca emprestou 12 livros na segunda, 20 na terça e 8 na quarta. Quantos livros a terça teve a mais que a quarta?",
                    options: ["12", "28", "8", "20"],
                    answer: "A",
                    explanation:
                        'A pergunta é "quantos a mais", então fazemos uma subtração: 20 − 8 = 12. O 28 seria a soma de terça e quarta, que responde outra pergunta. Em gráficos, leia com atenção o que está sendo pedido.',
                },
            ],
        },
        {
            id: "round-3-portuguese",
            title: "Português",
            subject: TpSubject.Portuguese,
            isReinforcement: false,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Para que Pedro usou as moedas?",
                    options: ["Para comprar outro pote", "Para comprar um presente para a avó", "Para guardar no banco", "Para comprar doces"],
                    answer: "B",
                    explanation:
                        "O texto diz que, no aniversário da avó, Pedro abriu o pote e comprou um vaso de violetas. Ou seja, as moedas viraram um presente para ela. É uma informação que está escrita no texto (explícita).",
                    passage: {
                        text: "Pedro guardava suas moedas num pote de vidro havia meses. No dia do aniversário da avó, abriu o pote, contou tudo e comprou um vaso de violetas. A avó ficou tão emocionada que colocou o vaso na janela da sala, onde todo mundo podia ver.",
                        range: "questões 1 a 4",
                    },
                },
                {
                    id: "2",
                    prompt: "Pela leitura, é possível concluir que Pedro:",
                    options: ["era desorganizado", "não gostava da avó", "planejou o presente com antecedência", "ganhou o vaso de alguém"],
                    answer: "C",
                    explanation:
                        'O texto não diz com essas palavras, mas conta que ele guardava moedas "havia meses" e usou tudo no aniversário da avó. Dá para concluir que ele se preparou. Isso é uma informação implícita: a gente descobre juntando as pistas.',
                },
                {
                    id: "3",
                    prompt: 'O verbo "comprou" está no:',
                    options: ["passado", "presente", "futuro", "infinitivo"],
                    answer: "A",
                    explanation:
                        '"Comprou" indica uma ação que já aconteceu e terminou. No presente seria "compra", no futuro "comprará" e no infinitivo "comprar". O texto todo é contado no passado.',
                },
                {
                    id: "4",
                    prompt: 'No texto, qual palavra tem sentido parecido com "emocionada"?',
                    options: ["irritada", "cansada", "assustada", "comovida"],
                    answer: "D",
                    explanation:
                        "Sinônimo é a palavra de sentido parecido. Ficar comovida é sentir uma emoção forte, geralmente de carinho, como a avó ao receber o presente. Irritada, cansada e assustada mostram sentimentos bem diferentes.",
                },
                {
                    id: "5",
                    prompt: "Qual destas palavras tem a antepenúltima sílaba mais forte (proparoxítona)?",
                    options: ["relógio", "pássaro", "janela", "avó"],
                    answer: "B",
                    explanation:
                        'Separando: pás-sa-ro. A sílaba mais forte é "pás", a antepenúltima, então é proparoxítona. Toda proparoxítona tem acento. Re-ló-gio e ja-ne-la são paroxítonas, e a-vó é oxítona.',
                },
                {
                    id: "6",
                    prompt: 'Qual é o plural de "cidadão"?',
                    options: ["cidadões", "cidadães", "cidadãos", "cidadãoes"],
                    answer: "C",
                    explanation:
                        "Algumas palavras em -ão fazem o plural só com -s: cidadão, cidadãos; mão, mãos; irmão, irmãos. Outras viram -ões (limões) ou -ães (pães). Quando estiver em dúvida, o dicionário mostra o plural certo.",
                },
                {
                    id: "7",
                    prompt: "O primeiro parágrafo de uma notícia geralmente responde a quais perguntas?",
                    options: ['Só "quem?"', "O quê, quem, quando, onde, como e por quê", "Qual é a moral da história", "Quais são os ingredientes"],
                    answer: "B",
                    explanation:
                        "A notícia começa contando o principal do fato: o que aconteceu, com quem, quando, onde, como e por quê. Esse primeiro parágrafo se chama lide. Moral da história é coisa de fábula, e ingredientes são de receita.",
                },
                {
                    id: "8",
                    prompt: "Qual destas palavras é um artigo indefinido?",
                    options: ["o", "a", "os", "um"],
                    answer: "D",
                    explanation:
                        'Os artigos indefinidos (um, uma, uns, umas) falam de algo de forma geral, não específica: "um menino" pode ser qualquer menino. Os definidos (o, a, os, as) falam de algo específico: "o menino" é aquele de quem já se falou.',
                },
            ],
        },
    ],
};
