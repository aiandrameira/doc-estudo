import { z } from "zod";

import { questionSetSchema } from "./question-set.schema";

export const practiceRoundSchema = z.object({
    id: z.string().min(1),
    title: z.string().min(1),
    isNew: z.boolean(),
    sets: z.array(questionSetSchema).min(1),
});

export type PracticeRoundDto = z.infer<typeof practiceRoundSchema>;
