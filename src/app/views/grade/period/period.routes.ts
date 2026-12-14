import type { Route } from "@angular/router";
import { TpSubject, tpSubjectMap } from "@domain/enums";
import type { GradeDto, PeriodDto } from "@domain/schemas";
import { PeriodFacade } from "@infra/facades";
import { PERIOD_CONTEXT } from "@infra/tokens";

function subjectLabel(subject: TpSubject): string {
    return tpSubjectMap.get(subject)?.label ?? subject;
}

function childRoutes(period: PeriodDto): Route[] {
    return [
        {
            path: "",
            title: period.title,
            loadComponent: () => import("./pages/overview-period/overview-period.page").then(c => c.OverviewPeriodPage),
        },
        {
            path: "schedule",
            title: "Cronograma",
            data: { breadcrumb: "Cronograma", icon: "calendar-check" },
            loadComponent: () => import("./pages/schedule-period/schedule-period.page").then(c => c.SchedulePeriodPage),
        },
        ...period.subjects.map(item => ({
            path: `subject/${item.subject}`,
            data: { breadcrumb: subjectLabel(item.subject) },
            children: [
                {
                    path: "",
                    title: subjectLabel(item.subject),
                    data: { subjectId: item.subject },
                    loadComponent: () => import("./pages/subject-period/subject-period.page").then(c => c.SubjectPeriodPage),
                },
                ...period.lessons
                    .filter(lesson => lesson.subject === item.subject)
                    .map(lesson => ({
                        path: `lesson/${lesson.id}`,
                        title: lesson.title,
                        data: { breadcrumb: lesson.title, lessonId: lesson.id },
                        loadComponent: () => import("./pages/lesson-period/lesson-period.page").then(c => c.LessonPeriodPage),
                    })),
                ...item.topics.flatMap(topic =>
                    topic.study
                        ? [
                              {
                                  path: `topic/${topic.study.id}`,
                                  title: topic.title,
                                  data: { breadcrumb: topic.title, subjectId: item.subject, topicId: topic.study.id },
                                  loadComponent: () => import("./pages/study-period/study-period.page").then(c => c.StudyPeriodPage),
                              },
                          ]
                        : [],
                ),
            ],
        })),
        ...period.lessons
            .filter(lesson => !period.subjects.some(item => item.subject === lesson.subject))
            .map(lesson => ({
                path: `lesson/${lesson.id}`,
                title: lesson.title,
                data: { breadcrumb: lesson.title, lessonId: lesson.id },
                loadComponent: () => import("./pages/lesson-period/lesson-period.page").then(c => c.LessonPeriodPage),
            })),
        ...(period.exam
            ? [
                  {
                      path: "exam",
                      title: period.exam.title,
                      data: { breadcrumb: period.exam.title },
                      loadComponent: () => import("./pages/exam-period/exam-period.page").then(c => c.ExamPeriodPage),
                  },
              ]
            : []),
        {
            path: "practice",
            data: { breadcrumb: "Treino extra" },
            children: [
                {
                    path: "",
                    title: "Treino extra",
                    loadComponent: () => import("./pages/practice-period/practice-period.page").then(c => c.PracticePeriodPage),
                },
                ...period.practices.flatMap(round =>
                    round.sets.map(set => ({
                        path: `${round.id}/${set.subject}`,
                        title: `${round.title} · ${set.title}`,
                        data: { breadcrumb: `${round.title} · ${set.title}`, roundId: round.id, setId: set.id },
                        loadComponent: () => import("./pages/practice-set/practice-set.page").then(c => c.PracticeSetPage),
                    })),
                ),
            ],
        },
        {
            path: "review",
            title: "Revisar erros",
            data: { breadcrumb: "Revisar erros" },
            loadComponent: () => import("./pages/review-period/review-period.page").then(c => c.ReviewPeriodPage),
        },
    ];
}

export function periodRoutes(grade: GradeDto, period: PeriodDto): Route {
    return {
        path: period.id,
        data: { breadcrumb: period.title, icon: "calendar" },
        providers: [{ provide: PERIOD_CONTEXT, useValue: { gradeId: grade.id, periodId: period.id } }, PeriodFacade],
        children: childRoutes(period),
    };
}
