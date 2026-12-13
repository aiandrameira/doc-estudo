import { z } from "zod";

import { optionLetterSchema } from "./question.schema";

export const examClockSchema = z.object({
    elapsedMs: z.number().min(0),
    runningSince: z.number().nullable(),
});

export const progressSchema = z.object({
    answers: z.record(z.string(), z.record(z.string(), optionLetterSchema)),
    graded: z.record(z.string(), z.boolean()),
    done: z.record(z.string(), z.array(z.string())),
    examClock: z.record(z.string(), examClockSchema),
});

export type ExamClockDto = z.infer<typeof examClockSchema>;
export type ProgressDto = z.infer<typeof progressSchema>;

export const makeProgress = (data: unknown): ProgressDto => {
    const parsed = progressSchema.safeParse(data);
    return parsed.success ? parsed.data : { answers: {}, graded: {}, done: {}, examClock: {} };
};
