import { z } from "zod";

import { TpLesson, TpPriority } from "../enums";
import { studySchema } from "./study.schema";

export const topicSchema = z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    priority: z.enum(TpPriority),
    /** Quando existe, o tópico ganha uma página com explicação, exemplos e questões. */
    study: studySchema.optional(),
    /** Aula interativa ligada ao tópico (ex.: Frações). */
    lesson: z.enum(TpLesson).optional(),
});

export type TopicDto = z.infer<typeof topicSchema>;
