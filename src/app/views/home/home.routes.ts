import type { Route } from "@angular/router";

export const homeRoutes: Route[] = [
    {
        path: "",
        title: "Doc Estudo",
        loadComponent: () => import("./pages/home/home.page").then(c => c.HomePage),
    },
];
