import { z } from "zod";

import { questionSetSchema } from "./question-set.schema";

/** Texto corrido. Aceita **negrito**. */
export const studyTextBlockSchema = z.object({
    type: z.literal("text"),
    title: z.string().min(1).optional(),
    paragraphs: z.array(z.string().min(1)).min(1),
});

export const studyListBlockSchema = z.object({
    type: z.literal("list"),
    title: z.string().min(1).optional(),
    ordered: z.boolean().optional(),
    items: z.array(z.string().min(1)).min(1),
});

export const studyTableBlockSchema = z.object({
    type: z.literal("table"),
    title: z.string().min(1).optional(),
    headers: z.array(z.string().min(1)).min(1),
    rows: z.array(z.array(z.string())).min(1),
});

/** Exemplo resolvido: enunciado, passos e resposta. */
export const studyExampleBlockSchema = z.object({
    type: z.literal("example"),
    title: z.string().min(1),
    statement: z.string().min(1),
    steps: z.array(z.string().min(1)).optional(),
    answer: z.string().min(1),
});

export const STUDY_CALLOUT_TONES = ["tip", "warning", "remember"] as const;

export const studyCalloutBlockSchema = z.object({
    type: z.literal("callout"),
    tone: z.enum(STUDY_CALLOUT_TONES),
    title: z.string().min(1).optional(),
    text: z.string().min(1),
});

export const studyBlockSchema = z.discriminatedUnion("type", [studyTextBlockSchema, studyListBlockSchema, studyTableBlockSchema, studyExampleBlockSchema, studyCalloutBlockSchema]);

/** Conteúdo para estudar um tópico: explicação, exemplos e questões no final. */
export const studySchema = z.object({
    id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    intro: z.string().min(1),
    blocks: z.array(studyBlockSchema).min(1),
    quiz: questionSetSchema,
});

export type StudyBlockDto = z.infer<typeof studyBlockSchema>;
export type StudyCalloutTone = (typeof STUDY_CALLOUT_TONES)[number];
export type StudyDto = z.infer<typeof studySchema>;
