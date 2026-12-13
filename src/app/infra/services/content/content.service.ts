import { Injectable } from "@angular/core";
import type { ContentRepository } from "@domain/repositories";
import { GradeDto, makeGrade, PeriodDto } from "@domain/schemas";
import { Observable, of } from "rxjs";

import { GRADES } from "../../data";

@Injectable({ providedIn: "root" })
export class ContentService implements ContentRepository {
    readonly #grades: GradeDto[] = GRADES.map(grade => makeGrade(grade));

    find(): Observable<GradeDto[]> {
        return of(this.#grades);
    }

    get(gradeId: string): Observable<GradeDto | null> {
        return of(this._findGrade(gradeId));
    }

    getByPeriod(gradeId: string, periodId: string): Observable<PeriodDto | null> {
        return of(this._findPeriod(gradeId, periodId));
    }

    snapshotGrades(): GradeDto[] {
        return this.#grades;
    }

    snapshotPeriod(gradeId: string, periodId: string): PeriodDto | null {
        return this._findPeriod(gradeId, periodId);
    }

    private _findGrade(gradeId: string): GradeDto | null {
        return this.#grades.find(grade => grade.id === gradeId) ?? null;
    }

    private _findPeriod(gradeId: string, periodId: string): PeriodDto | null {
        return this._findGrade(gradeId)?.periods.find(period => period.id === periodId) ?? null;
    }
}
