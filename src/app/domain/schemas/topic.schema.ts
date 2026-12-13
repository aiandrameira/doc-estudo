import { z } from "zod";

import { TpPriority } from "../enums";

export const topicSchema = z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    priority: z.enum(TpPriority),
});

export type TopicDto = z.infer<typeof topicSchema>;
