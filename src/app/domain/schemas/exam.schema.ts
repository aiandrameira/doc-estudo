import { z } from "zod";

import { questionSetSchema } from "./question-set.schema";

export const examSchema = z.object({
    id: z.string().min(1),
    title: z.string().min(1),
    durationMinutes: z.number().int().positive(),
    goal: z.number().int().positive(),
    quiz: questionSetSchema,
});

export type ExamDto = z.infer<typeof examSchema>;
