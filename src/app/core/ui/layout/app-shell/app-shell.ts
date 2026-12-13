import { ChangeDetectionStrategy, Component, input } from "@angular/core";

import { Sidenav, SidenavGroup } from "../sidenav";

@Component({
    selector: "ai-app-shell",
    imports: [Sidenav],
    template: `<ai-sidenav [groups]="groups()" />`,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppShell {
    groups = input<SidenavGroup[]>([]);
}
