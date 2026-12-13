import { z } from "zod";

import { TpSubject } from "../enums";

export const activitySchema = z.object({
    id: z.string().min(1),
    time: z.string(),
    text: z.string().min(1),
});

export const scheduleDaySchema = z.object({
    id: z.string().min(1),
    title: z.string().min(1),
    date: z.iso.date(),
    focus: z.string().min(1),
    subjects: z.array(z.enum(TpSubject)),
    activities: z.array(activitySchema).min(1),
});

export type ActivityDto = z.infer<typeof activitySchema>;
export type ScheduleDayDto = z.infer<typeof scheduleDaySchema>;
