import { Route } from "@angular/router";
import { AppShell } from "@core/ui";
import { SIDENAV_MODULES } from "@infra/config";

export const appRoutes: Route[] = [
    {
        path: "",
        component: AppShell,
        data: { groups: SIDENAV_MODULES, breadcrumb: "Início", icon: "home" },
        children: [
            {
                path: "",
                loadChildren: () => import("./views/home/home.routes").then(m => m.homeRoutes),
            },
            {
                path: "grade",
                loadChildren: () => import("./views/grade/grade.routes").then(m => m.gradeRoutes),
            },
        ],
    },
    { path: "**", redirectTo: "" },
];
