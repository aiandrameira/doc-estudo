import { z } from "zod";

import { periodSchema } from "./period.schema";

export const gradeSchema = z.object({
    id: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    periods: z.array(periodSchema),
});

export type GradeDto = z.infer<typeof gradeSchema>;

export const makeGrade = (data: unknown): GradeDto => gradeSchema.parse(data);
