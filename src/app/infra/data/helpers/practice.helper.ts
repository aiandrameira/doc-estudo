import { TpSubject, tpSubjectMap } from "@domain/enums";
import type { PracticeRoundDto, QuestionSetDto } from "@domain/schemas";

import { balanceAnswer, type QuestionInput } from "./study.helper";

/** Monta uma rodada do Treino extra: um questionário por matéria, com as respostas bem distribuídas entre A, B, C e D. */
export function makeRound(data: { id: string; title: string; isNew: boolean; sets: Partial<Record<TpSubject, QuestionInput[]>> }): PracticeRoundDto {
    return {
        id: data.id,
        title: data.title,
        isNew: data.isNew,
        sets: Object.entries(data.sets).map(([subject, questions]) => ({
            id: `${data.id}-${subject}`,
            title: tpSubjectMap.get(subject as TpSubject)?.label ?? subject,
            subject: subject as TpSubject,
            isReinforcement: false,
            sections: [],
            questions: (questions ?? []).map((question, index) => ({ id: String(index + 1), ...balanceAnswer(question, `${data.id}-${subject}-${index}`) })),
        })),
    };
}

/** Monta um questionário avulso (ex.: de uma aula), com as respostas bem distribuídas. */
export function makeQuestionSet(data: { id: string; title: string; subject?: TpSubject; sections?: QuestionSetDto["sections"]; questions: QuestionInput[] }): QuestionSetDto {
    return {
        id: data.id,
        title: data.title,
        ...(data.subject ? { subject: data.subject } : {}),
        isReinforcement: false,
        sections: data.sections ?? [],
        questions: data.questions.map((question, index) => ({ id: String(index + 1), ...balanceAnswer(question, `${data.id}-${index}`) })),
    };
}
