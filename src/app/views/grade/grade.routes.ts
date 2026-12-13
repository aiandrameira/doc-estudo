import type { Route } from "@angular/router";
import { GRADES } from "@infra/data";

import { periodRoutes } from "./period/period.routes";

export const gradeRoutes: Route[] = GRADES.map(grade => ({
    path: grade.id,
    data: { breadcrumb: grade.title, icon: "graduation-cap" },
    children: [{ path: "", pathMatch: "full" as const, redirectTo: grade.periods[0] ? grade.periods[0].id : "/" }, ...grade.periods.map(period => periodRoutes(grade, period))],
}));
