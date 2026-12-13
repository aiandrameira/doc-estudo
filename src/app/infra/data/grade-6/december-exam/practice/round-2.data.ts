import { TpSubject } from "@domain/enums";
import type { PracticeRoundDto } from "@domain/schemas";

export const PRACTICE_ROUND_2: PracticeRoundDto = {
    id: "round-2",
    title: "Rodada 2",
    isNew: false,
    sets: [
        {
            id: "round-2-science",
            title: "Ciências",
            subject: TpSubject.Science,
            isReinforcement: true,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "O que as células das plantas têm e as células dos animais não têm?",
                    options: ["núcleo", "membrana plasmática", "citoplasma", "parede celular e cloroplastos"],
                    answer: "D",
                    explanation:
                        "Células animais e vegetais têm membrana, citoplasma e núcleo. A célula vegetal tem a mais a parede celular, que é rígida e dá sustentação, e os cloroplastos, onde acontece a fotossíntese. Por isso as plantas conseguem produzir o próprio alimento.",
                },
                {
                    id: "2",
                    prompt: "Os seres vivos formados por uma única célula são chamados de:",
                    options: ["pluricelulares", "unicelulares", "vertebrados", "invertebrados"],
                    answer: "B",
                    explanation:
                        '"Uni" quer dizer um. Seres unicelulares, como muitas bactérias, têm uma só célula que faz tudo. Seres pluricelulares, como nós, têm muitas células ("pluri" quer dizer muitos), organizadas em tecidos e órgãos.',
                },
                {
                    id: "3",
                    prompt: "Para enxergar células, que geralmente são pequenas demais para o olho, usamos:",
                    options: ["telescópio", "binóculo", "microscópio", "periscópio"],
                    answer: "C",
                    explanation:
                        "O microscópio usa lentes que aumentam muito a imagem de coisas pequenas, como células. O telescópio e o binóculo servem para ver coisas distantes, como estrelas e paisagens.",
                },
                {
                    id: "4",
                    prompt: "Qual método é usado em filtros de barro e no café de coador para tirar partes sólidas de um líquido?",
                    options: ["filtração", "imantação", "catação", "destilação"],
                    answer: "A",
                    explanation:
                        "Na filtração, a mistura passa por um filtro com furinhos que deixa o líquido passar e segura as partes sólidas maiores. No café, o pó fica no coador e a bebida passa.",
                },
                {
                    id: "5",
                    prompt: "A destilação é usada para separar:",
                    options: [
                        "ferro misturado com areia",
                        "grãos de tamanhos diferentes",
                        "um líquido de um sólido dissolvido nele, aquecendo e depois condensando o vapor",
                        "óleo da água com uma peneira",
                    ],
                    answer: "C",
                    explanation:
                        "Na destilação, a mistura é aquecida, o líquido vira vapor e depois é resfriado e volta a ser líquido em outro recipiente. O sólido dissolvido, como o sal, fica para trás. Assim dá para obter água pura a partir de água salgada.",
                },
                {
                    id: "6",
                    prompt: "Quando a água de uma poça seca ao sol, sem ferver, acontece a:",
                    options: ["evaporação", "condensação", "fusão", "solidificação"],
                    answer: "A",
                    explanation:
                        "A água passa do estado líquido para o gasoso aos poucos, mesmo sem ferver: isso é a evaporação. Quando acontece de forma rápida, com bolhas e fervura, chamamos de ebulição. Os dois são tipos de vaporização.",
                },
                {
                    id: "7",
                    prompt: "Colocar água no congelador para fazer gelo é um exemplo de:",
                    options: ["fusão", "condensação", "solidificação", "evaporação"],
                    answer: "C",
                    explanation:
                        "A água passa do estado líquido para o sólido quando perde calor no congelador: isso é a solidificação. O contrário, o gelo derretendo, é a fusão.",
                },
                {
                    id: "8",
                    prompt: "Qual destes materiais é sintético, ou seja, fabricado pelo ser humano a partir de transformações químicas?",
                    options: ["náilon", "madeira", "algodão", "lã"],
                    answer: "A",
                    explanation:
                        "O náilon é feito em indústrias a partir de substâncias tiradas do petróleo, por isso é sintético, assim como o plástico. Madeira, algodão e lã são materiais naturais: vêm de plantas ou de animais.",
                },
                {
                    id: "9",
                    prompt: "Os fósseis são importantes para a ciência porque:",
                    options: ["são rochas magmáticas", "mostram a idade do Sol", "servem só de enfeite", "mostram como eram seres vivos de muito tempo atrás"],
                    answer: "D",
                    explanation:
                        "Fósseis são restos ou marcas de seres vivos antigos preservados em rochas, geralmente sedimentares, como ossos, conchas e pegadas. Com eles, os cientistas descobrem como eram animais e plantas que já desapareceram, como os dinossauros.",
                },
                {
                    id: "10",
                    prompt: "Qual estrutura é o ponto de encontro entre dois ossos e permite movimentos como dobrar o joelho?",
                    options: ["tendão", "articulação", "músculo", "nervo"],
                    answer: "B",
                    explanation:
                        "Articulação é o lugar onde dois ossos se encontram, como no joelho, no cotovelo e no ombro. Os músculos puxam os ossos para fazer o movimento e se prendem a eles pelos tendões. Os nervos levam a ordem do cérebro para o músculo.",
                },
                {
                    id: "11",
                    prompt: "A parte colorida do olho, que controla o tamanho da pupila, é a:",
                    options: ["córnea", "retina", "íris", "cristalino"],
                    answer: "C",
                    explanation:
                        'A íris é o "anel" colorido (olho castanho, azul, verde). Ela abre e fecha a pupila: no escuro a pupila fica maior para entrar mais luz, e no claro fica menor. A retina fica no fundo do olho e é onde a imagem se forma.',
                },
                {
                    id: "12",
                    prompt: "Quem tem hipermetropia geralmente enxerga mal:",
                    options: ["de longe", "de perto", "as cores", "só à noite"],
                    answer: "B",
                    explanation:
                        "Na hipermetropia, a imagem de objetos próximos se forma atrás da retina, e eles ficam embaçados. É o contrário da miopia, em que se vê mal de longe. A hipermetropia é corrigida com lentes convergentes.",
                },
            ],
        },
        {
            id: "round-2-geography",
            title: "Geografia",
            subject: TpSubject.Geography,
            isReinforcement: true,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "No fim da tarde, o Sol se põe em qual direção?",
                    options: ["Leste", "Norte", "Oeste", "Sul"],
                    answer: "C",
                    explanation:
                        'Por causa da rotação da Terra, o Sol parece nascer no Leste (de manhã) e se pôr no Oeste (no fim da tarde). Dica: o nome "Ocidente" vem de "ocaso", que é o pôr do sol.',
                },
                {
                    id: "2",
                    prompt: "A agulha imantada de uma bússola sempre aponta para:",
                    options: ["o Norte", "o Leste", "o Oeste", "o Sol"],
                    answer: "A",
                    explanation:
                        "A agulha da bússola é um pequeno ímã atraído pelo magnetismo da Terra, e por isso aponta sempre para o Norte. Sabendo onde fica o Norte, descobrimos as outras direções: Sul atrás, Leste à direita e Oeste à esquerda.",
                },
                {
                    id: "3",
                    prompt: "Num mapa com escala 1:500.000, duas cidades estão a 2 cm de distância. Qual é a distância real?",
                    options: ["1 km", "10 km", "100 km", "5 km"],
                    answer: "B",
                    explanation: "Cada 1 cm no mapa vale 500.000 cm na realidade. Então 2 cm valem 2 × 500.000 = 1.000.000 cm. Cortando 5 zeros para passar de cm para km: 10 km.",
                },
                {
                    id: "4",
                    prompt: "Os meridianos são linhas imaginárias que:",
                    options: ["vão de um polo ao outro e servem para medir a longitude", "são paralelas ao Equador", "medem a altura dos lugares", "mostram onde ficam os rios"],
                    answer: "A",
                    explanation:
                        "Os meridianos vão do Polo Norte ao Polo Sul e medem a longitude (leste ou oeste de Greenwich). Os paralelos dão a volta na Terra paralelos ao Equador e medem a latitude (norte ou sul).",
                },
                {
                    id: "5",
                    prompt: "Qual linha imaginária divide a Terra em Hemisfério Norte e Hemisfério Sul?",
                    options: ["Trópico de Capricórnio", "Meridiano de Greenwich", "Círculo Polar Ártico", "Linha do Equador"],
                    answer: "D",
                    explanation:
                        "O Equador é o paralelo principal (0°) e divide a Terra em Norte e Sul. O Meridiano de Greenwich divide em Leste (Oriental) e Oeste (Ocidental). Os trópicos e os círculos polares são outros paralelos importantes.",
                },
                {
                    id: "6",
                    prompt: "Qual destes é um elemento natural da paisagem?",
                    options: ["ponte", "rio", "estrada", "prédio"],
                    answer: "B",
                    explanation:
                        "Elementos naturais são os que existem sem a ação humana, como rios, montanhas, vegetação e o céu. Ponte, estrada e prédio são elementos culturais (ou humanizados), porque foram construídos pelas pessoas.",
                },
                {
                    id: "7",
                    prompt: "Altitude é:",
                    options: ["a distância de um lugar até o Equador", "a distância até Greenwich", "a altura de um lugar em relação ao nível do mar", "a temperatura do lugar"],
                    answer: "C",
                    explanation:
                        "A altitude mede quantos metros um lugar está acima do nível do mar. Não confunda com latitude (distância do Equador) e longitude (distância de Greenwich): os nomes parecem, mas medem coisas diferentes.",
                },
                {
                    id: "8",
                    prompt: "Uma área mais baixa que as terras ao seu redor é chamada de:",
                    options: ["depressão", "planalto", "montanha", "serra"],
                    answer: "A",
                    explanation:
                        "A depressão é uma forma de relevo mais baixa que as áreas vizinhas. O planalto é elevado e plano em cima, e a montanha e a serra são as partes mais altas do relevo.",
                },
                {
                    id: "9",
                    prompt: "No ciclo da água, a água da chuva que penetra no solo e abastece a água subterrânea passa pela:",
                    options: ["evaporação", "condensação", "infiltração", "precipitação"],
                    answer: "C",
                    explanation:
                        "Infiltração é quando a água entra no solo e vai para os lençóis subterrâneos, que abastecem nascentes e poços. A ordem do ciclo é: evaporação, condensação (nuvens), precipitação (chuva) e infiltração ou escoamento para os rios.",
                },
                {
                    id: "10",
                    prompt: "Um rio principal e todos os rios que deságuam nele, junto com a área que eles drenam, formam uma:",
                    options: ["nascente", "foz", "planície", "bacia hidrográfica"],
                    answer: "D",
                    explanation:
                        "Bacia hidrográfica é o conjunto do rio principal, seus afluentes e toda a área de onde a água escorre para eles. A maior do mundo é a Bacia Amazônica. Nascente e foz são só o começo e o fim de um rio.",
                },
                {
                    id: "11",
                    prompt: "Qual bioma brasileiro tem árvores baixas de troncos tortos e cascas grossas, além de muitas nascentes de rios?",
                    options: ["Amazônia", "Cerrado", "Pampa", "Pantanal"],
                    answer: "B",
                    explanation:
                        'O Cerrado fica principalmente no Centro-Oeste. Suas árvores têm troncos tortos e casca grossa, que ajudam a resistir ao fogo e à seca. Nele nascem rios importantes de várias bacias, por isso é chamado de "berço das águas".',
                },
                {
                    id: "12",
                    prompt: "Uma loja, um hospital e uma escola fazem parte de qual setor da economia?",
                    options: ["primário", "secundário", "terciário", "extrativista"],
                    answer: "C",
                    explanation:
                        "O setor terciário é o do comércio e dos serviços: lojas, escolas, hospitais, bancos, transportes. O primário tira recursos da natureza, e o secundário é a indústria, que transforma esses recursos em produtos.",
                },
            ],
        },
        {
            id: "round-2-history",
            title: "História",
            subject: TpSubject.History,
            isReinforcement: true,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Quantos anos tem um século?",
                    options: ["10", "100", "1.000", "50"],
                    answer: "B",
                    explanation: "Um século é um período de 100 anos. Uma década tem 10 anos e um milênio tem 1.000 anos. O século I, por exemplo, vai do ano 1 ao ano 100.",
                },
                {
                    id: "2",
                    prompt: "O ano 476 d.C., quando caiu o Império Romano do Ocidente, pertence a qual século?",
                    options: ["IV", "VI", "V", "XLVI"],
                    answer: "C",
                    explanation: "476 não termina em 00, então pegamos o algarismo das centenas (4) e somamos 1: 4 + 1 = 5, ou seja, século V. O século V vai de 401 a 500.",
                },
                {
                    id: "3",
                    prompt: "A sigla a.C. significa:",
                    options: ["antes de Cristo", "após a criação", "antigo calendário", "ano comum"],
                    answer: "A",
                    explanation:
                        "No calendário que usamos, os anos são contados a partir do nascimento de Cristo. Os anos antes dele levam a.C. e são contados de trás para frente: 500 a.C. é mais antigo que 100 a.C. Os anos depois levam d.C. (depois de Cristo).",
                },
                {
                    id: "4",
                    prompt: "Qual período da Pré-História é marcado pelo uso de ferramentas de cobre, bronze e ferro?",
                    options: ["Paleolítico", "Neolítico", "Idade dos Metais", "Idade Média"],
                    answer: "C",
                    explanation:
                        "Na Idade dos Metais, os seres humanos aprenderam a derreter e moldar metais, fazendo ferramentas e armas mais resistentes que as de pedra. Ela veio depois do Neolítico. A Idade Média nem faz parte da Pré-História.",
                },
                {
                    id: "5",
                    prompt: "Os zigurates, grandes construções em degraus que serviam de templos, foram feitos por povos da:",
                    options: ["Mesopotâmia", "Grécia", "Roma", "China"],
                    answer: "A",
                    explanation:
                        "Os zigurates eram templos em forma de pirâmide com degraus, construídos com tijolos pelos povos da Mesopotâmia, como os sumérios. Não confunda com as pirâmides do Egito, que eram túmulos dos faraós e tinham lados lisos.",
                },
                {
                    id: "6",
                    prompt: "Para os egípcios antigos, o faraó era considerado:",
                    options: ["um simples comerciante", "um deus vivo ou filho dos deuses", "um escravizado", "um estrangeiro"],
                    answer: "B",
                    explanation:
                        "O faraó tinha poder político e religioso ao mesmo tempo: governava, era dono das terras e era visto como um deus na Terra. Por isso recebia túmulos grandiosos, como as pirâmides.",
                },
                {
                    id: "7",
                    prompt: "A mitologia grega era formada por histórias sobre:",
                    options: ["reis portugueses", "faraós egípcios", "santos da Igreja", "deuses, deusas e heróis, como Zeus e Hércules"],
                    answer: "D",
                    explanation:
                        "Os gregos antigos acreditavam em vários deuses (eram politeístas) e contavam mitos para explicar a natureza e a vida. Zeus era o deus principal, e Hércules era um herói famoso pela força. Muitas palavras e histórias de hoje vêm desses mitos.",
                },
                {
                    id: "8",
                    prompt: "Qual era a principal diferença entre Atenas e Esparta?",
                    options: [
                        "Atenas valorizava a política e as artes; Esparta, a formação militar",
                        "Esparta era uma democracia e Atenas não tinha governo",
                        "As duas eram exatamente iguais",
                        "Atenas ficava no Egito",
                    ],
                    answer: "A",
                    explanation:
                        "Em Atenas surgiram a democracia, o teatro e a filosofia. Em Esparta, os meninos eram treinados desde pequenos para serem soldados, e o governo era controlado por poucos. As duas eram cidades-Estado gregas com modos de vida bem diferentes.",
                },
                {
                    id: "9",
                    prompt: "No Império Romano, quem governava, concentrando muitos poderes, era o:",
                    options: ["faraó", "imperador", "cônsul eleito pelo povo", "senhor feudal"],
                    answer: "B",
                    explanation:
                        "Roma passou por três fases: Monarquia (rei), República (cônsules e Senado) e Império (imperador). No Império, o imperador concentrava os poderes. O primeiro foi Otávio Augusto.",
                },
                {
                    id: "10",
                    prompt: "Sobre os povos indígenas do Brasil, é correto dizer que:",
                    options: [
                        "chegaram junto com os portugueses em 1500",
                        "falavam todos a mesma língua",
                        "viviam aqui havia milhares de anos, com línguas e costumes diferentes",
                        "não deixaram nenhum vestígio",
                    ],
                    answer: "C",
                    explanation:
                        "Quando os portugueses chegaram, o território já era habitado havia milhares de anos por muitos povos indígenas, com línguas, costumes e modos de vida diferentes. Vestígios como as pinturas da Serra da Capivara mostram essa ocupação antiga.",
                },
            ],
        },
        {
            id: "round-2-math",
            title: "Matemática",
            subject: TpSubject.Math,
            isReinforcement: false,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Qual é o valor de 50 − 2 × (3 + 5)?",
                    options: ["384", "34", "16", "42"],
                    answer: "B",
                    explanation:
                        "Primeiro o parêntese: 3 + 5 = 8. Depois a multiplicação: 2 × 8 = 16. Por último a subtração: 50 − 16 = 34. Quem faz 50 − 2 primeiro chega em 48 × 8 = 384, que está errado.",
                },
                {
                    id: "2",
                    prompt: "Qual é o MDC de 24 e 36?",
                    options: ["6", "72", "12", "4"],
                    answer: "C",
                    explanation:
                        "Os divisores de 24 são 1, 2, 3, 4, 6, 8, 12 e 24. Os de 36 são 1, 2, 3, 4, 6, 9, 12, 18 e 36. O maior que aparece nas duas listas é 12. O 72 é o MMC, não o MDC: cuidado para não trocar os dois.",
                },
                {
                    id: "3",
                    prompt: "Quanto é 2/5 + 1/5?",
                    options: ["3/10", "2/25", "1/5", "3/5"],
                    answer: "D",
                    explanation:
                        "Quando os denominadores são iguais, somamos só os numeradores e mantemos o denominador: 2 + 1 = 3, então 3/5. O denominador não se soma, porque ele diz em quantas partes o inteiro foi dividido.",
                },
                {
                    id: "4",
                    prompt: "Ana leu 3/8 de um livro de 240 páginas. Quantas páginas ela leu?",
                    options: ["90", "80", "30", "120"],
                    answer: "A",
                    explanation:
                        "Primeiro achamos quanto vale 1/8: 240 ÷ 8 = 30 páginas. Como ela leu 3 dessas partes: 3 × 30 = 90 páginas. Regra: divida pelo denominador e multiplique pelo numerador.",
                },
                {
                    id: "5",
                    prompt: "Quanto é 3,5 × 4?",
                    options: ["12,5", "14", "7,5", "140"],
                    answer: "B",
                    explanation:
                        "Podemos pensar em 3 × 4 = 12 e 0,5 × 4 = 2 (meio vezes quatro é dois). Somando, 12 + 2 = 14. Outro jeito: 35 × 4 = 140 e, como 3,5 tem uma casa depois da vírgula, a resposta também tem: 14,0.",
                },
                {
                    id: "6",
                    prompt: "Qual destes números é divisível por 9?",
                    options: ["245", "412", "351", "530"],
                    answer: "C",
                    explanation:
                        "Um número é divisível por 9 quando a soma dos seus algarismos dá 9, 18, 27... Em 351: 3 + 5 + 1 = 9. Nos outros: 2 + 4 + 5 = 11, 4 + 1 + 2 = 7 e 5 + 3 + 0 = 8, que não são múltiplos de 9.",
                },
                {
                    id: "7",
                    prompt: "Um polígono com 5 lados se chama:",
                    options: ["hexágono", "quadrilátero", "octógono", "pentágono"],
                    answer: "D",
                    explanation:
                        'O nome do polígono vem do número de lados: triângulo (3), quadrilátero (4), pentágono (5), hexágono (6) e octógono (8). "Penta" quer dizer cinco, como no pentacampeonato.',
                },
                {
                    id: "8",
                    prompt: "Numa turma há 12 meninas e 18 meninos. Que fração da turma são meninas?",
                    options: ["12/18", "2/5", "2/3", "3/5"],
                    answer: "B",
                    explanation:
                        "A turma toda tem 12 + 18 = 30 alunos, então as meninas são 12/30. Simplificando por 6: 2/5. A fração 12/18 está errada porque compara meninas com meninos, e não meninas com a turma inteira.",
                },
            ],
        },
        {
            id: "round-2-portuguese",
            title: "Português",
            subject: TpSubject.Portuguese,
            isReinforcement: false,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Onde a história acontece?",
                    options: ["na casa de Marina", "na feira de ciências", "num vulcão de verdade", "no parque"],
                    answer: "B",
                    explanation:
                        'A primeira frase do texto diz: "Na feira de ciências, Marina apresentou...". O vulcão era de argila, uma maquete, e não um vulcão de verdade. Ler o começo do texto com atenção costuma responder onde e quando a história acontece.',
                    passage: {
                        text: "Na feira de ciências, Marina apresentou um vulcão de argila. Quando ela misturou vinagre com bicarbonato, uma espuma vermelha escorreu pela montanha. Os colegas aplaudiram, mas a professora pediu que ela explicasse o que tinha acontecido.",
                        range: "questões 1 a 3",
                    },
                },
                {
                    id: "2",
                    prompt: 'Na última frase, a palavra "ela" se refere a:',
                    options: ["a professora", "a espuma", "Marina", "a montanha"],
                    answer: "C",
                    explanation:
                        '"Ela" é um pronome e está no lugar de um nome para não repetir. A professora pediu que Marina explicasse o que aconteceu, porque foi Marina quem fez o experimento. Para descobrir a quem o pronome se refere, troque-o pelos nomes e veja qual faz sentido.',
                },
                {
                    id: "3",
                    prompt: "Qual é o substantivo próprio do texto?",
                    options: ["Marina", "vulcão", "professora", "vinagre"],
                    answer: "A",
                    explanation:
                        "Substantivo próprio dá nome a um ser específico, como uma pessoa, uma cidade ou um país, e sempre começa com letra maiúscula. Vulcão, professora e vinagre são substantivos comuns, porque nomeiam qualquer ser daquele tipo.",
                },
                {
                    id: "4",
                    prompt: "Qual é o coletivo de peixes?",
                    options: ["alcateia", "enxame", "cardume", "rebanho"],
                    answer: "C",
                    explanation:
                        "Coletivo é a palavra que, no singular, indica um grupo de seres da mesma espécie. Cardume é um grupo de peixes. Alcateia é de lobos, enxame é de abelhas e rebanho é de bois, ovelhas ou cabras.",
                },
                {
                    id: "5",
                    prompt: "Qual palavra tem 4 sílabas?",
                    options: ["sapato", "casa", "pé", "borboleta"],
                    answer: "D",
                    explanation:
                        "Separando: bor-bo-le-ta tem 4 sílabas. Sa-pa-to tem 3, ca-sa tem 2 e pé tem 1. Dica: bata palmas a cada pedaço falado da palavra para contar as sílabas.",
                },
                {
                    id: "6",
                    prompt: 'Qual é o antônimo de "generoso"?',
                    options: ["bondoso", "egoísta", "feliz", "educado"],
                    answer: "B",
                    explanation:
                        "Antônimo é a palavra de sentido oposto. Generoso é quem gosta de dividir e ajudar; egoísta é quem pensa só em si. Bondoso tem sentido parecido com generoso, então é sinônimo, não antônimo.",
                },
                {
                    id: "7",
                    prompt: "Numa tirinha, o balão com contorno em forma de nuvem, ligado por bolinhas ao personagem, geralmente indica:",
                    options: ["pensamento", "grito", "cochicho", "fala normal"],
                    answer: "A",
                    explanation:
                        "Nas HQs e tirinhas, o formato do balão muda o sentido: o balão de nuvem indica o que o personagem pensa, o de contorno em zigue-zague indica grito, o de linha tracejada indica cochicho e o balão comum indica fala normal.",
                },
                {
                    id: "8",
                    prompt: "Qual sinal de pontuação costuma indicar o início da fala de um personagem num diálogo?",
                    options: ["vírgula", "ponto final", "travessão", "parênteses"],
                    answer: "C",
                    explanation:
                        "Nos diálogos, cada fala de personagem começa numa nova linha com travessão (—). Muitas vezes antes vem um verbo como disse ou perguntou, seguido de dois-pontos.",
                },
            ],
        },
    ],
};
