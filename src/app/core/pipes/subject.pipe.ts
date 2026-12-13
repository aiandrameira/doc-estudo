import { Pipe, PipeTransform } from "@angular/core";
import { SubjectMeta, TpSubject, tpSubjectMap } from "@domain/enums";

const FALLBACK: SubjectMeta = {
    label: "",
    icon: "book-open",
    tone: { text: "text-primary", soft: "bg-muted", border: "border-border", solid: "bg-primary" },
};

export function subjectMeta(subject: TpSubject | undefined | null): SubjectMeta {
    return (subject && tpSubjectMap.get(subject)) || FALLBACK;
}

@Pipe({ name: "subject" })
export class SubjectPipe implements PipeTransform {
    transform(subject: TpSubject | undefined | null): SubjectMeta {
        return subjectMeta(subject);
    }
}
