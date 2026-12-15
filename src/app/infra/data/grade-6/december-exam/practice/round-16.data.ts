import { TpSubject } from "@domain/enums";

import { makeRound, q } from "../../../helpers";

const F = "/figures/ade";

/** Rodada 16 · Estilo da prova (A.D.E. – SP): enunciados contextualizados, figuras, gráficos e quadros. */
export const PRACTICE_ROUND_16 = makeRound({
    id: "round-16",
    title: "Rodada 16 · Estilo da prova (A.D.E.)",
    isNew: false,
    sets: {
        [TpSubject.Math]: [
            q(
                "O rótulo de uma caixa de suco indica que ela tem 0,25 L de polpa de fruta.\nQual é a fração que corresponde ao número decimal 0,25?",
                ["1/25", "25/100", "25/1000", "100/25"],
                "B",
                "0,25 tem duas casas depois da vírgula: são centésimos. Lemos “vinte e cinco centésimos” = 25/100 (que também é igual a 1/4). 25/1000 seria 0,025.",
            ),
            q(
                "Na casa de Marina há uma garrafa de suco de 2 L. Depois do almoço, a garrafa estava com 3/4 de sua capacidade.\nA quantidade de suco na garrafa nesse instante era de:",
                ["0,75 L", "1,5 L", "1,75 L", "3,4 L"],
                "B",
                "3/4 de 2 L: divida por 4 e multiplique por 3. 2 ÷ 4 = 0,5 e 0,5 × 3 = 1,5 L.",
            ),
            q(
                "Pedro desenhou a frente de sua casa usando polígonos e marcou alguns vértices com letras, como mostra a figura.\nOs vértices do quadrilátero que forma a parede da casa são:",
                ["P, Q e R", "Q, R, T e S", "P, R e T", "P, Q, R, S e T"],
                "B",
                "A parede é o retângulo azul, um quadrilátero (4 lados). Seus vértices são Q e R (em cima) e T e S (embaixo). P é a ponta do telhado.",
                { figure: { src: `${F}/casa-pontos.svg`, alt: "Casa com telhado triangular e parede retangular; vértices P no topo, Q e R na base do telhado, S e T no chão." } },
            ),
            q(
                "Observe novamente a casa de Pedro.\nOs lados que formam o triângulo do telhado são:",
                ["PQ, QR e RP", "QS, ST e TR", "P, Q e R", "PS, PT e ST"],
                "A",
                "Lados são segmentos que ligam dois vértices. O triângulo do telhado tem vértices P, Q e R, então seus lados são PQ, QR e RP. “P, Q e R” são vértices, não lados.",
                { figure: { src: `${F}/casa-pontos.svg`, alt: "Casa com telhado triangular PQR e parede retangular QRTS." } },
            ),
            q(
                "Observe as sequências numéricas apresentadas no quadro.\nDentre essas sequências, qual está em ordem crescente?",
                ["I", "II", "III", "IV"],
                "D",
                "Crescente é do menor para o maior. Na IV: 208 315 < 208 351 < 280 135 < 802 513. Nas outras há números fora de ordem (compare primeiro as centenas de milhar, depois as dezenas de milhar…).",
                {
                    table: {
                        headers: ["", "1º", "2º", "3º", "4º"],
                        rows: [
                            ["I", "802 513", "280 135", "208 351", "208 315"],
                            ["II", "208 351", "208 315", "280 135", "802 513"],
                            ["III", "280 135", "802 513", "208 315", "208 351"],
                            ["IV", "208 315", "208 351", "280 135", "802 513"],
                        ],
                    },
                },
            ),
            q(
                "Para fazer uma jarra de limonada, Bia usa 4 limões.\nPara fazer 12 jarras de limonada, a quantidade de limões que ela precisará será:",
                ["16 limões", "36 limões", "48 limões", "3 limões"],
                "C",
                "Cada jarra usa 4 limões. Para 12 jarras: 12 × 4 = 48 limões.",
            ),
            q(
                "No quadro abaixo está representada uma sequência numérica que segue um padrão. O traço indica a posição de um número que está faltando.\nQual é o número que está faltando?",
                ["30", "33", "35", "26"],
                "B",
                "De um número para o seguinte somamos 7: 12 + 7 = 19, 19 + 7 = 26, 26 + 7 = 33, 33 + 7 = 40.",
                { table: { headers: ["12", "19", "26", "___", "40"], rows: [["1º", "2º", "3º", "4º", "5º"]], caption: "Sequência" } },
            ),
            q(
                "O gráfico mostra quantos livros a biblioteca da escola emprestou de agosto a novembro.\nEm qual mês a biblioteca emprestou mais livros?",
                ["Agosto", "Setembro", "Outubro", "Novembro"],
                "B",
                "A barra mais alta é a de setembro, que chega a 18 livros.",
                { figure: { src: `${F}/grafico-livros.svg`, alt: "Gráfico de barras: agosto 12, setembro 18, outubro 9 e novembro 15 livros." } },
            ),
            q(
                "Ainda sobre o gráfico da biblioteca, quantos livros foram emprestados no total, de agosto a novembro?",
                ["45", "54", "18", "60"],
                "B",
                "Some todas as barras: 12 + 18 + 9 + 15 = 54 livros.",
                { figure: { src: `${F}/grafico-livros.svg`, alt: "Gráfico de barras: agosto 12, setembro 18, outubro 9 e novembro 15 livros." } },
            ),
            q(
                "De acordo com o gráfico, quantos livros a mais foram emprestados em novembro do que em outubro?",
                ["6", "9", "15", "24"],
                "A",
                "Novembro: 15. Outubro: 9. A diferença é 15 − 9 = 6. “Quantos a mais” pede subtração.",
                { figure: { src: `${F}/grafico-livros.svg`, alt: "Gráfico de barras: agosto 12, setembro 18, outubro 9 e novembro 15 livros." } },
            ),
            q(
                "O gráfico de linha mostra a temperatura máxima registrada em uma cidade durante cinco dias.\nQual foi a diferença entre a maior e a menor temperatura da semana?",
                ["7 °C", "9 °C", "25 °C", "41 °C"],
                "B",
                "A maior foi 25 °C (quarta) e a menor 16 °C (sexta). Diferença: 25 − 16 = 9 °C.",
                { figure: { src: `${F}/grafico-temperatura.svg`, alt: "Gráfico de linha: segunda 18 °C, terça 22 °C, quarta 25 °C, quinta 21 °C, sexta 16 °C." } },
            ),
            q(
                "Observe o gráfico de temperaturas.\nEntre quais dias a temperatura diminuiu?",
                ["De segunda para terça", "De terça para quarta", "De quarta para quinta", "Em nenhum dia"],
                "C",
                "De quarta (25 °C) para quinta (21 °C) a linha desce: a temperatura diminuiu. (Também diminuiu de quinta para sexta.)",
                { figure: { src: `${F}/grafico-temperatura.svg`, alt: "Gráfico de linha: segunda 18 °C, terça 22 °C, quarta 25 °C, quinta 21 °C, sexta 16 °C." } },
            ),
            q(
                "O gráfico de setores mostra como os 40 alunos do 6º ano vão para a escola.\nQuantos alunos vão de ônibus?",
                ["25", "10", "15", "4"],
                "B",
                "Ônibus representa 25% dos 40 alunos. 25% é 1/4: 40 ÷ 4 = 10 alunos.",
                { figure: { src: `${F}/grafico-setores.svg`, alt: "Gráfico de setores: a pé 50%, ônibus 25%, carro 15% e bicicleta 10%." } },
            ),
            q(
                "Ainda sobre o gráfico de setores, quantos alunos vão a pé ou de bicicleta?",
                ["20", "24", "60", "16"],
                "B",
                "A pé (50%) + bicicleta (10%) = 60%. 10% de 40 = 4, então 60% = 6 × 4 = 24 alunos.",
                { figure: { src: `${F}/grafico-setores.svg`, alt: "Gráfico de setores: a pé 50%, ônibus 25%, carro 15% e bicicleta 10%." } },
            ),
            q(
                "Na reta numérica, o espaço entre 0 e 1 foi dividido em partes iguais.\nQual número está representado pelo ponto P?",
                ["1/4", "3/4", "1/2", "4/3"],
                "B",
                "Entre 0 e 1 há 4 partes iguais. O ponto P está na 3ª marca depois do 0: 3/4 (que é 0,75).",
                { figure: { src: `${F}/reta-numerica.svg`, alt: "Reta numérica de 0 a 2, com cada inteiro dividido em 4 partes; o ponto P está na terceira marca entre 0 e 1." } },
            ),
        ],
        [TpSubject.Portuguese]: [
            q(
                "Leia o texto.\n“Dona Cida abriu a janela e viu o quintal todo molhado. As roupas do varal pingavam e as poças refletiam o céu cinzento. Suspirou e foi buscar o cesto.”\nO que provavelmente aconteceu antes de Dona Cida abrir a janela?",
                ["Fez muito sol", "Choveu", "Ela lavou o quintal", "Ventou e secou tudo"],
                "B",
                "Quintal molhado, roupas pingando, poças e céu cinzento são pistas de chuva. O texto não diz “choveu”: é uma informação implícita.",
            ),
            q(
                "Releia: “Suspirou e foi buscar o cesto.”\nPor que Dona Cida foi buscar o cesto?",
                ["Para colher frutas", "Para recolher as roupas molhadas do varal", "Para guardar as poças", "Para fazer compras"],
                "B",
                "As roupas estavam pingando no varal; o cesto serve para recolhê-las. O suspiro mostra desânimo por ter de lavar ou secar de novo.",
            ),
            q(
                "Leia o cartaz.\n“ATENÇÃO, ALUNOS! Campanha do agasalho até sexta-feira. Traga roupas em bom estado e deixe na secretaria. Quem doa, aquece!”\nQual é a finalidade principal desse cartaz?",
                ["Contar uma história", "Convidar os alunos a doar agasalhos", "Ensinar a lavar roupas", "Informar o resultado de um jogo"],
                "B",
                "O cartaz chama os alunos (“Traga…”, “deixe…”) para participar de uma campanha de doação.",
            ),
            q(
                "No cartaz, a frase “Quem doa, aquece!” quer dizer que:",
                ["Quem doa sente calor", "A doação ajuda a aquecer quem recebe os agasalhos", "É preciso doar aquecedores", "Só pode doar quem está com frio"],
                "B",
                "É um jogo de sentido: doar agasalhos aquece outras pessoas. É uma frase de efeito para convencer.",
            ),
            q(
                "Leia a tirinha descrita.\nQuadro 1: Juca vê uma placa “Cuidado: tinta fresca”.\nQuadro 2: Juca encosta o dedo no banco.\nQuadro 3: Juca olha o dedo todo verde e diz: “É… era fresca mesmo!”\nO humor da tirinha está no fato de que Juca:",
                ["Não sabia ler", "Leu o aviso, mas quis conferir e se sujou", "Pintou o banco", "Gostou da cor verde"],
                "B",
                "A graça está em ele ler o aviso e mesmo assim tocar no banco, “confirmando” o que a placa dizia.",
            ),
            q(
                "Leia: “O menino estava tão ansioso para a viagem que não conseguiu pregar os olhos.”\nA expressão “não conseguiu pregar os olhos” significa que ele:",
                ["Machucou os olhos", "Não conseguiu dormir", "Fechou os olhos com força", "Perdeu os óculos"],
                "B",
                "“Pregar os olhos” é uma expressão popular para dormir. É linguagem figurada.",
            ),
            q(
                "Leia a notícia.\n“Alunos de uma escola de Campinas plantaram 200 mudas de árvores nativas na última sexta-feira. A ação faz parte do projeto ‘Escola Verde’.”\nEsse texto responde principalmente às perguntas:",
                ["Quem? O quê? Quando? Onde?", "Por que a árvore cresce?", "Qual a moral da história?", "Quais são os ingredientes?"],
                "A",
                "Notícias informam quem (alunos), o quê (plantaram 200 mudas), quando (sexta-feira) e onde (Campinas).",
            ),
            q(
                "Em “Os alunos de uma escola de Campinas plantaram 200 mudas”, se trocarmos “Os alunos” por “A aluna”, o verbo fica:",
                ["plantaram", "plantou", "plantamos", "plantarão"],
                "B",
                "O verbo concorda com o sujeito no singular: “A aluna plantou”.",
            ),
            q(
                "Leia o diálogo.\n— Você viu meu caderno? — perguntou Ana.\n— Está em cima da mesa — respondeu o irmão.\nNo diálogo, o travessão é usado para:",
                ["Separar os itens de uma lista", "Indicar a fala dos personagens e separar quem falou", "Mostrar uma pergunta", "Terminar o texto"],
                "B",
                "O travessão abre a fala de cada personagem e separa a parte do narrador (“perguntou Ana”, “respondeu o irmão”).",
            ),
            q(
                "Leia o bilhete.\n“Pai, o treino foi cancelado por causa da chuva. Vou estudar na casa do Lucas e volto às 17h. Beijos, Rafa.”\nPor que Rafa não foi ao treino?",
                ["Porque foi estudar", "Porque o treino foi cancelado por causa da chuva", "Porque estava doente", "Porque perdeu o horário"],
                "B",
                "O próprio bilhete explica: o treino foi cancelado por causa da chuva. Ir estudar foi o que ele fez depois.",
            ),
        ],
        [TpSubject.Science]: [
            q(
                "Em uma aula de Ciências, a professora preparou quatro copos com misturas diferentes, como mostra a figura.\nI – água e sal dissolvido; II – água e óleo; III – água e areia; IV – suco de laranja coado.\nQuais copos contêm misturas heterogêneas?",
                ["I e IV", "II e III", "I e II", "III e IV"],
                "B",
                "Nos copos II (óleo por cima da água) e III (areia no fundo) dá para ver partes diferentes: são heterogêneas. I e IV têm uma fase só.",
                {
                    figure: {
                        src: `${F}/copos-misturas.svg`,
                        alt: "Quatro copos: I líquido uniforme azul, II duas camadas (amarela por cima), III líquido com areia no fundo, IV líquido uniforme laranja.",
                    },
                },
            ),
            q(
                "Observe novamente os copos. Para separar a areia da água no copo III, o método mais adequado é:",
                ["Imantação", "Filtração", "Destilação", "Catação"],
                "B",
                "A areia não se dissolve: um filtro a segura e deixa a água passar. (Decantação também serviria.)",
                { figure: { src: `${F}/copos-misturas.svg`, alt: "Quatro copos numerados de I a IV com misturas diferentes." } },
            ),
            q(
                "A figura representa o olho humano, com algumas partes numeradas.\nA parte indicada pelo número 4, onde a imagem se forma, é a:",
                ["Córnea", "Íris", "Cristalino", "Retina"],
                "D",
                "O número 4 está no fundo do olho: é a retina, onde a imagem se forma e de onde sai o nervo óptico (em laranja).",
                { figure: { src: `${F}/olho.svg`, alt: "Corte do olho: 1 aponta a camada transparente da frente, 2 a íris, 3 a lente atrás da pupila e 4 o fundo do olho." } },
            ),
            q(
                "Ainda na figura do olho, a parte número 3 funciona como uma lente que focaliza a imagem. Ela é o:",
                ["Cristalino", "Nervo óptico", "Pupila", "Córnea"],
                "A",
                "A lente natural do olho é o cristalino. Problemas em focalizar a imagem causam miopia ou hipermetropia.",
                { figure: { src: `${F}/olho.svg`, alt: "Corte do olho com quatro partes numeradas." } },
            ),
            q(
                "A figura mostra as camadas da Terra numeradas de fora para dentro.\nA camada número 2, formada por rochas pastosas e muito quentes (magma), é o:",
                ["Crosta", "Manto", "Núcleo", "Atmosfera"],
                "B",
                "De fora para dentro: 1 é a crosta, 2 é o manto (com magma) e 3 é o núcleo.",
                { figure: { src: `${F}/camadas-terra.svg`, alt: "Corte da Terra em três camadas: 1 a mais fina e externa, 2 a do meio e 3 o centro." } },
            ),
            q(
                "O quadro mostra situações do dia a dia.\nEm qual delas acontece uma transformação química?",
                ["Situação 1", "Situação 2", "Situação 3", "Situação 4"],
                "C",
                "Na situação 3, o ferro forma ferrugem, uma substância nova: transformação química. As outras são mudanças de estado ou de forma (físicas).",
                {
                    table: {
                        headers: ["Situação", "O que acontece"],
                        rows: [
                            ["1", "Gelo derretendo num copo"],
                            ["2", "Papel sendo rasgado"],
                            ["3", "Portão de ferro enferrujando"],
                            ["4", "Água fervendo na panela"],
                        ],
                    },
                },
            ),
            q(
                "Num dia frio, Lucas soprou o vidro da janela e ele ficou embaçado.\nEsse fenômeno acontece porque:",
                ["O vidro derreteu", "O vapor de água do sopro encontrou o vidro frio e condensou", "O vidro evaporou", "Formou-se gelo instantaneamente"],
                "B",
                "O ar do sopro tem vapor de água; ao encostar no vidro frio, perde calor e vira gotinhas: condensação.",
            ),
            q(
                "Ao pisar descalço numa pedra pontuda, Maria tirou o pé imediatamente, antes de pensar.\nQual parte do sistema nervoso comandou essa reação?",
                ["O estômago", "A medula espinal", "O coração", "Os pulmões"],
                "B",
                "Respostas rápidas e involuntárias como essa são atos reflexos, comandados pela medula espinal.",
            ),
            q(
                "Leia os itens: coração, célula muscular, sistema cardiovascular e tecido muscular. Eles representam níveis de organização do corpo humano.\nQual alternativa mostra a ordem do mais simples para o mais complexo?",
                ["Órgão – célula – sistema – tecido", "Célula – tecido – órgão – sistema", "Tecido – célula – órgão – sistema", "Sistema – órgão – tecido – célula"],
                "B",
                "Célula muscular (célula) → tecido muscular (tecido) → coração (órgão) → sistema cardiovascular (sistema).",
            ),
            q(
                "Numa trilha, um grupo encontrou uma rocha formada por camadas, com marcas de conchas.\nEssa rocha é, provavelmente:",
                ["Magmática", "Sedimentar", "Metamórfica", "Vulcânica"],
                "B",
                "Rochas em camadas, com restos de seres vivos (fósseis), são sedimentares.",
            ),
        ],
        [TpSubject.History]: [
            q(
                "A linha do tempo mostra alguns acontecimentos marcados com letras.\nQual letra está mais distante do nascimento de Cristo?",
                ["A", "B", "C", "D"],
                "A",
                "Meça a distância de cada letra até o nascimento de Cristo: A (3000 a.C.) está a 3 000 anos; B (753 a.C.) a 753; C (476) a 476; D (1500) a 1 500. A maior distância é a de A.",
                { figure: { src: `${F}/linha-tempo.svg`, alt: "Linha do tempo: A em 3000 a.C., B em 753 a.C., nascimento de Cristo, C em 476 e D em 1500." } },
            ),
            q(
                "Na linha do tempo, a letra B marca a fundação de Roma (753 a.C.) e a letra C marca a queda do Império Romano do Ocidente (476).\nQuantos anos se passaram entre B e C?",
                ["277", "1 229", "753", "476"],
                "B",
                "Datas em lados diferentes do nascimento de Cristo: somamos. 753 + 476 = 1 229 anos.",
                { figure: { src: `${F}/linha-tempo.svg`, alt: "Linha do tempo: A em 3000 a.C., B em 753 a.C., nascimento de Cristo, C em 476 e D em 1500." } },
            ),
            q(
                "Na linha do tempo, a letra A marca aproximadamente a época em que a escrita surgiu na Mesopotâmia.\nEsse acontecimento marca o fim da:",
                ["Idade Média", "Pré-História", "Idade Moderna", "República romana"],
                "B",
                "A Pré-História é o período antes da escrita. Com a escrita, por volta de 4000–3000 a.C., começa a História Antiga.",
                { figure: { src: `${F}/linha-tempo.svg`, alt: "Linha do tempo com as letras A, B, C e D." } },
            ),
            q(
                "O quadro mostra objetos que um historiador encontrou em sua pesquisa.\nQual deles é uma fonte histórica oral?",
                ["Item 1", "Item 2", "Item 3", "Item 4"],
                "D",
                "Relatos falados, como a entrevista gravada, são fontes orais. Os outros são fontes material (1), escrita (2) e visual (3).",
                {
                    table: {
                        headers: ["Item", "Fonte encontrada"],
                        rows: [
                            ["1", "Uma panela de barro antiga"],
                            ["2", "Uma carta de 1890"],
                            ["3", "Uma fotografia da praça em 1950"],
                            ["4", "Uma entrevista gravada com um morador antigo"],
                        ],
                    },
                },
            ),
            q(
                "Leia o texto.\n“Por volta de 10 mil anos atrás, alguns grupos humanos começaram a plantar e a criar animais. Assim, puderam permanecer mais tempo no mesmo lugar e formar as primeiras aldeias.”\nO texto descreve uma mudança que aconteceu no período:",
                ["Paleolítico", "Neolítico", "Idade Média", "Império Romano"],
                "B",
                "Agricultura, criação de animais e aldeias fixas marcam o Neolítico (Revolução Neolítica).",
            ),
            q(
                "Ainda sobre o texto anterior, a expressão “puderam permanecer mais tempo no mesmo lugar” indica que esses grupos se tornaram:",
                ["Nômades", "Sedentários", "Navegadores", "Escravizados"],
                "B",
                "Sedentário é quem se fixa num lugar. Antes, os grupos eram nômades.",
            ),
            q(
                "Leia.\n“O rio inundava suas margens todos os anos. Quando as águas baixavam, deixavam uma lama escura e fértil, ótima para plantar.”\nO texto se refere a qual rio e a qual civilização?",
                ["Rio Tigre – gregos", "Rio Nilo – egípcios", "Rio Tibre – romanos", "Rio Amazonas – fenícios"],
                "B",
                "As cheias do Nilo deixavam o húmus que fertilizava as terras do Egito.",
            ),
            q(
                "Em Atenas, as decisões eram tomadas em assembleias, onde os cidadãos votavam. Porém, nem todos podiam participar.\nQuem NÃO podia votar em Atenas?",
                ["Homens adultos, livres e filhos de atenienses", "Mulheres, estrangeiros e escravizados", "Todos os moradores votavam", "Apenas os escravizados votavam"],
                "B",
                "Só eram cidadãos os homens adultos, livres e filhos de atenienses. Mulheres, estrangeiros (metecos) e escravizados ficavam de fora.",
            ),
            q(
                "O quadro mostra as fases da história de Roma.\nQual alternativa completa corretamente quem governava na República?",
                ["Um rei", "Dois cônsules e o Senado", "Um imperador", "Um faraó"],
                "B",
                "Na República (509 a.C. a 27 a.C.), o governo era exercido por dois cônsules eleitos, junto com o Senado.",
                {
                    table: {
                        headers: ["Fase", "Quem governava"],
                        rows: [
                            ["Monarquia", "Rei"],
                            ["República", "?"],
                            ["Império", "Imperador"],
                        ],
                    },
                },
            ),
            q(
                "Leia.\n“Os camponeses trabalhavam nas terras do senhor, entregavam parte da colheita e não podiam abandonar o feudo.”\nO texto descreve a situação dos:",
                ["Nobres", "Servos", "Clérigos", "Comerciantes"],
                "B",
                "Os servos trabalhavam a terra, pagavam obrigações e ficavam presos ao feudo.",
            ),
        ],
        [TpSubject.Geography]: [
            q(
                "O mapa mostra alguns lugares do bairro de Davi. Observe a rosa dos ventos.\nEm relação à escola, a praça fica ao:",
                ["Sul", "Norte", "Leste", "Oeste"],
                "B",
                "A praça está acima da escola no mapa. Pela rosa dos ventos, para cima é o norte.",
                {
                    figure: {
                        src: `${F}/mapa-bairro.svg`,
                        alt: "Mapa quadriculado: escola no centro, praça acima, hospital à direita, igreja no canto superior direito, mercado no canto inferior esquerdo; rosa dos ventos com N para cima e escala de 0 a 200 m.",
                    },
                },
            ),
            q(
                "Observe o mapa do bairro. Saindo da escola, em que direção Davi deve ir para chegar ao hospital?",
                ["Norte", "Sul", "Leste", "Oeste"],
                "C",
                "O hospital está à direita da escola. Na rosa dos ventos, a direita é o leste (L).",
                { figure: { src: `${F}/mapa-bairro.svg`, alt: "Mapa do bairro com escola, praça, hospital, igreja e mercado e rosa dos ventos." } },
            ),
            q(
                "Em relação à escola, o mercado fica na direção:",
                ["Nordeste", "Noroeste", "Sudeste", "Sudoeste"],
                "D",
                "O mercado está abaixo (sul) e à esquerda (oeste) da escola: sudoeste.",
                { figure: { src: `${F}/mapa-bairro.svg`, alt: "Mapa do bairro com escola, praça, hospital, igreja e mercado e rosa dos ventos." } },
            ),
            q(
                "No mapa, cada quadradinho mede 100 m na realidade, como mostra a escala. A escola fica a dois quadradinhos e meio da praça.\nQual é a distância real entre a escola e a praça?",
                ["25 m", "150 m", "250 m", "2 500 m"],
                "C",
                "Cada quadradinho vale 100 m. Dois quadradinhos e meio: 100 + 100 + 50 = 250 m.",
                { figure: { src: `${F}/mapa-bairro.svg`, alt: "Mapa do bairro com escala gráfica de 0 a 200 m." } },
            ),
            q(
                "O quadro mostra a quantidade de chuva em uma cidade durante quatro meses.\nEm qual mês choveu menos?",
                ["Janeiro", "Abril", "Julho", "Outubro"],
                "C",
                "Julho teve só 20 mm, o menor valor do quadro. No Sudeste, o inverno costuma ser a estação mais seca.",
                {
                    table: {
                        headers: ["Mês", "Janeiro", "Abril", "Julho", "Outubro"],
                        rows: [["Chuva (mm)", "240", "70", "20", "120"]],
                    },
                },
            ),
            q(
                "Leia.\n“Nessa região chove pouco e as chuvas são irregulares. Muitas plantas perdem as folhas na seca e há cactos como o mandacaru.”\nO texto descreve qual bioma brasileiro?",
                ["Amazônia", "Pampa", "Caatinga", "Mata Atlântica"],
                "C",
                "Clima semiárido, plantas que perdem as folhas e cactos são marcas da Caatinga.",
            ),
            q(
                "Compare as duas fotos descritas.\nFoto 1 (1960): rua de terra, poucas casas e muitas árvores.\nFoto 2 (hoje): rua asfaltada, prédios e poucas árvores.\nO que as fotos mostram?",
                ["Que a paisagem nunca muda", "A transformação da paisagem pela ação humana ao longo do tempo", "Que as árvores cresceram", "Que a rua ficou mais natural"],
                "B",
                "As mudanças (asfalto, prédios, menos árvores) foram feitas pelas pessoas: a paisagem foi transformada.",
            ),
            q(
                "Uma cidade está localizada a 23° ao sul da Linha do Equador e a 46° a oeste do Meridiano de Greenwich.\nEm quais hemisférios ela está?",
                ["Norte e Leste", "Sul e Oeste", "Norte e Oeste", "Sul e Leste"],
                "B",
                "Ao sul do Equador: hemisfério Sul. A oeste de Greenwich: hemisfério Oeste (ocidental). Essa é a posição aproximada de São Paulo.",
            ),
            q(
                "Observe as atividades de trabalho apresentadas nas alternativas.\nQual delas pertence ao setor secundário da economia?",
                ["Colher café", "Fabricar sapatos numa indústria", "Vender roupas numa loja", "Pescar no rio"],
                "B",
                "O setor secundário transforma matéria-prima em produtos: a indústria. Colher e pescar são do primário; vender é do terciário.",
            ),
            q(
                "Leia.\n“A água dos rios e mares esquenta com o sol e sobe como vapor. Lá no alto, o vapor esfria e forma as nuvens.”\nAs etapas do ciclo da água descritas no texto são, nessa ordem:",
                ["Condensação e evaporação", "Evaporação e condensação", "Precipitação e infiltração", "Infiltração e evaporação"],
                "B",
                "Primeiro a água vira vapor (evaporação); depois o vapor esfria e forma nuvens (condensação).",
            ),
        ],
    },
});
