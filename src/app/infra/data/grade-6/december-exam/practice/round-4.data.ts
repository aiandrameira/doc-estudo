import { TpSubject } from "@domain/enums";
import type { PracticeRoundDto } from "@domain/schemas";

export const PRACTICE_ROUND_4: PracticeRoundDto = {
    id: "round-4",
    title: "Rodada 4",
    isNew: false,
    sets: [
        {
            id: "round-4-science",
            title: "Ciências",
            subject: TpSubject.Science,
            isReinforcement: true,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Qual estrutura das células das plantas é responsável pela fotossíntese?",
                    options: ["núcleo", "cloroplasto", "membrana plasmática", "citoplasma"],
                    answer: "B",
                    explanation:
                        "Os cloroplastos têm clorofila, o pigmento verde que capta a luz do Sol. Com essa energia, a planta transforma gás carbônico e água em alimento. É por isso que as folhas são verdes.",
                },
                {
                    id: "2",
                    prompt: "O coração é um exemplo de:",
                    options: ["célula", "tecido", "órgão", "sistema"],
                    answer: "C",
                    explanation:
                        "O coração é formado por vários tecidos (muscular, nervoso e outros) trabalhando juntos, por isso é um órgão. Junto com os vasos sanguíneos, ele forma o sistema cardiovascular.",
                },
                {
                    id: "3",
                    prompt: "Ao misturar água e areia e mexer, o que se observa depois de um tempo?",
                    options: ["Duas partes visíveis: a mistura é heterogênea", "Uma única parte: a mistura é homogênea", "A areia desaparece", "Forma-se uma substância nova"],
                    answer: "A",
                    explanation:
                        "A areia não se dissolve na água e vai para o fundo, então dá para ver duas fases. Por isso a mistura é heterogênea. Não se forma substância nova: a areia continua sendo areia.",
                },
                {
                    id: "4",
                    prompt: "Quando a água ferve, as bolhas que se formam dentro dela são de:",
                    options: ["ar", "vapor de água", "oxigênio puro", "gás carbônico"],
                    answer: "B",
                    explanation:
                        "Na fervura, parte da água líquida vira vapor dentro da panela e sobe em forma de bolhas. Isso é a ebulição, um tipo de vaporização. A água pura ao nível do mar ferve a 100 °C.",
                },
                {
                    id: "5",
                    prompt: "Qual mudança de estado acontece quando a manteiga derrete na frigideira quente?",
                    options: ["solidificação", "condensação", "fusão", "vaporização"],
                    answer: "C",
                    explanation:
                        "A manteiga passa do estado sólido para o líquido ao receber calor: isso é a fusão. Se a colocarmos de volta na geladeira, ela endurece de novo (solidificação). Por isso é uma transformação física.",
                },
                {
                    id: "6",
                    prompt: "Uma maçã cortada que fica escura depois de um tempo passou por uma transformação:",
                    options: ["física", "química", "de estado físico", "magnética"],
                    answer: "B",
                    explanation:
                        "A parte cortada da maçã reage com o oxigênio do ar e forma substâncias novas, de cor escura. A mudança de cor é um sinal de transformação química. Não dá para a maçã voltar à cor original.",
                },
                {
                    id: "7",
                    prompt: "Qual destes materiais é atraído por um ímã?",
                    options: ["plástico", "madeira", "vidro", "ferro"],
                    answer: "D",
                    explanation:
                        "O ímã atrai alguns metais, como ferro, níquel e cobalto. Plástico, madeira e vidro não são atraídos. Por isso a imantação serve para separar ferro de outros materiais.",
                },
                {
                    id: "8",
                    prompt: "A crosta terrestre é:",
                    options: ["a camada mais fina e externa, onde vivemos", "a camada central e mais quente", "uma camada de gases", "uma camada só de água"],
                    answer: "A",
                    explanation:
                        "A crosta é como a casca da Terra: é a camada mais fina, de rochas sólidas, e é sobre ela que vivemos. O núcleo é a parte central e mais quente. Os gases formam a atmosfera.",
                },
                {
                    id: "9",
                    prompt: "Na maioria das vezes, como se forma um fóssil?",
                    options: [
                        "Quando um raio atinge um animal",
                        "Quando o magma congela um animal vivo",
                        "Quando alguém enterra um osso no quintal",
                        "O ser vivo é coberto por sedimentos e, com muito tempo, seus restos ou marcas ficam preservados na rocha",
                    ],
                    answer: "D",
                    explanation:
                        "Quando um ser vivo morre e é coberto rapidamente por lama ou areia, suas partes duras (ossos, conchas) ou suas marcas podem se preservar. Ao longo de milhares de anos, esses sedimentos viram rocha sedimentar com o fóssil dentro.",
                },
                {
                    id: "10",
                    prompt: "Em qual parte do olho a imagem se forma?",
                    options: ["íris", "pupila", "retina", "córnea"],
                    answer: "C",
                    explanation:
                        "A retina fica no fundo do olho e funciona como uma tela: a luz forma a imagem ali, e o nervo óptico leva a informação até o cérebro. É o cérebro que interpreta o que estamos vendo.",
                },
                {
                    id: "11",
                    prompt: "Uma das funções do esqueleto humano é:",
                    options: ["digerir os alimentos", "sustentar o corpo e proteger órgãos, como o crânio protege o encéfalo", "bombear o sangue", "produzir a fala"],
                    answer: "B",
                    explanation:
                        "Os ossos dão sustentação e forma ao corpo e protegem órgãos importantes: o crânio protege o encéfalo, e as costelas protegem o coração e os pulmões. Junto com os músculos, eles também permitem os movimentos.",
                },
                {
                    id: "12",
                    prompt: 'Por que vemos o Sol "nascer" e "se pôr" todos os dias?',
                    options: ["Por causa da translação da Terra", "Porque o Sol gira em torno da Terra", "Por causa das nuvens", "Por causa da rotação da Terra"],
                    answer: "D",
                    explanation:
                        "O Sol fica parado em relação a nós. É a Terra que gira em torno de si mesma (rotação), e por isso o Sol parece se mover pelo céu de leste para oeste. A translação, a volta em torno do Sol, dura um ano.",
                },
            ],
        },
        {
            id: "round-4-geography",
            title: "Geografia",
            subject: TpSubject.Geography,
            isReinforcement: true,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Qual instrumento usa uma agulha imantada para indicar as direções?",
                    options: ["termômetro", "bússola", "régua", "relógio"],
                    answer: "B",
                    explanation:
                        "A bússola tem uma agulha imantada que aponta para o Norte. Ela é usada há séculos por navegadores e exploradores. Hoje, o GPS do celular também ajuda a se localizar.",
                },
                {
                    id: "2",
                    prompt: "Na rosa dos ventos, a direção oposta ao Nordeste é o:",
                    options: ["Noroeste", "Sudeste", "Sudoeste", "Sul"],
                    answer: "C",
                    explanation:
                        "Para achar a direção oposta, trocamos cada parte pelo seu contrário: Norte vira Sul e Leste vira Oeste. Então o oposto de Nordeste (Norte + Leste) é Sudoeste (Sul + Oeste).",
                },
                {
                    id: "3",
                    prompt: "Num mapa com escala 1:1.000.000, 5 cm representam:",
                    options: ["5 km", "50 km", "500 km", "500 m"],
                    answer: "B",
                    explanation:
                        "Cada 1 cm vale 1.000.000 cm. Então 5 cm valem 5.000.000 cm. Cortando 5 zeros para passar de cm para km: 50 km. Dica: na escala 1:1.000.000, cada centímetro vale 10 km.",
                },
                {
                    id: "4",
                    prompt: "O que é a legenda de um mapa?",
                    options: ["A explicação dos símbolos e cores usados no mapa", "O nome de quem fez o mapa", "A escala", "As coordenadas"],
                    answer: "A",
                    explanation:
                        "A legenda é como um dicionário do mapa: mostra o que cada cor, linha e símbolo representa. Sem ela, não saberíamos se uma linha é rio, estrada ou fronteira.",
                },
                {
                    id: "5",
                    prompt: "Para que servem as coordenadas geográficas (latitude e longitude)?",
                    options: ["Para medir a temperatura", "Para calcular a altitude", "Para prever o tempo", "Para localizar com precisão qualquer ponto da Terra"],
                    answer: "D",
                    explanation:
                        "Cruzando a latitude (norte ou sul do Equador) com a longitude (leste ou oeste de Greenwich), encontramos um ponto exato do planeta, como um endereço. É assim que o GPS funciona.",
                },
                {
                    id: "6",
                    prompt: "Qual destas é uma paisagem modificada pelo ser humano?",
                    options: ["mata fechada", "plantação de soja", "cachoeira", "geleira"],
                    answer: "B",
                    explanation:
                        "Uma plantação foi criada pelo trabalho humano: a vegetação original foi retirada e substituída por cultivo. Mata fechada, cachoeira e geleira são paisagens naturais, formadas sem a ação humana.",
                },
                {
                    id: "7",
                    prompt: 'Por que a Terra é chamada de "planeta água"?',
                    options: [
                        "Porque cerca de três quartos da sua superfície são cobertos por água",
                        "Porque chove todos os dias",
                        "Porque é azul por dentro",
                        "Porque só tem rios",
                    ],
                    answer: "A",
                    explanation:
                        "Cerca de 70% da superfície da Terra é coberta por água, principalmente pelos oceanos. Por isso, vista do espaço, ela parece azul. A maior parte dessa água é salgada; a água doce é bem menos.",
                },
                {
                    id: "8",
                    prompt: "Qual é a diferença entre um planalto e uma planície?",
                    options: [
                        "Não há diferença",
                        "A planície é sempre mais alta",
                        "O planalto é mais alto e nele predomina o desgaste; a planície é mais baixa e nela predomina o acúmulo de sedimentos",
                        "O planalto só existe no fundo do mar",
                    ],
                    answer: "C",
                    explanation:
                        "Os dois são relativamente planos. A diferença está na altura e no processo: no planalto, a chuva e o vento desgastam as rochas; na planície, os sedimentos trazidos de outros lugares se acumulam.",
                },
                {
                    id: "9",
                    prompt: "O lugar onde o Rio Amazonas deságua no Oceano Atlântico é a sua:",
                    options: ["nascente", "foz", "afluente", "margem"],
                    answer: "B",
                    explanation:
                        "A foz é o ponto final do rio, onde ele deságua no mar, num lago ou em outro rio. A nascente é onde ele começa. O Amazonas nasce nos Andes, no Peru, e deságua no Atlântico, no norte do Brasil.",
                },
                {
                    id: "10",
                    prompt: "Como é o clima na maior parte da Amazônia?",
                    options: ["frio e seco", "semiárido", "com neve no inverno", "quente e úmido, com muitas chuvas"],
                    answer: "D",
                    explanation:
                        "A Amazônia fica perto da Linha do Equador, por isso faz calor o ano todo e chove muito. Esse clima é chamado de equatorial e ajuda a manter a floresta densa.",
                },
                {
                    id: "11",
                    prompt: "Uma fábrica de automóveis pertence a qual setor da economia?",
                    options: ["primário", "terciário", "secundário", "extrativista"],
                    answer: "C",
                    explanation:
                        "O setor secundário é a indústria, que transforma matérias-primas (como aço e borracha) em produtos (como carros). O primário obtém esses recursos da natureza, e o terciário vende e presta serviços.",
                },
                {
                    id: "12",
                    prompt: "Quando é verão no Hemisfério Sul, no Hemisfério Norte é:",
                    options: ["verão", "inverno", "primavera", "outono"],
                    answer: "B",
                    explanation:
                        "Por causa da inclinação do eixo da Terra, os hemisférios recebem luz solar de forma diferente ao longo do ano. Quando o Sul recebe mais luz (verão), o Norte recebe menos (inverno). As estações são opostas.",
                },
            ],
        },
        {
            id: "round-4-history",
            title: "História",
            subject: TpSubject.History,
            isReinforcement: true,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "No nosso calendário, o ano 1 d.C. marca:",
                    options: ["a criação do mundo", "o início da contagem dos anos depois do nascimento de Cristo", "o fim da Pré-História", "a fundação de Roma"],
                    answer: "B",
                    explanation:
                        "O calendário que usamos (cristão ou gregoriano) conta os anos a partir do nascimento de Jesus Cristo. Os anos depois disso são d.C. e os anteriores são a.C. Outros povos usam calendários diferentes.",
                },
                {
                    id: "2",
                    prompt: "O ano de 1888, quando foi assinada a Lei Áurea, pertence a qual século?",
                    options: ["XVIII", "XX", "XIX", "XVII"],
                    answer: "C",
                    explanation:
                        "1888 não termina em 00, então pegamos os dois primeiros algarismos (18) e somamos 1: 18 + 1 = 19, século XIX. A Lei Áurea aboliu a escravidão no Brasil.",
                },
                {
                    id: "3",
                    prompt: "Um diário escrito à mão por uma pessoa que viveu os fatos é uma fonte histórica:",
                    options: ["escrita", "oral", "material", "visual"],
                    answer: "A",
                    explanation:
                        "Fontes escritas são documentos com texto: diários, cartas, jornais, leis. Fontes orais são relatos falados, fontes materiais são objetos e construções, e fontes visuais são fotos, pinturas e filmes.",
                },
                {
                    id: "4",
                    prompt: "Por que o domínio do fogo foi importante para os primeiros grupos humanos?",
                    options: [
                        "Porque servia para escrever",
                        "Porque criou a agricultura",
                        "Porque permitia aquecer, cozinhar os alimentos e afastar animais",
                        "Porque era usado como moeda",
                    ],
                    answer: "C",
                    explanation:
                        "Com o fogo, os grupos se aqueciam no frio, iluminavam as cavernas, cozinhavam os alimentos (mais fáceis de digerir) e se protegiam de animais. Foi uma das grandes conquistas do Paleolítico.",
                },
                {
                    id: "5",
                    prompt: "Para que a escrita foi criada, principalmente?",
                    options: ["Para enfeitar paredes", "Para registrar o comércio, as colheitas, os impostos e as leis", "Para jogar", "Para compor músicas"],
                    answer: "B",
                    explanation:
                        "Com as cidades crescendo, ficou difícil lembrar de tudo de cabeça. Os povos da Mesopotâmia criaram a escrita para anotar trocas, quantidades de grãos e animais, impostos e leis. A invenção da escrita marca o fim da Pré-História.",
                },
                {
                    id: "6",
                    prompt: "Por que os egípcios mumificavam os mortos?",
                    options: [
                        "Para que o corpo virasse pedra",
                        "Porque o Nilo exigia",
                        "Para deixar o corpo mais leve",
                        "Porque acreditavam que o corpo seria necessário na vida após a morte",
                    ],
                    answer: "D",
                    explanation:
                        "Os egípcios acreditavam numa vida depois da morte e achavam que a alma precisaria do corpo conservado. Por isso faziam a mumificação, retirando órgãos e enfaixando o corpo. Junto iam objetos e alimentos.",
                },
                {
                    id: "7",
                    prompt: 'A palavra "democracia" vem do grego e significa:',
                    options: ["governo de um só", "governo do povo", "governo dos ricos", "governo dos deuses"],
                    answer: "B",
                    explanation:
                        '"Demos" quer dizer povo e "kratos" quer dizer poder ou governo. A democracia surgiu em Atenas, mas lá só os cidadãos (homens adultos filhos de atenienses) participavam.',
                },
                {
                    id: "8",
                    prompt: "O Coliseu, em Roma, era usado principalmente para:",
                    options: ["espetáculos públicos, como lutas de gladiadores", "cerimônias religiosas cristãs", "aulas para crianças", "guardar navios"],
                    answer: "A",
                    explanation:
                        'O Coliseu era um grande anfiteatro onde aconteciam lutas de gladiadores, caçadas de animais e outros espetáculos para milhares de pessoas. A política do "pão e circo" usava esses eventos para agradar o povo.',
                },
                {
                    id: "9",
                    prompt: "Na sociedade feudal, o servo tinha que:",
                    options: ["governar o reino", "ser padre", "trabalhar nas terras do senhor e entregar parte da produção", "viajar como comerciante"],
                    answer: "C",
                    explanation:
                        "O servo vivia no feudo e não podia sair dele. Em troca de proteção e de um pedaço de terra, trabalhava nas terras do senhor e pagava tributos com parte do que produzia.",
                },
                {
                    id: "10",
                    prompt: "Quando os portugueses chegaram, em 1500, grande parte dos povos indígenas do litoral brasileiro pertencia ao grupo:",
                    options: ["Tupi", "Inca", "Asteca", "Maia"],
                    answer: "A",
                    explanation:
                        "Os povos do tronco Tupi, como os Tupinambá, ocupavam grande parte do litoral. Muitas palavras do português vêm do tupi, como pipoca, jabuticaba e Ipiranga. Incas, astecas e maias viviam em outras partes da América.",
                },
            ],
        },
        {
            id: "round-4-math",
            title: "Matemática",
            subject: TpSubject.Math,
            isReinforcement: false,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Quanto é 100 − 4 × 5²?",
                    options: ["0", "2.400", "480", "96"],
                    answer: "A",
                    explanation:
                        "Primeiro a potência: 5² = 5 × 5 = 25. Depois a multiplicação: 4 × 25 = 100. Por fim a subtração: 100 − 100 = 0. A ordem certa é potência, depois × e ÷, depois + e −.",
                },
                {
                    id: "2",
                    prompt: "Duas lâmpadas piscam: uma a cada 4 segundos e outra a cada 6 segundos. Se piscaram juntas agora, daqui a quantos segundos piscarão juntas de novo?",
                    options: ["24", "10", "12", "2"],
                    answer: "C",
                    explanation:
                        'É um problema de MMC. Múltiplos de 4: 4, 8, 12...; múltiplos de 6: 6, 12... O primeiro em comum é 12. Quando a pergunta é "quando acontecem juntos de novo", geralmente é MMC.',
                },
                {
                    id: "3",
                    prompt: "Quero dividir 18 balas e 24 pirulitos em saquinhos iguais, sem sobrar nada, fazendo o maior número possível de saquinhos. Quantos saquinhos dá para fazer?",
                    options: ["3", "6", "12", "72"],
                    answer: "B",
                    explanation:
                        'É um problema de MDC: o maior número que divide 18 e 24 ao mesmo tempo é 6. Cada saquinho terá 3 balas e 4 pirulitos. Quando a pergunta é "dividir em partes iguais, o maior possível", geralmente é MDC.',
                },
                {
                    id: "4",
                    prompt: "Quanto é 1/3 + 1/6?",
                    options: ["2/9", "2/6", "1/9", "1/2"],
                    answer: "D",
                    explanation:
                        "Os denominadores são diferentes, então transformamos 1/3 em sextos: 1/3 = 2/6. Agora 2/6 + 1/6 = 3/6, que simplificado é 1/2. Nunca some os denominadores: 2/9 está errado.",
                },
                {
                    id: "5",
                    prompt: "Qual é o resultado de 12,5 + 7,75?",
                    options: ["19,30", "20,25", "19,125", "20,80"],
                    answer: "B",
                    explanation:
                        "Para somar decimais, alinhamos as vírgulas e completamos com zero: 12,50 + 7,75. Somando: 50 + 75 = 125 centésimos (vai 1), e 12 + 7 + 1 = 20. Resultado: 20,25.",
                },
                {
                    id: "6",
                    prompt: "Uma garrafa tem 2 litros de suco. Quantos copos de 250 mL dá para encher?",
                    options: ["4", "6", "8", "10"],
                    answer: "C",
                    explanation:
                        "Primeiro passamos tudo para a mesma unidade: 2 litros = 2.000 mL. Depois dividimos: 2.000 ÷ 250 = 8 copos. Dica: 250 mL é um quarto de litro, então cada litro enche 4 copos.",
                },
                {
                    id: "7",
                    prompt: "Um ângulo reto mede:",
                    options: ["90°", "45°", "180°", "360°"],
                    answer: "A",
                    explanation:
                        "O ângulo reto mede 90°, como o canto de uma folha de papel ou de um quadrado. Menor que 90° é agudo, entre 90° e 180° é obtuso, 180° é o ângulo raso e 360° é uma volta completa.",
                },
                {
                    id: "8",
                    prompt: "Numa caixa há 3 bolas vermelhas e 7 azuis. Tirando uma bola sem olhar, qual é a chance de sair vermelha?",
                    options: ["3/7", "7/10", "1/3", "3/10"],
                    answer: "D",
                    explanation:
                        "A chance é casos favoráveis sobre casos possíveis. São 3 vermelhas (favoráveis) num total de 3 + 7 = 10 bolas, então 3/10. A fração 3/7 compara vermelhas com azuis, e não com o total.",
                },
            ],
        },
        {
            id: "round-4-portuguese",
            title: "Português",
            subject: TpSubject.Portuguese,
            isReinforcement: false,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Que gênero textual é esse texto?",
                    options: ["notícia", "fábula", "receita", "carta"],
                    answer: "B",
                    explanation:
                        'É uma fábula: tem um animal que age como pessoa (a raposa fala e pensa) e transmite um ensinamento. Muitas começam com "Era uma vez". Esta é uma fábula antiga, atribuída a Esopo.',
                    passage: {
                        text: "Era uma vez uma raposa que viu um cacho de uvas maduras no alto de uma parreira. Pulou várias vezes, mas não conseguiu alcançá-las. Então foi embora dizendo: — Essas uvas estão verdes mesmo!",
                        range: "questões 1 a 4",
                    },
                },
                {
                    id: "2",
                    prompt: "Por que a raposa disse que as uvas estavam verdes?",
                    options: ["Porque não gostava de uvas", "Porque as uvas estavam mesmo verdes", "Para disfarçar que não conseguiu alcançá-las", "Porque estava com pressa"],
                    answer: "C",
                    explanation:
                        "O texto diz que as uvas estavam maduras. A raposa só falou que estavam verdes depois de falhar. Ela inventou uma desculpa para não admitir que não conseguiu, e isso é uma informação implícita que descobrimos juntando as pistas.",
                },
                {
                    id: "3",
                    prompt: "Qual moral combina com essa história?",
                    options: ["Quem não consegue algo às vezes finge que nem queria", "Devagar se vai ao longe", "A união faz a força", "Quem espera sempre alcança"],
                    answer: "A",
                    explanation:
                        'A raposa queria as uvas, não conseguiu e passou a desprezá-las. A moral critica quem desdenha daquilo que não pôde ter. As outras morais são de outras fábulas, como "A lebre e a tartaruga".',
                },
                {
                    id: "4",
                    prompt: 'Na frase "Pulou várias vezes", qual palavra é o verbo?',
                    options: ["várias", "vezes", "pulou", "não há verbo"],
                    answer: "C",
                    explanation:
                        'Verbo é a palavra que indica ação, estado ou fenômeno da natureza. "Pulou" é a ação feita pela raposa, no passado. "Vezes" é substantivo e "várias" acompanha esse substantivo.',
                },
                {
                    id: "5",
                    prompt: "Qual palavra está escrita corretamente?",
                    options: ["excessão", "exceção", "esseção", "execção"],
                    answer: "B",
                    explanation:
                        'A grafia correta é exceção, com xc e ç. É uma palavra que costuma gerar dúvida, então vale memorizar. Ela vem de "exceto", que também se escreve com xc.',
                },
                {
                    id: "6",
                    prompt: 'Qual é o aumentativo de "casa"?',
                    options: ["casinha", "casebre", "casarão", "casal"],
                    answer: "C",
                    explanation:
                        "O aumentativo indica algo grande: casarão. Casinha é o diminutivo, casebre é uma casa pobre e pequena, e casal é outra palavra (duas pessoas), não tem relação de tamanho com casa.",
                },
                {
                    id: "7",
                    prompt: 'Em "O menino comeu duas maçãs", a palavra "duas" é um:',
                    options: ["numeral", "artigo", "adjetivo", "verbo"],
                    answer: "A",
                    explanation:
                        'Numeral é a palavra que indica quantidade ou ordem: um, dois, primeiro, segundo, dobro. "Duas" diz quantas maçãs o menino comeu. O artigo da frase é "o".',
                },
                {
                    id: "8",
                    prompt: 'Qual é o feminino de "ator"?',
                    options: ["atora", "atoresa", "atríssima", "atriz"],
                    answer: "D",
                    explanation:
                        "Alguns substantivos fazem o feminino de forma especial: ator, atriz; imperador, imperatriz. Outros mudam completamente, como homem e mulher, ou boi e vaca.",
                },
            ],
        },
    ],
};
