import { z } from "zod";

import { TpSubject } from "../enums";
import { questionSchema } from "./question.schema";

export const questionSectionSchema = z.object({
    title: z.string().min(1),
    start: z.number().int().min(0),
    subject: z.enum(TpSubject).optional(),
});

export const questionSetSchema = z.object({
    id: z.string().min(1),
    title: z.string().min(1),
    description: z.string().optional(),
    subject: z.enum(TpSubject).optional(),
    isReinforcement: z.boolean(),
    sections: z.array(questionSectionSchema),
    questions: z.array(questionSchema).min(1),
});

export type QuestionSectionDto = z.infer<typeof questionSectionSchema>;
export type QuestionSetDto = z.infer<typeof questionSetSchema>;

export const makeQuestionSet = (data: unknown): QuestionSetDto => questionSetSchema.parse(data);
