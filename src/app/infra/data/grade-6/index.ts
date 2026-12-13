import type { GradeDto } from "@domain/schemas";

import { DECEMBER_EXAM } from "./december-exam";

export const GRADE_6: GradeDto = {
    id: "6",
    title: "6º ano",
    description: "Ensino Fundamental II · 2026",
    periods: [DECEMBER_EXAM],
};
