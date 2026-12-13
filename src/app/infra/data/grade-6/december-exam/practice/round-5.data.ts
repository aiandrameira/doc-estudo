import { TpSubject } from "@domain/enums";
import type { PracticeRoundDto } from "@domain/schemas";

export const PRACTICE_ROUND_5: PracticeRoundDto = {
    id: "round-5",
    title: "Rodada 5",
    isNew: false,
    sets: [
        {
            id: "round-5-science",
            title: "Ciências",
            subject: TpSubject.Science,
            isReinforcement: true,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Os seres vivos formados por muitas células, como plantas e animais, são chamados de:",
                    options: ["unicelulares", "pluricelulares", "microscópicos", "minerais"],
                    answer: "B",
                    explanation:
                        '"Pluri" quer dizer muitos. Plantas, animais e o ser humano são pluricelulares: têm milhões de células organizadas em tecidos e órgãos. Os unicelulares, como muitas bactérias, têm uma só célula.',
                },
                {
                    id: "2",
                    prompt: "O sangue é considerado um:",
                    options: ["órgão", "sistema", "tecido", "tipo de célula só"],
                    answer: "C",
                    explanation:
                        "O sangue é um tecido formado por células (como os glóbulos vermelhos e brancos) que ficam num líquido chamado plasma. Ele circula dentro do sistema cardiovascular levando oxigênio e nutrientes.",
                },
                {
                    id: "3",
                    prompt: "Água e óleo se separam sozinhos, com o óleo ficando por cima. Por quê?",
                    options: ["Porque o óleo é menos denso que a água", "Porque o óleo é mais pesado que a água", "Porque eles se misturam completamente", "Porque a água evapora"],
                    answer: "A",
                    explanation:
                        "O óleo é menos denso que a água, por isso fica por cima, formando duas fases (mistura heterogênea). Isso permite separar os dois deixando em repouso e retirando o óleo de cima, ou com um funil de separação.",
                },
                {
                    id: "4",
                    prompt: "Qual destas é uma substância pura, e não uma mistura?",
                    options: ["ar", "água do mar", "água destilada", "suco de laranja"],
                    answer: "C",
                    explanation:
                        "A água destilada é só água, sem sais ou outras substâncias. O ar é uma mistura de gases, a água do mar tem sais dissolvidos e o suco tem água, açúcar e muitas outras substâncias.",
                },
                {
                    id: "5",
                    prompt: "Em qual estado físico a água tem forma e volume definidos?",
                    options: ["sólido", "líquido", "gasoso", "nenhum"],
                    answer: "A",
                    explanation:
                        "No estado sólido (gelo), a água tem forma própria e volume fixo. No líquido, ela toma a forma do recipiente, mas mantém o volume. No gasoso (vapor), não tem forma nem volume definidos e se espalha.",
                },
                {
                    id: "6",
                    prompt: "Numa vela acesa, a parafina que derrete e a parafina que queima passam, nessa ordem, por transformações:",
                    options: ["química e física", "física e química", "as duas físicas", "as duas químicas"],
                    answer: "B",
                    explanation:
                        "A parafina que derrete só muda de estado (sólido para líquido) e endurece de novo ao esfriar: transformação física. A que queima vira gases e fumaça, substâncias novas, com luz e calor: transformação química.",
                },
                {
                    id: "7",
                    prompt: "Na coleta seletiva, as lixeiras têm cores diferentes. O plástico deve ir na lixeira:",
                    options: ["azul", "vermelha", "verde", "amarela"],
                    answer: "B",
                    explanation:
                        "No padrão brasileiro: azul para papel, vermelha para plástico, verde para vidro e amarela para metal. Separar o lixo facilita a reciclagem e diminui o lixo nos aterros.",
                },
                {
                    id: "8",
                    prompt: "Qual camada é formada pelo ar que envolve a Terra?",
                    options: ["atmosfera", "hidrosfera", "litosfera", "manto"],
                    answer: "A",
                    explanation:
                        "A atmosfera é a camada de gases que envolve o planeta e tem o oxigênio que respiramos. A hidrosfera é a água (oceanos, rios, lagos) e a litosfera é a camada de rochas da superfície.",
                },
                {
                    id: "9",
                    prompt: "As rochas sedimentares costumam se formar:",
                    options: ["dentro dos vulcões", "no núcleo da Terra", "no espaço", "em camadas, em lugares onde sedimentos se acumulam, como o fundo de rios, lagos e mares"],
                    answer: "D",
                    explanation:
                        "A água e o vento carregam pedacinhos de rocha e restos de seres vivos, que vão se depositando em camadas. Com o tempo e o peso, essas camadas endurecem. Por isso as rochas sedimentares parecem ter faixas.",
                },
                {
                    id: "10",
                    prompt: "Qual parte do encéfalo cuida do equilíbrio e da coordenação dos movimentos?",
                    options: ["cérebro", "medula espinal", "cerebelo", "estômago"],
                    answer: "C",
                    explanation:
                        "O cerebelo fica na parte de trás do encéfalo e ajuda a manter o equilíbrio e a fazer movimentos precisos, como andar de bicicleta. O cérebro cuida do pensamento, da memória e dos sentidos.",
                },
                {
                    id: "11",
                    prompt: "Quando saímos de um lugar claro e entramos num lugar escuro, a pupila:",
                    options: ["aumenta, para entrar mais luz", "diminui", "fecha completamente", "muda de cor"],
                    answer: "A",
                    explanation:
                        "No escuro, a íris abre a pupila para deixar entrar mais luz e enxergarmos melhor. No claro, a pupila diminui para nos proteger do excesso de luz. Dá para ver isso no espelho, acendendo e apagando a luz.",
                },
                {
                    id: "12",
                    prompt: "De manhã, a sombra de um poste aponta para o oeste; à tarde, aponta para o leste. Por que isso acontece?",
                    options: [
                        "Porque o poste se move",
                        "Por causa da chuva",
                        "Por causa da Lua",
                        "Porque, com a rotação da Terra, o Sol parece se mover de leste para oeste no céu",
                    ],
                    answer: "D",
                    explanation:
                        "A sombra sempre fica do lado oposto ao Sol. De manhã o Sol está no leste, e a sombra vai para o oeste; à tarde o Sol está no oeste, e a sombra vai para o leste. Esse movimento aparente do Sol é causado pela rotação da Terra.",
                },
            ],
        },
        {
            id: "round-5-geography",
            title: "Geografia",
            subject: TpSubject.Geography,
            isReinforcement: true,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Quais são os pontos cardeais?",
                    options: ["Norte, Sul, Leste e Oeste", "Nordeste, Noroeste, Sudeste e Sudoeste", "Equador e Greenwich", "os trópicos"],
                    answer: "A",
                    explanation:
                        "Os quatro pontos cardeais são as direções principais: Norte, Sul, Leste e Oeste. Os pontos que ficam entre eles (Nordeste, Noroeste, Sudeste e Sudoeste) são os colaterais.",
                },
                {
                    id: "2",
                    prompt: "Uma pessoa caminha em direção ao Sul e depois vira à esquerda. Para onde ela passa a caminhar?",
                    options: ["Oeste", "Norte", "Leste", "Sudoeste"],
                    answer: "C",
                    explanation:
                        "Quem está de frente para o Sul tem o Leste à esquerda e o Oeste à direita, o contrário de quem olha para o Norte. Faça o teste: fique de costas para o Norte e veja para onde aponta sua mão esquerda.",
                },
                {
                    id: "3",
                    prompt: "Num mapa com escala 1:25.000, 8 cm correspondem a quanto na realidade?",
                    options: ["2 km", "20 km", "200 m", "25 km"],
                    answer: "A",
                    explanation: "8 × 25.000 = 200.000 cm. Cortando 2 zeros temos 2.000 m, e cortando 5 zeros temos 2 km. Os dois valores são iguais; a resposta está em km.",
                },
                {
                    id: "4",
                    prompt: "Para que serve o título de um mapa?",
                    options: ["Para mostrar as direções", "Para indicar o tema e o lugar representados", "Para explicar os símbolos", "Para medir distâncias"],
                    answer: "B",
                    explanation:
                        'O título diz do que o mapa trata, por exemplo "Brasil: biomas". As direções ficam na rosa dos ventos, os símbolos na legenda e as distâncias se calculam pela escala.',
                },
                {
                    id: "5",
                    prompt: "Qual é a longitude do Meridiano de Greenwich?",
                    options: ["90°", "180°", "0°", "45°"],
                    answer: "C",
                    explanation:
                        "Greenwich é o ponto de partida para medir a longitude, por isso vale 0°. A partir dele, contamos até 180° para leste e até 180° para oeste. Da mesma forma, o Equador vale 0° de latitude.",
                },
                {
                    id: "6",
                    prompt: "Os trópicos de Câncer e de Capricórnio são:",
                    options: ["meridianos", "paralelos", "rios", "montanhas"],
                    answer: "B",
                    explanation:
                        "Os trópicos são paralelos, linhas imaginárias que dão a volta na Terra paralelas ao Equador. O Trópico de Capricórnio passa pelo Brasil, por exemplo perto da cidade de São Paulo.",
                },
                {
                    id: "7",
                    prompt: "Na Geografia, o espaço onde vivemos e com o qual temos laços de convivência e lembranças é chamado de:",
                    options: ["lugar", "território nacional", "continente", "escala"],
                    answer: "A",
                    explanation:
                        "Lugar é o espaço que conhecemos e com o qual temos uma relação afetiva: a casa, a rua, a escola, o bairro. Cada pessoa tem os seus lugares e sentimentos sobre eles.",
                },
                {
                    id: "8",
                    prompt: "A Serra do Mar e a Serra da Mantiqueira são exemplos de:",
                    options: ["planícies", "depressões", "serras, que são conjuntos de elevações", "rios"],
                    answer: "C",
                    explanation:
                        "Serra é um conjunto de morros e montanhas em sequência. A Serra do Mar acompanha parte do litoral do Sudeste e do Sul, e a Mantiqueira fica entre São Paulo, Minas Gerais e Rio de Janeiro.",
                },
                {
                    id: "9",
                    prompt: "Qual é o maior rio do Brasil em volume de água?",
                    options: ["São Francisco", "Amazonas", "Paraná", "Tietê"],
                    answer: "B",
                    explanation:
                        "O Amazonas é o rio com maior volume de água do mundo e corta a região Norte do Brasil. O São Francisco é o maior rio totalmente brasileiro e é muito importante para o Nordeste.",
                },
                {
                    id: "10",
                    prompt: "Retirar a mata das margens de um rio (mata ciliar) pode causar:",
                    options: ["mais água limpa no rio", "mais peixes", "neve nas margens", "assoreamento: terra e areia vão para o rio e ele fica mais raso"],
                    answer: "D",
                    explanation:
                        "A mata ciliar protege as margens como os cílios protegem os olhos. Sem ela, a chuva leva terra e areia para dentro do rio, que fica mais raso e sujo. Isso se chama assoreamento.",
                },
                {
                    id: "11",
                    prompt: "O que é êxodo rural?",
                    options: ["A saída de pessoas do campo para morar nas cidades", "A mudança de pessoas da cidade para o campo", "Uma viagem de férias", "Um tipo de plantação"],
                    answer: "A",
                    explanation:
                        "No êxodo rural, muitas pessoas deixam o campo em busca de emprego, escola e hospitais nas cidades. No Brasil, isso aconteceu muito no século XX e fez as cidades crescerem rapidamente.",
                },
                {
                    id: "12",
                    prompt: "Mercúrio, Vênus, Terra e Marte são chamados de planetas rochosos porque:",
                    options: ["são feitos principalmente de gases", "têm uma superfície sólida, formada por rochas", "têm anéis", "são os maiores do Sistema Solar"],
                    answer: "B",
                    explanation:
                        "Os quatro planetas mais próximos do Sol têm superfície de rocha onde daria para pisar. Júpiter, Saturno, Urano e Netuno são gigantes formados principalmente por gases e são bem maiores.",
                },
            ],
        },
        {
            id: "round-5-history",
            title: "História",
            subject: TpSubject.History,
            isReinforcement: true,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "O século III corresponde a quais anos?",
                    options: ["300 a 399", "201 a 300", "3 a 300", "2001 a 2100"],
                    answer: "B",
                    explanation: "Cada século começa num ano terminado em 1 e termina num ano terminado em 00. O século I vai de 1 a 100, o II de 101 a 200, e o III de 201 a 300.",
                },
                {
                    id: "2",
                    prompt: "Quantos anos se passaram de 1500 até 2000?",
                    options: ["50", "5.000", "500", "3.500"],
                    answer: "C",
                    explanation:
                        "Para saber quanto tempo passou entre duas datas, subtraímos: 2000 − 1500 = 500 anos, ou seja, 5 séculos. Esse cálculo ajuda a entender a distância entre os fatos históricos.",
                },
                {
                    id: "3",
                    prompt: "Uma panela de barro feita por indígenas há muitos anos é uma fonte histórica:",
                    options: ["material", "escrita", "oral", "digital"],
                    answer: "A",
                    explanation:
                        "Fontes materiais são objetos e construções: ferramentas, roupas, panelas, casas. Elas mostram como as pessoas viviam, o que comiam e como trabalhavam, mesmo quando não deixaram textos escritos.",
                },
                {
                    id: "4",
                    prompt: "Segundo a hipótese mais aceita, como os primeiros seres humanos chegaram à América?",
                    options: [
                        "De navio, vindos da Europa, em 1500",
                        "Nadando a partir da África",
                        "Atravessando a região do Estreito de Bering, vindos da Ásia",
                        "Eles sempre estiveram aqui",
                    ],
                    answer: "C",
                    explanation:
                        "Há milhares de anos, durante uma era glacial, o nível do mar era mais baixo e havia uma passagem de terra entre a Ásia e a América. Grupos humanos teriam atravessado por ali. Há também hipóteses de chegada pelo mar, e os cientistas continuam pesquisando.",
                },
                {
                    id: "5",
                    prompt: "Os sumérios, um dos primeiros povos da Mesopotâmia, são lembrados por terem criado:",
                    options: ["a escrita cuneiforme", "os Jogos Olímpicos", "a democracia", "o Coliseu"],
                    answer: "A",
                    explanation:
                        "Os sumérios criaram uma das primeiras escritas, a cuneiforme, feita com um estilete em placas de argila, com marcas em forma de cunha. Também construíram cidades e zigurates.",
                },
                {
                    id: "6",
                    prompt: "A Grécia Antiga era formada por várias cidades independentes, cada uma com seu próprio governo. Elas eram chamadas de:",
                    options: ["feudos", "impérios", "cidades-Estado (pólis)", "províncias"],
                    answer: "C",
                    explanation:
                        "Cada pólis, como Atenas e Esparta, tinha governo, leis e exército próprios, mesmo falando a mesma língua e tendo deuses parecidos. Por isso a Grécia Antiga não era um país único como hoje.",
                },
                {
                    id: "7",
                    prompt: "Na República Romana, o Senado era formado principalmente por:",
                    options: ["escravizados", "patrícios", "estrangeiros", "crianças"],
                    answer: "B",
                    explanation:
                        "O Senado era o principal órgão de governo da República e era formado por patrícios, a camada rica e dona de terras. Os plebeus lutaram para ter representantes, os tribunos da plebe.",
                },
                {
                    id: "8",
                    prompt: "Para muitos historiadores, a queda do Império Romano do Ocidente, em 476 d.C., marca:",
                    options: ["o início da Idade Média", "o início da Pré-História", "a invenção da escrita", "a Independência do Brasil"],
                    answer: "A",
                    explanation:
                        "Os historiadores dividem a História em períodos. A Antiguidade termina e a Idade Média começa com a queda de Roma em 476. A Idade Média vai até o século XV.",
                },
                {
                    id: "9",
                    prompt: "Os monges da Idade Média, que viviam em mosteiros, ficaram conhecidos por:",
                    options: ["construir pirâmides", "navegar pelo mundo", "copiar livros à mão e guardar conhecimentos", "fundar Atenas"],
                    answer: "C",
                    explanation:
                        "Antes da imprensa, os livros eram copiados à mão, e nos mosteiros os monges faziam esse trabalho com muito cuidado. Assim, muitos textos antigos foram preservados até hoje.",
                },
                {
                    id: "10",
                    prompt: "Os persas construíram um grande império e ficaram conhecidos também por:",
                    options: [
                        "construir as pirâmides do Egito",
                        "criar os Jogos Olímpicos",
                        "inventar o feudalismo",
                        "construir estradas e um sistema de mensageiros que ligava o império",
                    ],
                    answer: "D",
                    explanation:
                        "Para governar um território enorme, os persas construíram estradas, como a Estrada Real, com postos onde mensageiros trocavam de cavalo. Assim as ordens do rei chegavam rápido às províncias.",
                },
            ],
        },
        {
            id: "round-5-math",
            title: "Matemática",
            subject: TpSubject.Math,
            isReinforcement: false,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Quanto é (6 + 4) × (8 − 3)?",
                    options: ["50", "37", "29", "45"],
                    answer: "A",
                    explanation:
                        "Primeiro resolvemos cada parêntese: 6 + 4 = 10 e 8 − 3 = 5. Depois multiplicamos: 10 × 5 = 50. Os parênteses sempre vêm antes de qualquer outra operação.",
                },
                {
                    id: "2",
                    prompt: "Qual destes números é múltiplo de 7?",
                    options: ["45", "52", "63", "71"],
                    answer: "C",
                    explanation:
                        "Múltiplo de 7 é o resultado de 7 vezes um número inteiro. Como 7 × 9 = 63, o 63 é múltiplo de 7. Os outros não estão na tabuada do 7: 7 × 6 = 42, 7 × 7 = 49, 7 × 8 = 56, 7 × 10 = 70.",
                },
                {
                    id: "3",
                    prompt: "Uma pizza foi dividida em 8 pedaços iguais e foram comidos 3. Que fração da pizza sobrou?",
                    options: ["3/8", "5/8", "3/5", "8/5"],
                    answer: "B",
                    explanation: "A pizza tinha 8 pedaços e sobraram 8 − 3 = 5. Então sobraram 5 de 8 partes: 5/8. O 3/8 é a parte que foi comida, e não a que sobrou.",
                },
                {
                    id: "4",
                    prompt: "O número 0,25 é igual a qual fração simplificada?",
                    options: ["1/25", "25/10", "1/2", "1/4"],
                    answer: "D",
                    explanation:
                        "0,25 quer dizer 25 centésimos, ou seja, 25/100. Simplificando por 25: 1/4. Dica: 0,25 de um real são 25 centavos, que é a quarta parte de um real.",
                },
                {
                    id: "5",
                    prompt: "Um caderno custa R$ 8,50. Quanto custam 4 cadernos?",
                    options: ["R$ 32,00", "R$ 34,00", "R$ 32,50", "R$ 36,00"],
                    answer: "B",
                    explanation: "Podemos separar: 4 × 8 = 32 e 4 × 0,50 = 2. Somando: 32 + 2 = 34 reais. Separar a parte inteira e os centavos facilita a conta de cabeça.",
                },
                {
                    id: "6",
                    prompt: "Quantos centímetros há em 3,2 metros?",
                    options: ["32", "3.200", "320", "0,32"],
                    answer: "C",
                    explanation: "Cada metro tem 100 centímetros. Então 3,2 × 100 = 320 cm. Para passar de metro para centímetro, andamos a vírgula duas casas para a direita.",
                },
                {
                    id: "7",
                    prompt: "Quantos vértices tem uma pirâmide de base quadrada?",
                    options: ["5", "4", "6", "8"],
                    answer: "A",
                    explanation:
                        "A base quadrada tem 4 vértices (os cantos), e há mais 1 vértice lá em cima, na ponta da pirâmide. Total: 4 + 1 = 5. Ela também tem 5 faces (1 quadrado e 4 triângulos) e 8 arestas.",
                },
                {
                    id: "8",
                    prompt: "Qual é a média das notas 6, 8 e 10?",
                    options: ["24", "7", "9", "8"],
                    answer: "D",
                    explanation: "Para achar a média, somamos as notas e dividimos pela quantidade de notas: 6 + 8 + 10 = 24, e 24 ÷ 3 = 8. O 24 é só a soma, ainda falta dividir.",
                },
            ],
        },
        {
            id: "round-5-portuguese",
            title: "Português",
            subject: TpSubject.Portuguese,
            isReinforcement: false,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Como estava a cidade de manhã?",
                    options: ["ensolarada", "coberta de neblina", "alagada", "vazia"],
                    answer: "B",
                    explanation:
                        "A primeira frase do texto diz que a cidade amanheceu coberta de neblina. O sol só apareceu perto do meio-dia. Prestar atenção às palavras de tempo (de manhã, meio-dia) ajuda a responder.",
                    passage: {
                        text: "A cidade amanheceu coberta de neblina. Os ônibus andavam devagar, e as pessoas mal enxergavam o outro lado da rua. Perto do meio-dia, porém, o sol apareceu e a névoa desapareceu como mágica.",
                        range: "questões 1 a 4",
                    },
                },
                {
                    id: "2",
                    prompt: "Por que os ônibus andavam devagar?",
                    options: ["Porque estavam quebrados", "Porque era feriado", "Por causa da neblina, que dificultava enxergar", "Porque não havia passageiros"],
                    answer: "C",
                    explanation:
                        'O texto não diz "por causa da neblina" com essas palavras, mas conta que havia neblina e que as pessoas mal enxergavam. Juntando as informações, entendemos a causa: é uma informação implícita.',
                },
                {
                    id: "3",
                    prompt: 'No texto, a palavra "névoa" tem o mesmo sentido de:',
                    options: ["neblina", "chuva", "sol", "poeira"],
                    answer: "A",
                    explanation:
                        'O autor usa "névoa" para não repetir "neblina": são sinônimos. Usar sinônimos deixa o texto mais variado. Às vezes descobrimos o sentido de uma palavra pelo contexto, olhando o que veio antes.',
                },
                {
                    id: "4",
                    prompt: 'Na expressão "desapareceu como mágica", há uma:',
                    options: ["metáfora", "rima", "onomatopeia", "comparação"],
                    answer: "D",
                    explanation:
                        'A palavra "como" liga duas coisas: a névoa sumindo e uma mágica. Quando a semelhança é mostrada com palavras como "como" ou "parece", é comparação. Sem essas palavras, seria metáfora.',
                },
                {
                    id: "5",
                    prompt: 'Qual é o diminutivo de "pé"?',
                    options: ["pezão", "pezinho", "pezeiro", "pezudo"],
                    answer: "B",
                    explanation: "O diminutivo indica algo pequeno ou carinho e muitas vezes termina em -inho ou -zinho: pezinho, cafezinho. Pezão é o aumentativo.",
                },
                {
                    id: "6",
                    prompt: "Qual destas palavras é um verbo?",
                    options: ["mesa", "bonito", "correr", "rapidamente"],
                    answer: "C",
                    explanation:
                        '"Correr" indica uma ação, então é verbo (aqui no infinitivo, a forma que aparece no dicionário). Mesa é substantivo, bonito é adjetivo e rapidamente é advérbio, que indica o modo.',
                },
                {
                    id: "7",
                    prompt: 'Em "Os alunos chegaram cedo", qual palavra é o artigo?',
                    options: ["Os", "alunos", "chegaram", "cedo"],
                    answer: "A",
                    explanation:
                        'O artigo vem antes do substantivo e o determina. "Os" é artigo definido e está no masculino plural, combinando com "alunos". "Chegaram" é o verbo e "cedo" indica quando.',
                },
                {
                    id: "8",
                    prompt: "Em qual situação é mais adequado usar a linguagem informal?",
                    options: ["numa entrevista de emprego", "numa carta ao prefeito", "na redação da prova", "numa mensagem para um amigo"],
                    answer: "D",
                    explanation:
                        "A linguagem informal, mais solta e com gírias, combina com situações do dia a dia entre pessoas próximas. Em situações sérias, como entrevistas, cartas oficiais e provas, o adequado é a linguagem formal.",
                },
            ],
        },
    ],
};
