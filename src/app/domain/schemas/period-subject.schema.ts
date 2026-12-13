import { z } from "zod";

import { TpSubject } from "../enums";
import { questionSetSchema } from "./question-set.schema";
import { topicSchema } from "./topic.schema";

export const periodSubjectSchema = z.object({
    subject: z.enum(TpSubject),
    summary: z.string().min(1),
    topics: z.array(topicSchema),
    quiz: questionSetSchema,
});

export type PeriodSubjectDto = z.infer<typeof periodSubjectSchema>;
