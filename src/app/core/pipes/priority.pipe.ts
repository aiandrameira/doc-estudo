import { Pipe, PipeTransform } from "@angular/core";
import { TpPriority, tpPriorityMap } from "@domain/enums";

@Pipe({ name: "priority" })
export class PriorityPipe implements PipeTransform {
    transform(priority: TpPriority): { label: string; classes: string } {
        return tpPriorityMap.get(priority) ?? { label: "", classes: "" };
    }
}
