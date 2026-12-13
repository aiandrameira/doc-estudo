import { AiToast } from "@aiandralves/ai-ui";
import { Component, inject } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { ThemeService } from "@infra/services";

@Component({
    selector: "app-root",
    imports: [RouterOutlet, AiToast],
    template: `
        <ai-toast />
        <router-outlet />
    `,
})
export class App {
    protected readonly theme = inject(ThemeService);
}
