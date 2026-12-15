import type { TpSubject } from "@domain/enums";
import { OPTION_LETTERS, type OptionLetter, type QuestionDto, type StudyBlockDto, type StudyDto } from "@domain/schemas";

export type QuestionInput = Omit<QuestionDto, "id">;

/** Cria uma questão; o id é dado pela posição. `extra` traz figura ou tabela, como nas provas. */
export const q = (
    prompt: string,
    options: QuestionDto["options"],
    answer: OptionLetter,
    explanation: string,
    extra: Pick<QuestionDto, "figure" | "table" | "passage"> = {},
): QuestionInput => ({
    prompt,
    options,
    answer,
    explanation,
    ...extra,
});

/** Hash simples e estável (FNV-1a) para posicionar a resposta sempre no mesmo lugar. */
function stableHash(text: string): number {
    let hash = 2166136261;
    for (const char of text) {
        hash ^= char.charCodeAt(0);
        hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
}

const SEQUENCE_LABEL = /^((I{1,3}|IV)|[A-D]|(Situação|Item|Copo|Figura) \d+)$/;

/** Troca a alternativa correta de lugar para que as respostas não se concentrem numa letra só. */
export function balanceAnswer(question: QuestionInput, seed: string): QuestionInput {
    // Alternativas que são rótulos em sequência (I a IV, A a D, “Item 1”…) ficam na ordem original.
    if (question.options.every(option => SEQUENCE_LABEL.test(option.trim()))) return question;
    const from = OPTION_LETTERS.indexOf(question.answer);
    const to = stableHash(seed) % OPTION_LETTERS.length;
    if (from === to) return question;
    const options = [...question.options] as QuestionDto["options"];
    [options[from], options[to]] = [options[to], options[from]];
    return { ...question, options, answer: OPTION_LETTERS[to] };
}

/** Monta o conteúdo de estudo de um tópico com o questionário no final. */
export function makeStudy(subject: TpSubject, data: { id: string; title: string; intro: string; blocks: StudyBlockDto[]; questions: QuestionInput[] }): StudyDto {
    return {
        id: data.id,
        intro: data.intro,
        blocks: data.blocks,
        quiz: {
            id: `study-${data.id}`,
            title: `Questões · ${data.title}`,
            subject,
            isReinforcement: false,
            sections: [],
            questions: data.questions.map((question, index) => ({ id: String(index + 1), ...balanceAnswer(question, `${data.id}-${index}`) })),
        },
    };
}
