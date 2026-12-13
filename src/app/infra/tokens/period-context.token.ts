import { InjectionToken } from "@angular/core";

export type PeriodContext = {
    gradeId: string;
    periodId: string;
};

export const PERIOD_CONTEXT = new InjectionToken<PeriodContext>("PERIOD_CONTEXT");
