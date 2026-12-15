import { makeQuestionSet, q } from "../../../helpers";

const F = "/figures/medidas";

export const LENGTH_PERIMETER_QUIZ = makeQuestionSet({
    id: "lesson-length-perimeter",
    title: "Questões de comprimento e perímetro",
    sections: [
        { title: "km, m, cm e mm · 1 a 8", start: 0 },
        { title: "Perímetro · 9 a 16", start: 8 },
        { title: "Desafio · 17 a 20", start: 16 },
    ],
    questions: [
        q("Quantos metros há em 1 km?", ["10 m", "100 m", "1 000 m", "10 000 m"], "C", "Do km para o m descemos 3 degraus (km → hm → dam → m): × 10 × 10 × 10 = × 1 000."),
        q("Quantos metros há em 3,5 km?", ["35 m", "350 m", "3 500 m", "35 000 m"], "C", "km para m: × 1 000. Andando a vírgula 3 casas para a direita: 3,5 → 3 500 m."),
        q(
            "Quantos quilômetros são 750 m?",
            ["7,5 km", "0,75 km", "75 km", "0,075 km"],
            "B",
            "m para km: ÷ 1 000. Andando a vírgula 3 casas para a esquerda: 750 → 0,750 = 0,75 km.",
        ),
        q("Quantos centímetros há em 2,4 m?", ["24 cm", "240 cm", "2 400 cm", "0,24 cm"], "B", "m para cm: × 100. 2,4 × 100 = 240 cm."),
        q("Uma régua tem 30 cm. Quantos milímetros ela tem?", ["3 mm", "300 mm", "3 000 mm", "30 mm"], "B", "cm para mm: × 10. 30 × 10 = 300 mm."),
        q(
            "Qual unidade é mais adequada para medir a distância entre duas cidades?",
            ["Milímetro", "Centímetro", "Metro", "Quilômetro"],
            "D",
            "Distâncias grandes, como entre cidades, são medidas em quilômetros.",
        ),
        q(
            "Qual medida é a maior?",
            ["1,2 km", "900 m", "1 150 m", "12 000 cm"],
            "A",
            "Passe tudo para metros: 1,2 km = 1 200 m; 900 m; 1 150 m; 12 000 cm = 120 m (÷ 100). A maior é 1,2 km.",
        ),
        q(
            "Observe o trajeto de Davi da casa até a escola. Qual é a distância total?",
            ["2 500 m", "2,05 km", "800 m", "4 km"],
            "A",
            "Passe tudo para metros: 450 + 1 200 (1,2 km) + 350 + 500 (0,5 km) = 2 500 m, que é o mesmo que 2,5 km.",
            { figure: { src: `${F}/trajeto-escola.svg`, alt: "Trajeto da casa até a escola em quatro trechos: 450 m, 1,2 km, 350 m e 0,5 km." } },
        ),
        q(
            "O que é o perímetro de uma figura?",
            ["A medida da sua superfície", "A soma das medidas de todos os lados (o contorno)", "O maior lado", "O número de lados"],
            "B",
            "Perímetro é a medida do contorno: some todos os lados.",
        ),
        q("Qual é o perímetro de um retângulo de 9 cm por 4 cm?", ["13 cm", "26 cm", "36 cm", "18 cm"], "B", "9 + 4 + 9 + 4 = 26 cm. (36 cm² seria a área.)"),
        q("Qual é o perímetro de um quadrado de lado 7 cm?", ["14 cm", "21 cm", "28 cm", "49 cm"], "C", "O quadrado tem 4 lados iguais: 4 × 7 = 28 cm."),
        q("Observe o triângulo da figura. Qual é o seu perímetro?", ["14 cm", "20 cm", "48 cm", "12 cm"], "B", "Some os três lados: 6 + 6 + 8 = 20 cm.", {
            figure: { src: `${F}/poligonos.svg`, alt: "Triângulo com lados 6 cm, 6 cm e 8 cm e pentágono regular com 4 cm em cada lado." },
        }),
        q(
            "Na mesma figura, o pentágono regular tem 4 cm em cada lado. Qual é o seu perímetro?",
            ["9 cm", "16 cm", "20 cm", "24 cm"],
            "C",
            "Pentágono tem 5 lados. Sendo regular, todos medem 4 cm: 5 × 4 = 20 cm.",
            { figure: { src: `${F}/poligonos.svg`, alt: "Triângulo com lados 6 cm, 6 cm e 8 cm e pentágono regular com 4 cm em cada lado." } },
        ),
        q(
            "A figura em L tem dois lados sem medida. Qual é o perímetro da figura?",
            ["28 m", "35 m", "40 m", "96 m"],
            "C",
            "Lados que faltam: 12 − 5 = 7 m e 8 − 3 = 5 m. Perímetro: 5 + 3 + 7 + 5 + 12 + 8 = 40 m.",
            { figure: { src: `${F}/figura-l-faltando.svg`, alt: "Figura em L com lados 5 m, 3 m, um lado horizontal sem medida, um lado vertical sem medida, 12 m e 8 m." } },
        ),
        q("Um quadrado tem perímetro de 36 cm. Quanto mede cada lado?", ["6 cm", "9 cm", "12 cm", "18 cm"], "B", "Os 4 lados são iguais: 36 ÷ 4 = 9 cm."),
        q(
            "Um retângulo tem 10 cm de comprimento e perímetro de 30 cm. Qual é a largura?",
            ["5 cm", "10 cm", "15 cm", "20 cm"],
            "A",
            "Comprimento + largura = metade do perímetro = 15. Então a largura é 15 − 10 = 5 cm.",
        ),
        q(
            "O terreno da figura será cercado, deixando o espaço do portão. Quantos metros de cerca serão necessários?",
            ["64 m", "61 m", "67 m", "240 m"],
            "B",
            "Perímetro: 20 + 12 + 20 + 12 = 64 m. Tirando o portão de 3 m: 64 − 3 = 61 m.",
            { figure: { src: `${F}/terreno-portao.svg`, alt: "Terreno retangular de 20 m por 12 m com um portão de 3 m na frente." } },
        ),
        q(
            "Se o mesmo terreno (com o portão de 3 m) for cercado com 3 voltas de arame, quantos metros de arame serão necessários?",
            ["183 m", "192 m", "64 m", "61 m"],
            "A",
            "Uma volta sem o portão: 61 m. Três voltas: 3 × 61 = 183 m.",
            { figure: { src: `${F}/terreno-portao.svg`, alt: "Terreno retangular de 20 m por 12 m com um portão de 3 m na frente." } },
        ),
        q(
            "Lia deu 5 voltas correndo em torno da quadra da figura. Quantos quilômetros ela correu?",
            ["0,6 km", "1,2 km", "6 km", "0,12 km"],
            "A",
            "Uma volta: 40 + 20 + 40 + 20 = 120 m. Cinco voltas: 600 m = 0,6 km.",
            { figure: { src: `${F}/quadra.svg`, alt: "Quadra retangular de 40 m por 20 m." } },
        ),
        q(
            "Uma moldura retangular tem 1 m de comprimento e 60 cm de largura. Qual é o perímetro em centímetros?",
            ["160 cm", "320 cm", "122 cm", "6 000 cm"],
            "B",
            "Converta antes: 1 m = 100 cm. Perímetro: 100 + 60 + 100 + 60 = 320 cm. (Somar 1 + 60 sem converter é o erro mais comum.)",
        ),
    ],
});
