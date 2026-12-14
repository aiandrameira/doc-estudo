import { Pipe, PipeTransform } from "@angular/core";

const ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/** Escapa o HTML e converte `**negrito**` em `<strong>`. Use com `[innerHTML]`. */
export function richText(value: string): string {
    return value.replace(/[&<>"']/g, char => ESCAPES[char]).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

@Pipe({ name: "richText" })
export class RichTextPipe implements PipeTransform {
    transform(value: string): string {
        return richText(value);
    }
}
