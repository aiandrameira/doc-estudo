import { TpSubject } from "@domain/enums";
import type { PracticeRoundDto } from "@domain/schemas";

export const PRACTICE_ROUND_6: PracticeRoundDto = {
    id: "round-6",
    title: "Rodada 6 · Desafio",
    isNew: false,
    sets: [
        {
            id: "round-6-science",
            title: "Ciências",
            subject: TpSubject.Science,
            isReinforcement: false,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Um aluno tem uma mistura de sal, areia e água. Qual sequência de métodos permite separar os três?",
                    options: [
                        "Evaporação e depois imantação",
                        "Filtração para retirar a areia e depois evaporação da água para obter o sal",
                        "Catação e depois decantação",
                        "Apenas peneiração",
                    ],
                    answer: "B",
                    explanation:
                        "O sal está dissolvido na água, mas a areia não. Primeiro filtramos: a areia fica no filtro e passa a água salgada. Depois evaporamos a água e sobra o sal. Misturas com mais de dois componentes muitas vezes precisam de mais de um método.",
                },
                {
                    id: "2",
                    prompt: "Por que um copo com água gelada fica molhado por fora, mas um copo com água em temperatura ambiente não fica?",
                    options: [
                        "Porque o vidro deixa a água gelada passar",
                        "Porque a água gelada evapora",
                        "Porque o copo gelado esfria o vapor de água do ar, que se condensa nele; o copo em temperatura ambiente não esfria o vapor o suficiente",
                        "Porque o ar fica mais seco perto do copo gelado",
                    ],
                    answer: "C",
                    explanation:
                        "A água não atravessa o vidro. O ar tem vapor de água invisível, e quando ele encosta numa superfície fria perde calor e vira líquido (condensação). Se o copo não está frio, o vapor não muda de estado. Comparar as duas situações mostra a causa.",
                },
                {
                    id: "3",
                    prompt: "Qual é o caminho da luz até conseguirmos enxergar um objeto?",
                    options: [
                        "luz → córnea → pupila → cristalino → retina → nervo óptico → cérebro",
                        "luz → retina → pupila → cérebro → córnea",
                        "cérebro → retina → pupila → luz",
                        "luz → nervo óptico → retina → íris",
                    ],
                    answer: "A",
                    explanation:
                        "A luz entra pela córnea (a parte transparente da frente), passa pela pupila, é focalizada pelo cristalino e forma a imagem na retina. O nervo óptico leva essa informação ao cérebro, que interpreta o que vemos. Enxergar é um trabalho do olho junto com o sistema nervoso.",
                },
                {
                    id: "4",
                    prompt: "Encontraram um fóssil de peixe marinho no alto de uma montanha. O que isso indica?",
                    options: [
                        "Que os peixes antigos voavam",
                        "Que alguém levou o peixe até lá",
                        "Que o peixe vivia em rios de montanha",
                        "Que aquela região já esteve coberta pelo mar e, ao longo de milhões de anos, foi elevada",
                    ],
                    answer: "D",
                    explanation:
                        "Fósseis se formam em sedimentos, por exemplo no fundo do mar. Se um peixe marinho aparece numa montanha, aquele lugar já foi fundo de mar. Os movimentos da crosta terrestre, muito lentos, elevaram essas rochas. Fósseis ajudam a contar a história do planeta.",
                },
                {
                    id: "5",
                    prompt: "Se o eixo da Terra não fosse inclinado, o que provavelmente aconteceria?",
                    options: ["Não haveria dia e noite", "As estações do ano praticamente não existiriam", "O ano duraria 24 horas", "A Lua desapareceria"],
                    answer: "B",
                    explanation:
                        "As estações existem porque o eixo inclinado faz cada hemisfério receber mais ou menos luz do Sol ao longo do ano. Sem inclinação, cada lugar receberia quase a mesma luz o ano todo. O dia e a noite continuariam, porque dependem da rotação.",
                },
            ],
        },
        {
            id: "round-6-geography",
            title: "Geografia",
            subject: TpSubject.Geography,
            isReinforcement: false,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "De manhã, sua sombra aponta para a sua frente. Para qual direção você está olhando?",
                    options: ["Leste", "Oeste", "Norte", "Sul"],
                    answer: "B",
                    explanation:
                        "De manhã o Sol está no Leste, e a sombra fica sempre do lado oposto ao Sol, apontando para o Oeste. Se a sombra está na sua frente, você está de frente para o Oeste, com o Sol nas costas. É preciso juntar duas ideias: onde está o Sol e para onde vai a sombra.",
                },
                {
                    id: "2",
                    prompt: "Dois mapas mostram a mesma cidade: um na escala 1:10.000 e outro na escala 1:100.000. Qual mostra mais detalhes?",
                    options: ["O de 1:100.000", "Os dois mostram os mesmos detalhes", "O de 1:10.000", "Depende das cores do mapa"],
                    answer: "C",
                    explanation:
                        "No mapa 1:10.000, a cidade foi reduzida 10 mil vezes; no outro, 100 mil vezes. Quanto menos reduzido, maior a cidade aparece e mais detalhes cabem, como ruas e praças. Por isso mapas de bairro têm números menores na escala.",
                },
                {
                    id: "3",
                    prompt: "Num mapa de escala 1:200.000, a distância entre duas cidades é de 7,5 cm. Qual é a distância real?",
                    options: ["15 km", "1,5 km", "150 km", "7,5 km"],
                    answer: "A",
                    explanation:
                        "Multiplicamos: 7,5 × 200.000 = 1.500.000 cm. Cortando 5 zeros para passar de cm para km: 15 km. Outra forma: se 1 cm vale 2 km, então 7,5 cm valem 7,5 × 2 = 15 km.",
                },
                {
                    id: "4",
                    prompt: "Uma cidade fica em 30° S e 50° O. Em quais hemisférios ela está?",
                    options: ["Norte e Oriental", "Sul e Oriental", "Norte e Ocidental", "Sul e Ocidental"],
                    answer: "D",
                    explanation:
                        "A latitude 30° S mostra que ela fica ao sul do Equador (Hemisfério Sul). A longitude 50° O mostra que fica a oeste de Greenwich (Hemisfério Ocidental). Essa localização é no sul do Brasil, por exemplo perto de Porto Alegre.",
                },
                {
                    id: "5",
                    prompt: "Por que a Mata Atlântica foi o bioma mais desmatado desde 1500?",
                    options: [
                        "Porque não tinha árvores",
                        "Porque fica no litoral, onde começou a colonização e onde surgiram as maiores cidades",
                        "Porque fica num deserto",
                        "Por causa da neve",
                    ],
                    answer: "B",
                    explanation:
                        "Os portugueses chegaram pelo litoral, e ali começaram a extração do pau-brasil, as plantações de cana e, depois, as grandes cidades e indústrias. Por isso a Mata Atlântica perdeu a maior parte da sua área original. A História ajuda a explicar a paisagem.",
                },
            ],
        },
        {
            id: "round-6-history",
            title: "História",
            subject: TpSubject.History,
            isReinforcement: false,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Um fato aconteceu em 250 a.C. e outro em 150 a.C. Qual aconteceu primeiro, e quanto tempo depois veio o outro?",
                    options: [
                        "150 a.C. veio primeiro; o outro, 100 anos depois",
                        "250 a.C. veio primeiro; o outro, 100 anos depois",
                        "250 a.C. veio primeiro; o outro, 400 anos depois",
                        "Os dois aconteceram no mesmo ano",
                    ],
                    answer: "B",
                    explanation:
                        "Antes de Cristo, quanto maior o número, mais antigo: 250 a.C. vem antes de 150 a.C. Como as duas datas são a.C., subtraímos: 250 − 150 = 100 anos. Se uma data fosse a.C. e a outra d.C., teríamos que somar.",
                },
                {
                    id: "2",
                    prompt: "Por que as primeiras grandes civilizações, como o Egito e a Mesopotâmia, surgiram perto de rios?",
                    options: [
                        "Porque os rios tinham ouro",
                        "Para se esconder dos inimigos",
                        "Porque os rios davam água para beber, irrigar e transportar, e as margens tinham terra fértil",
                        "Porque não chovia em nenhum outro lugar do mundo",
                    ],
                    answer: "C",
                    explanation:
                        "Com água e terra fértil, era possível produzir muito alimento, sustentar mais pessoas e formar cidades. Os rios também serviam de caminho para o comércio. Por isso o Egito cresceu às margens do Nilo, e a Mesopotâmia, entre o Tigre e o Eufrates.",
                },
                {
                    id: "3",
                    prompt: "Comparando com o Paleolítico, no Neolítico muitos grupos humanos passaram a:",
                    options: ["ser nômades", "viver em aldeias fixas, plantar e criar animais", "usar apenas pedra lascada", "deixar de usar o fogo"],
                    answer: "B",
                    explanation:
                        "No Paleolítico, os grupos eram nômades e viviam de caça e coleta. No Neolítico, com a agricultura e a criação de animais, puderam ficar num lugar só, formar aldeias e polir a pedra. Essa mudança é chamada de Revolução Neolítica.",
                },
                {
                    id: "4",
                    prompt: "Qual afirmação sobre a democracia de Atenas é verdadeira?",
                    options: [
                        "As mulheres votavam nas assembleias",
                        "Todos os moradores da cidade votavam",
                        "Os cidadãos votavam pessoalmente nas assembleias, mas mulheres, estrangeiros e escravizados ficavam de fora",
                        "Havia um presidente eleito a cada quatro anos",
                    ],
                    answer: "C",
                    explanation:
                        "Em Atenas, a democracia era direta: o próprio cidadão ia à assembleia e votava. Mas só homens adultos filhos de atenienses eram cidadãos, uma pequena parte da população. Hoje a democracia é representativa: elegemos pessoas que decidem por nós.",
                },
                {
                    id: "5",
                    prompt: "Qual sequência mostra as fases de Roma na ordem correta?",
                    options: ["Império, República, Monarquia", "República, Monarquia, Império", "Monarquia, Império, República", "Monarquia, República, Império"],
                    answer: "D",
                    explanation:
                        "Roma começou como Monarquia, governada por reis. Depois virou República, com Senado e cônsules. Por fim tornou-se Império, com o poder concentrado no imperador. Para não esquecer, lembre da sigla M-R-I.",
                },
            ],
        },
        {
            id: "round-6-math",
            title: "Matemática",
            subject: TpSubject.Math,
            isReinforcement: false,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "Um número é divisível por 2, por 3 e por 5 ao mesmo tempo. Qual destes pode ser esse número?",
                    options: ["45", "50", "90", "75"],
                    answer: "C",
                    explanation:
                        "Precisamos testar as três regras. Por 2: o número tem que ser par (45 e 75 saem). Por 5: tem que terminar em 0 ou 5 (90 e 50 passam). Por 3: a soma dos algarismos tem que ser múltiplo de 3. Em 90, 9 + 0 = 9 (passa); em 50, 5 + 0 = 5 (não passa). Só o 90 atende às três.",
                },
                {
                    id: "2",
                    prompt: "Paula gastou 1/4 do seu dinheiro num livro e 1/2 num tênis. Sobraram R$ 30,00. Quanto ela tinha no começo?",
                    options: ["R$ 60,00", "R$ 120,00", "R$ 90,00", "R$ 150,00"],
                    answer: "B",
                    explanation:
                        "Ela gastou 1/4 + 1/2 = 1/4 + 2/4 = 3/4 do dinheiro. Então sobrou 1/4, que são R$ 30,00. Se 1/4 vale 30, o total (4/4) vale 4 × 30 = R$ 120,00. Conferindo: livro 30, tênis 60, sobra 30.",
                },
                {
                    id: "3",
                    prompt: "Um terreno quadrado tem 81 m² de área. Quantos metros de cerca são necessários para contorná-lo?",
                    options: ["36 m", "81 m", "18 m", "324 m"],
                    answer: "A",
                    explanation:
                        "Área do quadrado é lado × lado. Que número vezes ele mesmo dá 81? É 9, então o lado mede 9 m. A cerca é o perímetro: 4 × 9 = 36 m. A questão mistura área e perímetro, por isso é preciso fazer em duas etapas.",
                },
                {
                    id: "4",
                    prompt: "Uma loja dá 20% de desconto numa bicicleta de R$ 450,00. Qual é o preço com desconto?",
                    options: ["R$ 430,00", "R$ 90,00", "R$ 400,00", "R$ 360,00"],
                    answer: "D",
                    explanation:
                        "10% de 450 é 45, então 20% é 2 × 45 = 90 reais de desconto. O preço final é 450 − 90 = 360 reais. R$ 430,00 seria tirar só 20 reais, confundindo 20% com R$ 20,00.",
                },
                {
                    id: "5",
                    prompt: "Um ônibus sai às 7h45 e a viagem dura 2 horas e 50 minutos. A que horas ele chega?",
                    options: ["9h35", "10h35", "10h95", "9h95"],
                    answer: "B",
                    explanation:
                        "Somamos as horas: 7 + 2 = 9 horas. Somamos os minutos: 45 + 50 = 95 minutos. Como 95 minutos = 1 hora e 35 minutos, temos 9h + 1h35 = 10h35. Não existe 95 minutos no relógio: a partir de 60, vira mais uma hora.",
                },
            ],
        },
        {
            id: "round-6-portuguese",
            title: "Português",
            subject: TpSubject.Portuguese,
            isReinforcement: false,
            sections: [],
            questions: [
                {
                    id: "1",
                    prompt: "O que o comportamento de Lucas sugere?",
                    options: [
                        "Que ele tirou notas ótimas e queria fazer surpresa",
                        "Que ele provavelmente não gostou das notas e evitou falar delas",
                        "Que ele esqueceu o boletim na escola",
                        "Que a mãe não se interessava pelas notas",
                    ],
                    answer: "B",
                    explanation:
                        "O texto não diz que as notas eram ruins, mas dá pistas: ele respirou fundo, escondeu o boletim no fundo da mochila e mudou de assunto. Juntando essas pistas, concluímos que ele não estava contente. Isso é inferência, uma informação implícita.",
                    passage: {
                        text: "Lucas olhou o boletim, respirou fundo e guardou o papel no fundo da mochila. No jantar, quando a mãe perguntou sobre as notas, ele mudou de assunto e começou a falar do jogo de futebol.",
                        range: "questões 1 e 2",
                    },
                },
                {
                    id: "2",
                    prompt: "Qual trecho do texto mostra que Lucas quis evitar o assunto das notas?",
                    options: ['"olhou o boletim"', '"no jantar"', '"mudou de assunto"', '"jogo de futebol"'],
                    answer: "C",
                    explanation:
                        'Quando a mãe perguntou das notas, ele mudou de assunto: essa atitude mostra que queria fugir da conversa. "Olhou o boletim" e "no jantar" só informam o que e quando, sem mostrar a intenção dele.',
                },
                {
                    id: "3",
                    prompt: "Qual frase está em desacordo com a norma-padrão da língua?",
                    options: ["Os meninos chegaram cedo.", "As flores estão bonitas.", "Nós vai ao cinema amanhã.", "Eu gosto de livros."],
                    answer: "C",
                    explanation:
                        'O verbo precisa concordar com quem faz a ação. Com "nós", o certo é "vamos": "Nós vamos ao cinema amanhã". "Vai" combina com ele ou ela. Na fala do dia a dia isso às vezes acontece, mas na escrita formal e na prova vale a norma-padrão.',
                },
                {
                    id: "4",
                    prompt: 'Em "O sol beijava a janela do quarto", o autor usou uma:',
                    options: ["personificação, dando uma ação humana ao sol", 'comparação com a palavra "como"', "onomatopeia", "rima"],
                    answer: "A",
                    explanation:
                        'O sol não beija de verdade: o autor deu a ele uma ação de pessoa para criar uma imagem bonita, a luz tocando a janela. Dar características humanas a coisas ou animais é personificação. Não há "como", então não é comparação.',
                },
                {
                    id: "5",
                    prompt: 'Qual palavra completa a frase "Ele não veio à aula ____ estava doente"?',
                    options: ["por que", "porque", "porquê", "por quê"],
                    answer: "B",
                    explanation:
                        'Aqui a palavra explica o motivo (ele estava doente), então se usa "porque", junto e sem acento. "Por que" separado é para perguntas (Por que você faltou?), "por quê" é no fim da pergunta, e "porquê" é substantivo (o porquê da falta).',
                },
            ],
        },
    ],
};
