import { TpSubject } from "@domain/enums";

import { makeStudy, q } from "../../../helpers";

const S = TpSubject.Math;

export const STUDY_MEASURES = makeStudy(S, {
    id: "measures",
    title: "Medidas",
    intro: "Medimos comprimento, massa, capacidade e tempo o tempo todo. O segredo é saber converter uma unidade em outra e calcular perímetro e área de figuras simples.",
    blocks: [
        {
            type: "table",
            title: "As conversões mais usadas",
            headers: ["Grandeza", "Conversão", "Exemplo"],
            rows: [
                ["Comprimento", "1 km = 1 000 m · 1 m = 100 cm · 1 cm = 10 mm", "2,5 m = 250 cm"],
                ["Massa", "1 kg = 1 000 g · 1 t (tonelada) = 1 000 kg", "1,2 kg = 1 200 g"],
                ["Capacidade", "1 L = 1 000 mL", "500 mL = 0,5 L (meio litro)"],
                ["Tempo", "1 h = 60 min · 1 min = 60 s · 1 dia = 24 h", "2 h = 120 min"],
            ],
        },
        {
            type: "callout",
            tone: "tip",
            title: "Maior para menor: multiplica. Menor para maior: divide.",
            text: "De **metro para centímetro** (unidade menor) multiplique por 100. De **centímetro para metro** (unidade maior) divida por 100.",
        },
        {
            type: "example",
            title: "Exemplo 1 · Conversão",
            statement: "Quantos metros há em 3,4 km?",
            steps: ["De km para m (unidade menor): multiplica por 1 000.", "3,4 × 1 000 = 3 400."],
            answer: "3 400 m",
        },
        {
            type: "example",
            title: "Exemplo 2 · Tempo",
            statement: "Uma aula começa às 7h50 e dura 50 minutos. A que horas termina?",
            steps: ["7h50 + 10 min = 8h00.", "Faltam 40 min: 8h00 + 40 min = 8h40."],
            answer: "8h40",
        },
        {
            type: "text",
            title: "Perímetro e área",
            paragraphs: [
                "**Perímetro** é a medida do contorno: some todos os lados. É o tamanho da cerca em volta de um terreno.",
                "**Área** é o tamanho da superfície. No **retângulo**: base × altura. No **quadrado**: lado × lado. A unidade fica ao quadrado (cm², m²).",
            ],
        },
        {
            type: "example",
            title: "Exemplo 3 · Perímetro e área",
            statement: "Um quarto retangular mede 4 m por 3 m. Qual é o perímetro e qual é a área?",
            steps: ["Perímetro: 4 + 3 + 4 + 3 = 14 m.", "Área: 4 × 3 = 12 m²."],
            answer: "Perímetro de 14 m e área de 12 m².",
        },
        {
            type: "callout",
            tone: "warning",
            text: "Não confunda: **perímetro** soma os lados (m); **área** multiplica base por altura (m²).",
        },
    ],
    questions: [
        q("Quantos centímetros há em 4 metros?", ["40 cm", "400 cm", "4 000 cm", "0,4 cm"], "B", "1 m = 100 cm. 4 × 100 = 400 cm."),
        q("Quantos metros há em 2 km?", ["20 m", "200 m", "2 000 m", "20 000 m"], "C", "1 km = 1 000 m. 2 × 1 000 = 2 000 m."),
        q("Meio quilo equivale a:", ["50 g", "500 g", "5 000 g", "0,5 g"], "B", "1 kg = 1 000 g. Metade de 1 000 é 500 g."),
        q("Uma jarra tem 2 L de suco. Quantos copos de 250 mL dá para encher?", ["4", "8", "6", "10"], "B", "2 L = 2 000 mL. 2 000 ÷ 250 = 8 copos."),
        q("Quantos minutos há em 3 horas?", ["30", "180", "300", "120"], "B", "1 h = 60 min. 3 × 60 = 180 minutos."),
        q(
            "Um jogo começou às 15h45 e terminou às 17h15. Quanto tempo durou?",
            ["1h30", "2h30", "1h70", "2h"],
            "A",
            "De 15h45 até 16h45 é 1 hora; de 16h45 até 17h15 são 30 minutos. Total: 1h30.",
        ),
        q("Qual é o perímetro de um quadrado de lado 7 cm?", ["14 cm", "28 cm", "49 cm", "21 cm"], "B", "O quadrado tem 4 lados iguais: 4 × 7 = 28 cm."),
        q("Qual é a área de um quadrado de lado 7 cm?", ["28 cm²", "49 cm²", "14 cm²", "77 cm²"], "B", "Área do quadrado = lado × lado = 7 × 7 = 49 cm²."),
        q(
            "Um terreno retangular mede 20 m por 15 m. Quantos metros de cerca são necessários para contorná-lo?",
            ["35 m", "70 m", "300 m", "150 m"],
            "B",
            "Contorno é perímetro: 20 + 15 + 20 + 15 = 70 m.",
        ),
        q("Um piso retangular mede 6 m por 5 m. Qual é a sua área?", ["11 m²", "22 m²", "30 m²", "60 m²"], "C", "Área = base × altura = 6 × 5 = 30 m²."),
    ],
});

export const STUDY_GEOMETRY = makeStudy(S, {
    id: "geometry",
    title: "Geometria",
    intro: "Geometria estuda formas. Aqui você revê os tipos de ângulo, os nomes dos polígonos pelo número de lados e como contar faces, vértices e arestas dos sólidos.",
    blocks: [
        {
            type: "table",
            title: "Tipos de ângulo",
            headers: ["Ângulo", "Medida", "Exemplo"],
            rows: [
                ["Agudo", "Menor que 90°", "a ponta de uma fatia de pizza"],
                ["Reto", "Exatamente 90°", "o canto de uma folha de papel"],
                ["Obtuso", "Entre 90° e 180°", "um leque bem aberto"],
                ["Raso", "180° (uma linha reta)", "ponteiros às 6h"],
            ],
        },
        {
            type: "table",
            title: "Polígonos pelo número de lados",
            headers: ["Lados", "Nome"],
            rows: [
                ["3", "Triângulo"],
                ["4", "Quadrilátero (quadrado, retângulo, losango…)"],
                ["5", "Pentágono"],
                ["6", "Hexágono"],
                ["7", "Heptágono"],
                ["8", "Octógono"],
                ["10", "Decágono"],
            ],
        },
        {
            type: "callout",
            tone: "remember",
            text: "**Polígono** é uma figura plana e fechada formada só por segmentos de reta. O círculo **não** é polígono, porque não tem lados retos.",
        },
        {
            type: "text",
            title: "Sólidos geométricos",
            paragraphs: [
                "Sólidos têm três dimensões (comprimento, largura e altura). Em um poliedro, **faces** são as superfícies planas, **arestas** são as linhas onde duas faces se encontram e **vértices** são as pontas.",
                "Sólidos com partes arredondadas, como **esfera**, **cilindro** e **cone**, são chamados de corpos redondos.",
            ],
        },
        {
            type: "table",
            headers: ["Sólido", "Faces", "Vértices", "Arestas"],
            rows: [
                ["Cubo", "6", "8", "12"],
                ["Paralelepípedo (caixa de sapato)", "6", "8", "12"],
                ["Pirâmide de base quadrada", "5", "5", "8"],
                ["Prisma de base triangular", "5", "6", "9"],
            ],
        },
        {
            type: "example",
            title: "Exemplo · Contar no cubo",
            statement: "Um dado tem a forma de um cubo. Quantas faces, vértices e arestas ele tem?",
            steps: ["Faces: as 6 superfícies onde ficam os números.", "Vértices: 4 em cima e 4 embaixo = 8.", "Arestas: 4 em cima, 4 embaixo e 4 em pé = 12."],
            answer: "6 faces, 8 vértices e 12 arestas.",
        },
    ],
    questions: [
        q("Um ângulo de 45° é:", ["Reto", "Agudo", "Obtuso", "Raso"], "B", "Todo ângulo menor que 90° é agudo."),
        q("Um ângulo de 120° é:", ["Agudo", "Reto", "Obtuso", "Raso"], "C", "Ângulos entre 90° e 180° são obtusos."),
        q("O canto de uma folha de caderno forma um ângulo:", ["Agudo", "Reto", "Obtuso", "Raso"], "B", "O canto da folha mede 90°: é um ângulo reto."),
        q("Um polígono com 5 lados chama-se:", ["Hexágono", "Pentágono", "Quadrilátero", "Octógono"], "B", "Penta = 5. Pentágono tem 5 lados."),
        q("A placa de PARE tem 8 lados. Ela tem a forma de um:", ["Hexágono", "Heptágono", "Octógono", "Decágono"], "C", "Octo = 8. A placa de PARE é um octógono."),
        q("Qual destas figuras NÃO é um polígono?", ["Triângulo", "Quadrado", "Círculo", "Hexágono"], "C", "O círculo não tem lados retos, então não é polígono."),
        q("Quantas arestas tem um cubo?", ["6", "8", "12", "4"], "C", "O cubo tem 12 arestas: 4 em cima, 4 embaixo e 4 nas laterais."),
        q("Quantos vértices tem uma pirâmide de base quadrada?", ["4", "5", "8", "6"], "B", "São os 4 cantos da base mais a ponta de cima: 5 vértices."),
        q(
            "Uma lata de refrigerante lembra qual sólido?",
            ["Cubo", "Cone", "Cilindro", "Pirâmide"],
            "C",
            "A lata tem duas bases circulares e a lateral arredondada: é um cilindro.",
        ),
        q(
            "Quantas faces tem uma caixa de sapato (paralelepípedo)?",
            ["4", "6", "8", "12"],
            "B",
            "O paralelepípedo tem 6 faces retangulares: em cima, embaixo, frente, trás e as duas laterais.",
        ),
    ],
});

export const STUDY_NUMERAL_SYSTEMS = makeStudy(S, {
    id: "numeral-systems",
    title: "Sistemas de numeração",
    intro: "Nosso jeito de escrever números é o sistema decimal, em que a posição de cada algarismo muda o seu valor. Os romanos usavam letras. Este tópico revê os dois; a aula interativa de números romanos tem um conversor para praticar.",
    blocks: [
        {
            type: "text",
            title: "Sistema decimal e valor posicional",
            paragraphs: [
                "Usamos 10 algarismos (0 a 9) e agrupamos de 10 em 10. O valor de cada algarismo depende da **posição**: em **3 572**, o 3 vale 3 000, o 5 vale 500, o 7 vale 70 e o 2 vale 2.",
                "Por isso o sistema é chamado de **decimal** (de 10 em 10) e **posicional**.",
            ],
        },
        {
            type: "table",
            title: "As ordens do número 3 572",
            headers: ["Unidade de milhar", "Centena", "Dezena", "Unidade"],
            rows: [
                ["3", "5", "7", "2"],
                ["3 000", "500", "70", "2"],
            ],
        },
        {
            type: "example",
            title: "Exemplo 1 · Valor posicional",
            statement: "No número 48 126, qual é o valor do algarismo 8?",
            steps: ["Da direita para a esquerda: 6 unidades, 2 dezenas, 1 centena, 8 unidades de milhar, 4 dezenas de milhar.", "O 8 está na unidade de milhar."],
            answer: "8 000",
        },
        {
            type: "table",
            title: "Números romanos",
            headers: ["I", "V", "X", "L", "C", "D", "M"],
            rows: [["1", "5", "10", "50", "100", "500", "1 000"]],
        },
        {
            type: "list",
            title: "Regras dos números romanos",
            items: [
                "Letra igual ou menor **à direita** soma: VI = 6, XV = 15.",
                "I, X ou C **à esquerda** de uma maior subtrai: IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900.",
                "I, X, C e M podem se repetir **até 3 vezes** seguidas: III = 3, XXX = 30.",
                "V, L e D **nunca** se repetem.",
            ],
        },
        {
            type: "example",
            title: "Exemplo 2 · Romanos",
            statement: "Escreva 2024 em números romanos.",
            steps: ["2000 = MM.", "20 = XX.", "4 = IV."],
            answer: "MMXXIV",
        },
    ],
    questions: [
        q("No número 5 382, qual é o valor do algarismo 3?", ["3", "30", "300", "3 000"], "C", "O 3 está na casa das centenas, então vale 300."),
        q(
            "Como se escreve “dois mil e quarenta e cinco”?",
            ["2 405", "2 045", "20 045", "2 450"],
            "B",
            "Dois mil (2), nenhuma centena (0), quatro dezenas (4) e cinco unidades (5): 2 045.",
        ),
        q(
            "Por que nosso sistema é chamado de decimal?",
            ["Porque usa vírgula", "Porque agrupa de 10 em 10", "Porque foi criado em 10 d.C.", "Porque tem 10 letras"],
            "B",
            "Contamos em grupos de 10: 10 unidades formam uma dezena, 10 dezenas formam uma centena, e assim por diante.",
        ),
        q("Qual número é formado por 4 centenas, 0 dezenas e 7 unidades?", ["47", "407", "470", "4 007"], "B", "4 centenas = 400, 0 dezenas = 0, 7 unidades = 7. Total: 407."),
        q("Quanto vale XIV?", ["16", "14", "9", "4"], "B", "X = 10 e IV = 4. 10 + 4 = 14."),
        q("Como se escreve 9 em números romanos?", ["VIIII", "IX", "XI", "VIV"], "B", "O I antes do X subtrai: 10 − 1 = 9. Não se repete uma letra 4 vezes."),
        q("Quanto vale XC?", ["110", "90", "60", "40"], "B", "X antes de C subtrai: 100 − 10 = 90."),
        q("Qual letra romana NUNCA se repete?", ["I", "X", "V", "C"], "C", "V, L e D nunca se repetem. I, X, C e M podem aparecer até 3 vezes seguidas."),
        q("O século XIX corresponde ao número:", ["14", "19", "21", "11"], "B", "X = 10 e IX = 9. 10 + 9 = 19."),
        q("Como se escreve 2026 em números romanos?", ["MMXXVI", "MMXXIV", "MMXVI", "MMXXXVI"], "A", "2000 = MM, 20 = XX, 6 = VI. Juntando: MMXXVI."),
    ],
});

export const STUDY_CHARTS = makeStudy(S, {
    id: "charts-and-probability",
    title: "Gráficos e probabilidade",
    intro: "Tabelas e gráficos organizam informações para a gente comparar rápido. Probabilidade é a chance de algo acontecer, como tirar um número num dado.",
    blocks: [
        {
            type: "text",
            title: "Lendo tabelas e gráficos",
            paragraphs: [
                "Comece pelo **título** (do que trata), depois veja o que cada **eixo** ou **coluna** representa e a **fonte**. Só então compare os valores.",
                "No **gráfico de barras**, quanto mais alta (ou mais comprida) a barra, maior o valor.",
            ],
        },
        {
            type: "table",
            title: "Exemplo: esporte preferido do 6º ano",
            headers: ["Esporte", "Alunos"],
            rows: [
                ["Futebol", "14"],
                ["Vôlei", "8"],
                ["Basquete", "5"],
                ["Natação", "3"],
            ],
        },
        {
            type: "example",
            title: "Exemplo 1 · Ler a tabela",
            statement: "Na tabela acima, quantos alunos responderam e quantos a mais preferem futebol do que vôlei?",
            steps: ["Total: 14 + 8 + 5 + 3 = 30 alunos.", "Diferença: 14 − 8 = 6."],
            answer: "30 alunos responderam; 6 a mais preferem futebol.",
        },
        {
            type: "text",
            title: "Probabilidade",
            paragraphs: [
                "A chance de um evento é: **casos favoráveis ÷ casos possíveis**. Num dado comum há 6 casos possíveis (1, 2, 3, 4, 5 e 6).",
                "Se todos os casos são favoráveis, o evento é **certo**; se nenhum é, é **impossível**.",
            ],
        },
        {
            type: "example",
            title: "Exemplo 2 · Dado",
            statement: "Qual é a chance de sair um número maior que 4 ao lançar um dado?",
            steps: ["Maiores que 4: 5 e 6, ou seja, 2 casos favoráveis.", "Casos possíveis: 6."],
            answer: "2 em 6, que é o mesmo que 1 em 3 (1/3).",
        },
        {
            type: "example",
            title: "Exemplo 3 · Saquinho",
            statement: "Um saquinho tem 3 bolas vermelhas e 7 azuis. Tirando uma sem olhar, qual cor é mais provável?",
            steps: ["Total: 10 bolas.", "Azul: 7 em 10. Vermelha: 3 em 10."],
            answer: "Azul, com chance de 7 em 10.",
        },
    ],
    questions: [
        q(
            "Na tabela do exemplo (futebol 14, vôlei 8, basquete 5, natação 3), qual esporte é o menos preferido?",
            ["Futebol", "Vôlei", "Basquete", "Natação"],
            "D",
            "Natação tem o menor número: 3 alunos.",
        ),
        q("Na mesma tabela, quantos alunos preferem vôlei ou basquete?", ["13", "3", "40", "8"], "A", "8 + 5 = 13 alunos."),
        q(
            "Num gráfico de barras, a barra mais alta representa:",
            ["O menor valor", "O maior valor", "O título", "A fonte"],
            "B",
            "A altura da barra mostra o valor: a mais alta tem o maior valor.",
        ),
        q(
            "Qual é a primeira coisa a observar num gráfico?",
            ["A cor das barras", "O título, para saber do que ele trata", "A barra menor", "O número da página"],
            "B",
            "O título diz o assunto; sem ele não dá para interpretar os números.",
        ),
        q("Ao lançar um dado comum, quantos resultados são possíveis?", ["2", "4", "6", "12"], "C", "As faces vão de 1 a 6: são 6 resultados possíveis."),
        q("Qual é a chance de sair o número 3 num dado comum?", ["1 em 6", "3 em 6", "1 em 3", "6 em 6"], "A", "Só uma face tem o número 3, entre 6 faces: 1 em 6."),
        q(
            "Ao jogar uma moeda, qual é a chance de dar cara?",
            ["1 em 4", "1 em 2", "2 em 2", "Nenhuma"],
            "B",
            "A moeda tem dois lados (cara e coroa): 1 chance em 2, ou seja, metade.",
        ),
        q("Tirar um número 7 num dado comum (de 1 a 6) é um evento:", ["Certo", "Provável", "Impossível", "Muito provável"], "C", "Não existe face 7, então é impossível."),
        q(
            "Num saquinho com 5 bolas verdes e 5 amarelas, a chance de tirar verde é:",
            ["Maior que a de amarela", "Menor que a de amarela", "Igual à de amarela", "Zero"],
            "C",
            "Há a mesma quantidade de cada cor: as chances são iguais, 5 em 10 para cada.",
        ),
        q("Qual é a chance de sair um número par num dado comum?", ["1 em 6", "2 em 6", "3 em 6", "4 em 6"], "C", "Pares: 2, 4 e 6. São 3 casos em 6, ou seja, metade."),
    ],
});
