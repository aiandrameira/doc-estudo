import { TpSubject } from "@domain/enums";
import type { PracticeRoundDto } from "@domain/schemas";

export const PRACTICE_ROUND_1: PracticeRoundDto = {
    id: "round-1",
    title: "Rodada 1",
    isNew: false,
    sets: [
        {
            id: "round-1-science",
            title: "Ciências",
            subject: TpSubject.Science,
            isReinforcement: true,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Qual parte da célula controla a entrada e a saída de substâncias?",
                    options: ["núcleo", "membrana plasmática", "citoplasma", "parede de tijolos"],
                    answer: "B",
                    explanation:
                        "A membrana plasmática envolve a célula como uma película e escolhe o que entra e o que sai, como alimento e água. O núcleo guarda o material genético e comanda a célula, e o citoplasma é o líquido onde ficam as estruturas internas.",
                },
                {
                    id: "2",
                    prompt: "Um conjunto de células parecidas que realizam a mesma função forma um:",
                    options: ["órgão", "sistema", "tecido", "organismo"],
                    answer: "C",
                    explanation:
                        "Células iguais trabalhando juntas formam um tecido, como o tecido muscular. Vários tecidos formam um órgão (o coração), órgãos formam um sistema (o cardiovascular) e os sistemas juntos formam o organismo. A ordem é: célula, tecido, órgão, sistema, organismo.",
                },
                {
                    id: "3",
                    prompt: "Qual destas misturas é homogênea?",
                    options: ["água e areia", "água e óleo", "feijão e arroz", "água com açúcar totalmente dissolvido"],
                    answer: "D",
                    explanation:
                        "Mistura homogênea tem uma única fase: olhando, não dá para ver os componentes separados. Quando o açúcar se dissolve, a água parece uma coisa só. Nas outras opções dá para ver duas partes diferentes, então são heterogêneas.",
                },
                {
                    id: "4",
                    prompt: "Para separar limalha de ferro misturada com areia, o melhor método é:",
                    options: ["filtração", "evaporação", "decantação", "imantação"],
                    answer: "D",
                    explanation:
                        "Na imantação, passamos um ímã sobre a mistura: ele atrai o ferro e a areia fica. Esse método só funciona quando um dos materiais é atraído pelo ímã, como o ferro.",
                },
                {
                    id: "5",
                    prompt: "Que método separa água e areia deixando a mistura parada até a areia ir para o fundo?",
                    options: ["decantação", "destilação", "imantação", "catação"],
                    answer: "A",
                    explanation:
                        "Na decantação, a mistura fica em repouso e o material mais pesado (a areia) se deposita no fundo pela gravidade. Depois, a água de cima é despejada com cuidado. É o que acontece quando a água barrenta fica parada num copo.",
                },
                {
                    id: "6",
                    prompt: "As gotinhas que aparecem do lado de fora de um copo com água gelada se formam por:",
                    options: ["fusão", "condensação", "solidificação", "evaporação"],
                    answer: "B",
                    explanation:
                        "O ar tem vapor de água invisível. Quando esse vapor encosta no copo gelado, ele esfria e volta ao estado líquido, formando gotinhas. A passagem de gasoso para líquido se chama condensação. A água não atravessou o vidro.",
                },
                {
                    id: "7",
                    prompt: "Qual destas situações é uma transformação química?",
                    options: ["água fervendo", "papel sendo dobrado", "bolo assando, mudando de cor e de cheiro", "gelo derretendo"],
                    answer: "C",
                    explanation:
                        "Na transformação química surge uma substância nova, e não dá para voltar ao que era antes: depois de assado, o bolo não vira massa crua de novo. Sinais comuns são mudança de cor, cheiro, liberação de gás e calor. As outras opções só mudam a forma ou o estado físico.",
                },
                {
                    id: "8",
                    prompt: "Qual é a camada mais interna da Terra?",
                    options: ["núcleo", "crosta", "manto", "atmosfera"],
                    answer: "A",
                    explanation:
                        "De fora para dentro, a Terra tem crosta (onde vivemos), manto (rocha quente e pastosa) e núcleo (no centro, a parte mais quente). A atmosfera é a camada de ar em volta do planeta, não fica dentro dele.",
                },
                {
                    id: "9",
                    prompt: "Rochas formadas pelo acúmulo e pela compactação de areia, pedacinhos de outras rochas e restos de seres vivos são chamadas de:",
                    options: ["magmáticas", "metamórficas", "sedimentares", "vulcânicas"],
                    answer: "C",
                    explanation:
                        "Sedimentos são pedacinhos que se acumulam em camadas, por exemplo no fundo de rios e mares. Com o tempo e o peso das camadas de cima, eles são compactados e viram rocha sedimentar. É nelas que encontramos a maioria dos fósseis.",
                },
                {
                    id: "10",
                    prompt: "O mármore se forma quando o calcário sofre muito calor e pressão sem derreter. Ele é uma rocha:",
                    options: ["sedimentar", "magmática", "vulcânica", "metamórfica"],
                    answer: "D",
                    explanation:
                        "Metamórfica quer dizer que mudou de forma. Uma rocha que já existia (o calcário) é transformada pelo calor e pela pressão dentro da Terra, sem derreter, e vira outra rocha (o mármore). Se derretesse e esfriasse, seria magmática.",
                },
                {
                    id: "11",
                    prompt: "Qual parte do sistema nervoso fica dentro da coluna e leva as mensagens entre o encéfalo e o resto do corpo?",
                    options: ["cerebelo", "medula espinal", "retina", "tendão"],
                    answer: "B",
                    explanation:
                        "A medula espinal passa por dentro da coluna vertebral e funciona como uma estrada de mensagens entre o encéfalo e os nervos do corpo. Junto com o encéfalo, ela forma o sistema nervoso central. A retina fica no olho, e o tendão liga músculo a osso.",
                },
                {
                    id: "12",
                    prompt: "Para corrigir a miopia, os óculos usam lentes:",
                    options: ["divergentes", "convergentes", "coloridas", "sem grau"],
                    answer: "A",
                    explanation:
                        "Na miopia, a imagem se forma antes da retina e quem tem miopia enxerga mal de longe. As lentes divergentes espalham um pouco a luz e levam a imagem para o lugar certo, na retina. Já a hipermetropia (dificuldade de ver de perto) é corrigida com lentes convergentes.",
                },
            ],
        },
        {
            id: "round-1-geography",
            title: "Geografia",
            subject: TpSubject.Geography,
            isReinforcement: true,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Uma pessoa de frente para o Norte tem o Leste:",
                    options: ["à sua esquerda", "à sua direita", "atrás dela", "à sua frente"],
                    answer: "B",
                    explanation:
                        "De frente para o Norte, o Sul fica atrás, o Leste à direita e o Oeste à esquerda. Dica: abra os braços com o braço direito apontando para onde o Sol nasce (Leste): você estará de frente para o Norte.",
                },
                {
                    id: "2",
                    prompt: "Qual ponto colateral fica entre o Sul e o Leste?",
                    options: ["Sudoeste", "Nordeste", "Sudeste", "Noroeste"],
                    answer: "C",
                    explanation:
                        "Os pontos colaterais juntam os nomes dos cardeais vizinhos, sempre começando por Norte ou Sul. Entre Sul e Leste fica o Sudeste (SE). Os outros são Nordeste (N e L), Noroeste (N e O) e Sudoeste (S e O).",
                },
                {
                    id: "3",
                    prompt: "Num mapa com escala 1:200.000, 3 cm no mapa representam quanto na realidade?",
                    options: ["6 km", "60 km", "600 m", "3 km"],
                    answer: "A",
                    explanation:
                        "Cada 1 cm no mapa vale 200.000 cm na realidade. Então 3 cm valem 3 × 200.000 = 600.000 cm. Para transformar em km, cortamos 5 zeros: 600.000 cm = 6 km.",
                },
                {
                    id: "4",
                    prompt: "Qual elemento do mapa mostra quantas vezes o espaço real foi reduzido?",
                    options: ["legenda", "título", "escala", "rosa dos ventos"],
                    answer: "C",
                    explanation:
                        "A escala mostra a relação entre a medida no mapa e a medida real. A legenda explica os símbolos e cores, o título diz o assunto do mapa e a rosa dos ventos mostra as direções.",
                },
                {
                    id: "5",
                    prompt: "A latitude indica a distância de um lugar em relação:",
                    options: ["ao Meridiano de Greenwich", "à Linha do Equador", "ao Polo Norte apenas", "ao Sol"],
                    answer: "B",
                    explanation:
                        "A latitude mede o quanto um lugar está ao norte ou ao sul do Equador, e vai de 0° a 90°. Já a longitude mede o quanto está a leste ou a oeste do Meridiano de Greenwich. Dica: latitude é para cima e para baixo; longitude é para os lados.",
                },
                {
                    id: "6",
                    prompt: "A maior parte do território brasileiro fica em quais hemisférios?",
                    options: ["Norte e Oriental", "Sul e Oriental", "Norte e Ocidental", "Sul e Ocidental"],
                    answer: "D",
                    explanation:
                        "A Linha do Equador passa pelo norte do Brasil, deixando a maior parte do país no Hemisfério Sul. E todo o Brasil fica a oeste do Meridiano de Greenwich, ou seja, no Hemisfério Ocidental.",
                },
                {
                    id: "7",
                    prompt: "Uma área alta, com a parte de cima relativamente plana e onde o desgaste (erosão) é maior que o acúmulo de sedimentos, é um:",
                    options: ["planalto", "planície", "depressão", "vale"],
                    answer: "A",
                    explanation:
                        "O planalto é elevado e plano em cima, e nele as rochas são desgastadas pela chuva e pelo vento. Na planície, que é baixa e plana, acontece o contrário: os sedimentos se acumulam. A depressão é uma área mais baixa que as terras ao redor.",
                },
                {
                    id: "8",
                    prompt: "O lugar onde um rio começa é chamado de:",
                    options: ["foz", "afluente", "delta", "nascente"],
                    answer: "D",
                    explanation:
                        "A nascente é onde o rio começa, geralmente em lugares mais altos. A foz é onde ele termina, desaguando no mar, num lago ou em outro rio. Afluente é um rio menor que deságua num rio maior.",
                },
                {
                    id: "9",
                    prompt: 'A frase "Em Manaus faz calor e chove muito durante quase todo o ano" fala de:',
                    options: ["tempo", "relevo", "clima", "vegetação"],
                    answer: "C",
                    explanation:
                        'Clima é o comportamento da atmosfera observado durante muitos anos em um lugar. Tempo é como a atmosfera está num momento (hoje está chovendo). A expressão "durante quase todo o ano" mostra que a frase fala de clima.',
                },
                {
                    id: "10",
                    prompt: "Qual bioma brasileiro é uma das maiores planícies alagáveis do mundo?",
                    options: ["Pantanal", "Pampa", "Cerrado", "Caatinga"],
                    answer: "A",
                    explanation:
                        "O Pantanal fica principalmente em Mato Grosso e Mato Grosso do Sul. Na época das chuvas, grande parte dele fica coberta de água, o que favorece muitos peixes, aves e jacarés. O Pampa tem campos no Sul, o Cerrado tem árvores de tronco torto e a Caatinga é seca.",
                },
                {
                    id: "11",
                    prompt: "Uma fábrica de roupas faz parte de qual setor da economia?",
                    options: ["terciário", "primário", "secundário", "extrativista"],
                    answer: "C",
                    explanation:
                        "O setor secundário é a indústria, que transforma matérias-primas em produtos, como o algodão em roupas. O primário tira recursos da natureza (agricultura, pecuária, extrativismo), e o terciário é o comércio e os serviços.",
                },
                {
                    id: "12",
                    prompt: "Por que é verão no Brasil em dezembro, enquanto é inverno na Europa?",
                    options: [
                        "Porque só o Brasil fica perto do Sol em dezembro",
                        "Porque o eixo da Terra é inclinado e, em dezembro, o Hemisfério Sul recebe mais luz do Sol",
                        "Por causa do movimento de rotação",
                        "Por causa das fases da Lua",
                    ],
                    answer: "B",
                    explanation:
                        "Durante a translação, o eixo inclinado da Terra faz um hemisfério ficar mais voltado para o Sol do que o outro. Em dezembro é o Hemisfério Sul (onde fica o Brasil): verão aqui e inverno no Norte (Europa). Em junho acontece o contrário.",
                },
            ],
        },
        {
            id: "round-1-history",
            title: "História",
            subject: TpSubject.History,
            isReinforcement: true,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "O ano de 1822, quando aconteceu a Independência do Brasil, pertence a qual século?",
                    options: ["XVIII", "XIX", "XX", "XXI"],
                    answer: "B",
                    explanation:
                        "1822 não termina em 00, então pegamos os dois primeiros algarismos (18) e somamos 1: 18 + 1 = 19, ou seja, século XIX. O século XIX vai de 1801 a 1900.",
                },
                {
                    id: "2",
                    prompt: "O ano 2000 pertence a qual século?",
                    options: ["XX", "XXI", "XIX", "II"],
                    answer: "A",
                    explanation:
                        "Anos terminados em 00 são o último ano do século. Para eles, basta usar os primeiros algarismos: 20, ou seja, século XX. O século XXI só começou em 2001.",
                },
                {
                    id: "3",
                    prompt: "Uma carta antiga, uma ferramenta de pedra e uma história contada pelos avós são exemplos de:",
                    options: ["lendas", "leis", "fontes históricas", "mitos"],
                    answer: "C",
                    explanation:
                        "Fonte histórica é qualquer vestígio que ajuda a conhecer o passado. Pode ser escrita (carta, jornal), material (ferramenta, roupa), visual (foto, pintura) ou oral (relatos contados pelas pessoas).",
                },
                {
                    id: "4",
                    prompt: "No Neolítico, o que permitiu que muitos grupos humanos deixassem de ser nômades?",
                    options: ["a invenção da escrita", "a agricultura e a criação de animais", "a construção de pirâmides", "o uso de moedas"],
                    answer: "B",
                    explanation:
                        "Quando aprenderam a plantar e a criar animais, as pessoas passaram a produzir o próprio alimento. Por isso não precisavam mais mudar de lugar atrás de comida e começaram a viver em aldeias fixas, ou seja, ficaram sedentárias.",
                },
                {
                    id: "5",
                    prompt: "Os hieróglifos eram a escrita de qual povo?",
                    options: ["mesopotâmios", "gregos", "egípcios", "romanos"],
                    answer: "C",
                    explanation:
                        "Os hieróglifos eram uma escrita com desenhos e símbolos usada no Egito Antigo, em templos, túmulos e papiros. Os mesopotâmios usavam a escrita cuneiforme, feita com marcas em forma de cunha em placas de argila.",
                },
                {
                    id: "6",
                    prompt: "Por que o rio Nilo era tão importante para os egípcios?",
                    options: ["Suas cheias deixavam a terra fértil para plantar", "Era usado apenas para pescar", "Separava o Egito da Grécia", "Tinha ouro em suas águas"],
                    answer: "A",
                    explanation:
                        "Todo ano o Nilo transbordava e, quando as águas baixavam, deixavam nas margens uma lama rica em nutrientes, ótima para a agricultura. Em volta havia deserto. Por isso se diz que o Egito era uma dádiva do Nilo.",
                },
                {
                    id: "7",
                    prompt: "Os fenícios ficaram conhecidos por:",
                    options: ["construir as pirâmides", "criar a democracia", "fundar Roma", "serem navegadores e comerciantes e criarem um alfabeto"],
                    answer: "D",
                    explanation:
                        "Os fenícios viviam no litoral do Mar Mediterrâneo e se destacaram no comércio pelo mar. Para registrar seus negócios, criaram um alfabeto simples, que deu origem ao alfabeto grego e, depois, ao que usamos hoje.",
                },
                {
                    id: "8",
                    prompt: "Na democracia de Atenas, quem tinha direito de participar das decisões?",
                    options: ["apenas homens adultos nascidos em Atenas, filhos de atenienses", "todos os moradores da cidade", "mulheres e escravizados", "apenas o rei"],
                    answer: "A",
                    explanation:
                        "Só os cidadãos podiam votar e participar das assembleias, e cidadão era o homem adulto, filho de pais atenienses. Mulheres, estrangeiros e escravizados ficavam de fora. Por isso a democracia ateniense era bem diferente da atual.",
                },
                {
                    id: "9",
                    prompt: "Em Roma Antiga, os patrícios eram:",
                    options: ["os escravizados", "a camada mais rica, dona das terras", "os estrangeiros", "os soldados de outros povos"],
                    answer: "B",
                    explanation:
                        "Os patrícios eram as famílias ricas e donas de terras, que controlavam o governo. Os plebeus eram a maioria da população (camponeses, artesãos, comerciantes) e lutaram por mais direitos. Havia também os escravizados, sem direitos.",
                },
                {
                    id: "10",
                    prompt: "Na sociedade feudal, qual era o principal papel do clero?",
                    options: ["cuidar da vida religiosa e rezar", "trabalhar na terra", "lutar nas guerras", "comerciar pelo mar"],
                    answer: "A",
                    explanation:
                        "A sociedade feudal era dividida em três grupos: o clero (padres e bispos), que rezava e cuidava da religião; a nobreza, que guerreava e era dona das terras; e os servos, que trabalhavam na terra. A Igreja tinha muito poder nessa época.",
                },
            ],
        },
        {
            id: "round-1-math",
            title: "Matemática",
            subject: TpSubject.Math,
            isReinforcement: false,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Qual é o resultado de (12 + 8) ÷ 4 × 3?",
                    options: ["15", "5", "60", "2"],
                    answer: "A",
                    explanation:
                        "Primeiro resolvemos o parêntese: 12 + 8 = 20. Depois, divisão e multiplicação são feitas da esquerda para a direita: 20 ÷ 4 = 5 e 5 × 3 = 15. Quem faz 4 × 3 antes erra e chega em 20 ÷ 12.",
                },
                {
                    id: "2",
                    prompt: "Qual é o MMC de 6 e 8?",
                    options: ["12", "48", "24", "2"],
                    answer: "C",
                    explanation:
                        "Listando os múltiplos: de 6 são 6, 12, 18, 24...; de 8 são 8, 16, 24... O primeiro que aparece nas duas listas é 24. O 48 também é múltiplo comum, mas não é o menor.",
                },
                {
                    id: "3",
                    prompt: "Simplificando 12/18 ao máximo, obtemos:",
                    options: ["6/9", "2/3", "4/6", "3/2"],
                    answer: "B",
                    explanation:
                        "O maior número que divide 12 e 18 é 6 (o MDC). Dividindo os dois por 6: 12 ÷ 6 = 2 e 18 ÷ 6 = 3, então 2/3. As frações 6/9 e 4/6 são equivalentes, mas ainda podem ser simplificadas.",
                },
                {
                    id: "4",
                    prompt: "Qual destas frações é a maior?",
                    options: ["2/3", "5/8", "1/2", "3/4"],
                    answer: "D",
                    explanation:
                        "Para comparar, escrevemos todas com o mesmo denominador, 24: 2/3 = 16/24, 5/8 = 15/24, 1/2 = 12/24 e 3/4 = 18/24. A que tem mais partes é 18/24, ou seja, 3/4.",
                },
                {
                    id: "5",
                    prompt: "Uma camiseta custa R$ 60,00 e está com 10% de desconto. Quanto ela passa a custar?",
                    options: ["R$ 50,00", "R$ 54,00", "R$ 6,00", "R$ 66,00"],
                    answer: "B",
                    explanation:
                        "10% é dividir por 10: 60 ÷ 10 = 6 reais de desconto. O preço final é 60 − 6 = 54 reais. Cuidado: R$ 6,00 é o valor do desconto, não o preço novo.",
                },
                {
                    id: "6",
                    prompt: "Quantos minutos há em 2 horas e meia?",
                    options: ["150", "250", "130", "90"],
                    answer: "A",
                    explanation:
                        "Cada hora tem 60 minutos, então 2 horas são 120 minutos. Meia hora são 30 minutos. Somando: 120 + 30 = 150 minutos. O erro comum é pensar que 2,5 horas são 250 minutos.",
                },
                {
                    id: "7",
                    prompt: "Um quadrado tem perímetro de 20 cm. Qual é a sua área?",
                    options: ["20 cm²", "100 cm²", "25 cm²", "16 cm²"],
                    answer: "C",
                    explanation:
                        "O quadrado tem 4 lados iguais, então cada lado mede 20 ÷ 4 = 5 cm. A área é lado × lado: 5 × 5 = 25 cm². Perímetro é a volta (soma dos lados); área é o espaço de dentro.",
                },
                {
                    id: "8",
                    prompt: "Quantas arestas tem um cubo?",
                    options: ["12", "6", "8", "4"],
                    answer: "A",
                    explanation:
                        "Arestas são as linhas onde duas faces se encontram. O cubo tem 4 arestas em cima, 4 embaixo e 4 nas laterais, total 12. Para não confundir: o cubo tem 6 faces, 8 vértices (pontas) e 12 arestas.",
                },
            ],
        },
        {
            id: "round-1-portuguese",
            title: "Português",
            subject: TpSubject.Portuguese,
            isReinforcement: false,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Por que João sorriu quando começou a chover?",
                    options: ["Porque gostava de tomar chuva", "Porque tinha levado o guarda-chuva", "Porque a chuva parou logo", "Porque estava dentro de casa"],
                    answer: "B",
                    explanation:
                        "O texto diz que ele tinha colocado o guarda-chuva na mochila logo cedo. A expressão 'desta vez, porém' mostra que, ao contrário do costume, ele não esqueceu. A resposta está escrita no próprio texto: é uma informação explícita.",
                    passage: {
                        text: "O João sempre esquecia o guarda-chuva. Naquela tarde, o céu escureceu de repente e uma chuva forte começou a cair. Desta vez, porém, ele sorriu: tinha colocado o guarda-chuva na mochila logo cedo.",
                        range: "questões 1 a 3",
                    },
                },
                {
                    id: "2",
                    prompt: 'No texto, a palavra "porém" indica uma ideia de:',
                    options: ["tempo", "lugar", "oposição", "soma"],
                    answer: "C",
                    explanation:
                        '"Porém" tem o mesmo sentido de "mas". Ele contrasta o hábito de João (sempre esquecia o guarda-chuva) com o que aconteceu naquele dia (ele lembrou). Palavras como mas, porém, contudo e entretanto indicam oposição.',
                },
                {
                    id: "3",
                    prompt: 'Em "uma chuva forte", a palavra "forte" é:',
                    options: ["adjetivo", "verbo", "substantivo", "pronome"],
                    answer: "A",
                    explanation:
                        '"Forte" dá uma característica ao substantivo "chuva", dizendo como ela era. Toda palavra que caracteriza um substantivo é adjetivo. Teste: dá para perguntar "chuva como?" e a resposta é "forte".',
                },
                {
                    id: "4",
                    prompt: 'Qual é o plural correto de "pão"?',
                    options: ["pãos", "pões", "pães", "pãoes"],
                    answer: "C",
                    explanation:
                        "Palavras terminadas em -ão podem fazer o plural de três jeitos: -ões (limão, limões), -ães (pão, pães) e -ãos (mão, mãos). Não existe regra única: o jeito é memorizar as mais comuns ou consultar o dicionário.",
                },
                {
                    id: "5",
                    prompt: "Qual palavra é paroxítona?",
                    options: ["mesa", "jacaré", "médico", "café"],
                    answer: "A",
                    explanation:
                        'Separando as sílabas: me-sa. A sílaba mais forte é "me", a penúltima, então é paroxítona. Ja-ca-ré e ca-fé são oxítonas (última sílaba forte) e mé-di-co é proparoxítona (antepenúltima sílaba forte).',
                },
                {
                    id: "6",
                    prompt: "Qual frase usa a linguagem formal?",
                    options: ["Tô nem aí.", "Valeu, mano!", "Vamo nessa, galera!", "Solicito a gentileza de enviar o documento."],
                    answer: "D",
                    explanation:
                        "A linguagem formal segue a norma-padrão e é usada em situações sérias, como cartas, pedidos e documentos. As outras frases têm gírias e palavras encurtadas (tô, vamo, mano), típicas de conversas entre amigos.",
                },
                {
                    id: "7",
                    prompt: "Qual gênero textual é escrito em versos e organizado em estrofes?",
                    options: ["poema", "notícia", "receita", "bilhete"],
                    answer: "A",
                    explanation:
                        "O poema é escrito em versos (cada linha) agrupados em estrofes (cada bloco de versos) e muitas vezes tem rimas e ritmo. A notícia e o bilhete são escritos em prosa, e a receita tem lista de ingredientes e modo de fazer.",
                },
                {
                    id: "8",
                    prompt: 'Na frase "Nós estudamos para a prova ontem", o verbo está no:',
                    options: ["presente", "passado", "futuro", "a frase não tem verbo"],
                    answer: "B",
                    explanation:
                        'O verbo é "estudamos". Sozinho, ele pode indicar presente ou passado, mas a palavra "ontem" mostra que a ação já aconteceu. Por isso, aqui o verbo está no passado (pretérito).',
                },
            ],
        },
    ],
};
