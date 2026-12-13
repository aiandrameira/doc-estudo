import { z } from "zod";

export const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

export const optionLetterSchema = z.enum(OPTION_LETTERS);

export const passageSchema = z.object({
    text: z.string().min(1),
    range: z.string().min(1),
});

export const questionSchema = z.object({
    id: z.string().min(1),
    prompt: z.string().min(1),
    options: z.tuple([z.string(), z.string(), z.string(), z.string()]),
    answer: optionLetterSchema,
    explanation: z.string().min(1),
    passage: passageSchema.optional(),
});

export type OptionLetter = z.infer<typeof optionLetterSchema>;
export type PassageDto = z.infer<typeof passageSchema>;
export type QuestionDto = z.infer<typeof questionSchema>;

export const makeQuestion = (data: unknown): QuestionDto => questionSchema.parse(data);
