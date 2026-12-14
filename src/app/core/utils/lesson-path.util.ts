/** Caminho da aula: dentro da matéria quando o período tem essa matéria, senão direto no período. */
export function lessonPath(basePath: string, subjects: readonly string[], lesson: { id: string; subject: string }): string {
    return subjects.includes(lesson.subject) ? `${basePath}/subject/${lesson.subject}/lesson/${lesson.id}` : `${basePath}/lesson/${lesson.id}`;
}
