import { z } from "zod";

import { TpLesson, TpSubject } from "../enums";
import { questionSetSchema } from "./question-set.schema";

export const lessonSchema = z.object({
    id: z.enum(TpLesson),
    subject: z.enum(TpSubject),
    title: z.string().min(1),
    description: z.string().min(1),
    quiz: questionSetSchema,
});

export type LessonDto = z.infer<typeof lessonSchema>;
