import type { Observable } from "rxjs";

import type { GradeDto, PeriodDto } from "../schemas";

export interface ContentRepository {
    find(): Observable<GradeDto[]>;
    get(gradeId: string): Observable<GradeDto | null>;
    getByPeriod(gradeId: string, periodId: string): Observable<PeriodDto | null>;
}
