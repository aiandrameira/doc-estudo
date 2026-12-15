import { z } from "zod";

export const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

export const optionLetterSchema = z.enum(OPTION_LETTERS);

export const passageSchema = z.object({
    text: z.string().min(1),
    range: z.string().min(1),
});

/** Figura da questão (arquivo em `public/figures`). */
export const questionFigureSchema = z.object({
    src: z.string().regex(/^\/figures\/[\w/-]+\.(svg|png|jpg|webp)$/),
    alt: z.string().min(1),
    caption: z.string().optional(),
});

/** Tabela ou quadro da questão. */
export const questionTableSchema = z.object({
    headers: z.array(z.string()).min(1),
    rows: z.array(z.array(z.string())).min(1),
    caption: z.string().optional(),
});

export const questionSchema = z.object({
    id: z.string().min(1),
    prompt: z.string().min(1),
    options: z.tuple([z.string(), z.string(), z.string(), z.string()]),
    answer: optionLetterSchema,
    explanation: z.string().min(1),
    passage: passageSchema.optional(),
    figure: questionFigureSchema.optional(),
    table: questionTableSchema.optional(),
});

export type OptionLetter = z.infer<typeof optionLetterSchema>;
export type PassageDto = z.infer<typeof passageSchema>;
export type QuestionFigureDto = z.infer<typeof questionFigureSchema>;
export type QuestionTableDto = z.infer<typeof questionTableSchema>;
export type QuestionDto = z.infer<typeof questionSchema>;

export const makeQuestion = (data: unknown): QuestionDto => questionSchema.parse(data);
