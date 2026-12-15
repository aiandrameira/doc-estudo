import { z } from "zod";

import { TpPeriod } from "../enums";
import { examSchema } from "./exam.schema";
import { lessonSchema } from "./lesson.schema";
import { periodSubjectSchema } from "./period-subject.schema";
import { practiceRoundSchema } from "./practice-round.schema";
import { scheduleDaySchema } from "./schedule.schema";

export const periodSchema = z.object({
    id: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    type: z.enum(TpPeriod),
    startDate: z.iso.date(),
    /** Sem `endDate`, o período continua aberto. */
    endDate: z.iso.date().optional(),
    /** Sem `examDate`, a prova aparece como “data a definir”. */
    examDate: z.iso.date().optional(),
    tip: z.string().optional(),
    schedule: z.array(scheduleDaySchema),
    subjects: z.array(periodSubjectSchema).min(1),
    lessons: z.array(lessonSchema),
    exam: examSchema.optional(),
    practices: z.array(practiceRoundSchema),
});

export type PeriodDto = z.infer<typeof periodSchema>;
