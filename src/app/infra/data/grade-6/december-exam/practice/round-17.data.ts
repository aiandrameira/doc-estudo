import { TpSubject } from "@domain/enums";

import { makeRound, q } from "../../../helpers";

const M = "/figures/medidas";

const CRONICA = `O dia em que a internet caiu

Na terça-feira, às sete da noite, a internet do prédio simplesmente sumiu. Primeiro veio o silêncio: nada de vídeos, nada de jogos, nada de mensagens. Meu irmão, Caio, ficou olhando para a tela preta como quem espera um milagre.

— Deve voltar em cinco minutos — disse minha mãe, sem tirar os olhos do celular, que também não funcionava.

Os cinco minutos viraram uma hora. Então aconteceu algo estranho: a família inteira foi parar na sala. Meu pai achou um jogo de tabuleiro esquecido no armário, com as peças meio desbotadas. Rimos das regras que ninguém lembrava, inventamos outras e, quando percebemos, já eram dez horas.

Na quarta, a internet voltou. Caio correu para o computador, mas, antes de ligá-lo, perguntou baixinho:

— Hoje à noite a gente joga de novo?`;

const NOTICIA = `Estudantes transformam terreno abandonado em horta comunitária

Um terreno que servia de depósito de entulho no bairro Jardim das Flores virou uma horta comunitária graças ao trabalho de alunos do 6º ano de uma escola municipal. O projeto começou em março, quando a turma estudava o tema alimentação saudável nas aulas de Ciências.

Segundo a professora responsável, os estudantes retiraram cerca de duas toneladas de lixo do local com a ajuda de moradores. Hoje, a horta tem alface, couve, cenoura e temperos, que são doados para famílias do bairro e usados na merenda escolar.

“Nunca imaginei que a gente conseguiria. Agora eu até como verdura”, contou, rindo, um dos alunos. A prefeitura afirmou que pretende levar a ideia para outras escolas no próximo ano.`;

const POEMA = `Caixa de palavras

Guardo palavras numa caixa
como quem guarda botões:
umas redondas, macias,
outras cheias de arestas.

Quando o dia fica cinza,
abro a tampa devagar
e escolho a mais colorida
para pendurar no ar.

Há palavras que machucam,
há palavras que dão colo.
Por isso escolho com cuidado
as que levo no meu bolso.`;

/** Rodada 17 · Português com textos longos e Matemática com perímetro e km, no estilo da prova. */
export const PRACTICE_ROUND_17 = makeRound({
    id: "round-17",
    title: "Rodada 17 · Textos, perímetro e km",
    isNew: true,
    sets: {
        [TpSubject.Portuguese]: [
            q(
                "No início do texto, a frase “Primeiro veio o silêncio” indica que:",
                [
                    "A família parou de conversar por estar brava",
                    "Os aparelhos pararam de funcionar e os sons de vídeos e jogos acabaram",
                    "Todos foram dormir",
                    "A rua ficou sem barulho de carros",
                ],
                "B",
                "Logo depois o narrador explica: “nada de vídeos, nada de jogos, nada de mensagens”. O silêncio é a falta desses sons.",
                { passage: { text: CRONICA, range: "questões 1 a 5" } },
            ),
            q(
                "Em “ficou olhando para a tela preta como quem espera um milagre”, o narrador sugere que Caio:",
                ["Rezava em voz alta", "Tinha esperança de que a internet voltasse sozinha, mesmo sem motivo", "Estava assistindo a um filme", "Consertava o computador"],
                "B",
                "“Esperar um milagre” é esperar algo improvável. É uma comparação que mostra a ansiedade de Caio.",
            ),
            q(
                "A fala da mãe, “Deve voltar em cinco minutos”, e o trecho seguinte, “Os cinco minutos viraram uma hora”, mostram que:",
                ["A mãe estava certa", "A previsão da mãe não se confirmou", "A internet voltou rápido", "A mãe consertou a internet"],
                "B",
                "A mãe achava que seria rápido, mas a espera durou muito mais. Há uma quebra de expectativa.",
            ),
            q(
                "Qual é a principal mudança que a falta de internet provocou na família?",
                [
                    "Todos ficaram irritados a noite inteira",
                    "A família se reuniu e se divertiu junta com um jogo de tabuleiro",
                    "Cada um foi para o seu quarto",
                    "Eles saíram para jantar fora",
                ],
                "B",
                "Sem os aparelhos, todos foram para a sala, jogaram, riram e perderam a noção do tempo.",
            ),
            q(
                "A pergunta final de Caio, “Hoje à noite a gente joga de novo?”, revela que ele:",
                [
                    "Não gostou da noite anterior",
                    "Gostou tanto do momento em família que quer repeti-lo, mesmo com a internet de volta",
                    "Quer jogar no computador",
                    "Está com medo da internet cair",
                ],
                "B",
                "Ele pergunta antes de ligar o computador e “baixinho”: o momento em família virou algo valioso para ele. É o desfecho da crônica.",
            ),
            q(
                "Qual é o fato principal noticiado no texto?",
                [
                    "A prefeitura criou uma lei nova",
                    "Alunos transformaram um terreno abandonado em horta comunitária",
                    "Uma escola foi construída",
                    "Moradores jogaram entulho no terreno",
                ],
                "B",
                "A manchete e o primeiro parágrafo resumem o fato principal: o terreno virou horta graças aos alunos.",
                { passage: { text: NOTICIA, range: "questões 6 a 10" } },
            ),
            q(
                "Segundo a notícia, o que motivou o início do projeto?",
                ["Uma ordem da prefeitura", "O estudo sobre alimentação saudável nas aulas de Ciências", "Um campeonato de futebol", "A falta de merenda"],
                "B",
                "O texto diz que o projeto começou “quando a turma estudava o tema alimentação saudável nas aulas de Ciências”.",
            ),
            q(
                "O trecho entre aspas “Nunca imaginei que a gente conseguiria. Agora eu até como verdura” serve para:",
                [
                    "Dar a opinião do jornalista",
                    "Mostrar a fala de um aluno, trazendo um depoimento de quem participou",
                    "Explicar como plantar alface",
                    "Fazer uma propaganda da horta",
                ],
                "B",
                "Em notícias, as aspas marcam a fala de uma pessoa entrevistada.",
            ),
            q(
                "A palavra “entulho”, no primeiro parágrafo, significa:",
                ["Plantas e flores", "Restos de obra e lixo", "Alimentos da merenda", "Ferramentas de jardim"],
                "B",
                "O terreno “servia de depósito de entulho” e depois foram retiradas “duas toneladas de lixo”: entulho são restos de construção e lixo.",
            ),
            q(
                "Qual informação do texto é uma previsão para o futuro, e não um fato que já aconteceu?",
                [
                    "Os alunos retiraram duas toneladas de lixo",
                    "A horta tem alface, couve e cenoura",
                    "A prefeitura pretende levar a ideia para outras escolas",
                    "O projeto começou em março",
                ],
                "C",
                "“Pretende levar… no próximo ano” fala de algo que ainda pode acontecer. As outras alternativas são fatos já realizados.",
            ),
            q(
                "No poema, o eu poético guarda as palavras numa caixa “como quem guarda botões”. Esse recurso é uma:",
                ["Metáfora sem palavra de comparação", "Comparação, marcada pela palavra “como”", "Rima obrigatória", "Pergunta"],
                "B",
                "A palavra “como” aproxima as palavras guardadas e os botões: é uma comparação.",
                { passage: { text: POEMA, range: "questões 11 a 15" } },
            ),
            q(
                "Segundo a segunda estrofe, o que o eu poético faz quando “o dia fica cinza”?",
                ["Joga a caixa fora", "Abre a caixa e escolhe a palavra mais colorida", "Vai dormir", "Guarda mais botões"],
                "B",
                "Nos versos: “abro a tampa devagar / e escolho a mais colorida”. O “dia cinza” sugere um dia triste.",
            ),
            q(
                "Quantas estrofes e quantos versos tem o poema?",
                ["3 estrofes e 12 versos", "4 estrofes e 12 versos", "3 estrofes e 4 versos", "12 estrofes e 3 versos"],
                "A",
                "São 3 grupos de versos (estrofes), cada um com 4 versos: 3 × 4 = 12 versos. O título não conta.",
            ),
            q(
                "Os versos “Há palavras que machucam, / há palavras que dão colo” querem dizer que as palavras podem:",
                ["Ser pesadas como pedras", "Magoar ou confortar as pessoas", "Ficar guardadas para sempre", "Ser de várias cores"],
                "B",
                "É sentido figurado: palavras não machucam o corpo, mas podem magoar; “dar colo” é consolar, acolher.",
            ),
            q(
                "Qual é a mensagem principal do poema?",
                [
                    "É preciso comprar caixas para guardar botões",
                    "Devemos escolher com cuidado as palavras que usamos",
                    "Dias cinzentos são sempre tristes",
                    "Palavras não têm importância",
                ],
                "B",
                "O último verso fecha a ideia: “Por isso escolho com cuidado / as que levo no meu bolso”.",
            ),
        ],
        [TpSubject.Math]: [
            q(
                "A distância entre a casa de Rita e o clube é de 2,3 km. Quantos metros ela percorre para ir ao clube e voltar para casa?",
                ["2 300 m", "4 600 m", "4,6 m", "460 m"],
                "B",
                "Ida e volta: 2,3 + 2,3 = 4,6 km. Em metros: 4,6 × 1 000 = 4 600 m.",
            ),
            q(
                "Observe o trajeto da casa até a escola. Quantos quilômetros Davi percorre no trajeto todo?",
                ["2,5 km", "2,05 km", "250 km", "1,7 km"],
                "A",
                "Em metros: 450 + 1 200 + 350 + 500 = 2 500 m. Em quilômetros: 2 500 ÷ 1 000 = 2,5 km.",
                { figure: { src: `${M}/trajeto-escola.svg`, alt: "Trajeto da casa até a escola: 450 m, 1,2 km, 350 m e 0,5 km." } },
            ),
            q("No mesmo trajeto, qual é o trecho mais longo?", ["450 m", "1,2 km", "350 m", "0,5 km"], "B", "Em metros: 450, 1 200, 350 e 500. O maior é 1,2 km (1 200 m).", {
                figure: { src: `${M}/trajeto-escola.svg`, alt: "Trajeto da casa até a escola: 450 m, 1,2 km, 350 m e 0,5 km." },
            }),
            q(
                "Uma maratona tem cerca de 42 km. Um atleta já correu 27 500 m. Quantos quilômetros faltam?",
                ["14,5 km", "15,5 km", "69,5 km", "27,5 km"],
                "A",
                "27 500 m = 27,5 km. Faltam 42 − 27,5 = 14,5 km.",
            ),
            q("Um caderno mede 28 cm de comprimento. Quantos metros isso representa?", ["2,8 m", "0,28 m", "280 m", "0,028 m"], "B", "cm para m: ÷ 100. 28 ÷ 100 = 0,28 m."),
            q(
                "Lia deu 8 voltas em torno da quadra da figura. Quantos metros ela correu?",
                ["480 m", "960 m", "1 600 m", "800 m"],
                "B",
                "Uma volta: 40 + 20 + 40 + 20 = 120 m. Oito voltas: 8 × 120 = 960 m.",
                { figure: { src: `${M}/quadra.svg`, alt: "Quadra retangular de 40 m por 20 m." } },
            ),
            q(
                "Quantas voltas completas Lia precisa dar em torno da quadra para correr pelo menos 1 km?",
                ["8", "9", "10", "12"],
                "B",
                "Cada volta tem 120 m. 8 voltas = 960 m (falta pouco); 9 voltas = 1 080 m, que já passa de 1 000 m.",
                { figure: { src: `${M}/quadra.svg`, alt: "Quadra retangular de 40 m por 20 m." } },
            ),
            q("Observe a figura em L. Qual é o perímetro?", ["40 m", "35 m", "48 m", "96 m"], "A", "Some os seis lados: 5 + 3 + 7 + 5 + 12 + 8 = 40 m.", {
                figure: { src: `${M}/figura-l.svg`, alt: "Figura em L com lados 5 m, 3 m, 7 m, 5 m, 12 m e 8 m." },
            }),
            q(
                "Na figura em L, alguns lados estão sem medida. Quanto mede o lado vertical indicado pela interrogação à direita?",
                ["3 m", "5 m", "8 m", "11 m"],
                "B",
                "O lado esquerdo inteiro mede 8 m. Do lado direito, a parte de cima (3 m) já foi “usada” pelo degrau. Então o lado que falta mede 8 − 3 = 5 m.",
                { figure: { src: `${M}/figura-l-faltando.svg`, alt: "Figura em L com lados 5 m, 3 m, ?, ?, 12 m e 8 m." } },
            ),
            q(
                "O terreno da figura será cercado com 2 voltas de arame, deixando livre o portão. Quantos metros de arame serão usados?",
                ["128 m", "122 m", "61 m", "480 m"],
                "B",
                "Perímetro: 20 + 12 + 20 + 12 = 64 m. Sem o portão: 64 − 3 = 61 m. Duas voltas: 2 × 61 = 122 m.",
                { figure: { src: `${M}/terreno-portao.svg`, alt: "Terreno retangular de 20 m por 12 m com portão de 3 m." } },
            ),
            q(
                "Um rolo de arame tem 100 m. Quantos rolos são necessários para as 2 voltas do terreno (122 m de arame)?",
                ["1", "2", "3", "122"],
                "B",
                "Um rolo (100 m) não basta. Dois rolos têm 200 m, o que dá e sobra.",
            ),
            q(
                "Um quadrado e um retângulo têm o mesmo perímetro, 24 cm. O retângulo mede 8 cm de comprimento. Quanto mede a largura do retângulo e o lado do quadrado?",
                ["Largura 4 cm; lado 6 cm", "Largura 6 cm; lado 4 cm", "Largura 16 cm; lado 8 cm", "Largura 8 cm; lado 6 cm"],
                "A",
                "Retângulo: comprimento + largura = 12, então a largura é 4 cm. Quadrado: 24 ÷ 4 = 6 cm de lado.",
            ),
            q(
                "Uma toalha retangular de 1,5 m por 80 cm vai ganhar uma renda em toda a volta. Quantos centímetros de renda são necessários?",
                ["160 cm", "460 cm", "163 cm", "230 cm"],
                "B",
                "Converta: 1,5 m = 150 cm. Perímetro: 150 + 80 + 150 + 80 = 460 cm.",
            ),
            q("Um hexágono regular tem perímetro de 48 cm. Quanto mede cada lado?", ["6 cm", "8 cm", "12 cm", "288 cm"], "B", "Hexágono tem 6 lados iguais: 48 ÷ 6 = 8 cm."),
            q(
                "Dois terrenos têm 60 m de perímetro. Um é quadrado e o outro é um retângulo de 20 m por 10 m. O que é correto afirmar?",
                [
                    "Os dois têm a mesma área",
                    "O quadrado tem 15 m de lado e área maior (225 m²) que o retângulo (200 m²)",
                    "O retângulo tem área maior",
                    "O quadrado tem 20 m de lado",
                ],
                "B",
                "Quadrado: 60 ÷ 4 = 15 m de lado e área 15 × 15 = 225 m². Retângulo: 20 × 10 = 200 m². Mesmo perímetro não quer dizer mesma área.",
            ),
        ],
    },
});
