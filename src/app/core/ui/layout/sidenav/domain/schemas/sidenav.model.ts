import type { AiIconType } from "@aiandralves/ai-ui";

export type SidenavItem = {
    icon: AiIconType;
    label: string;
    path: string;
    exact?: boolean;
};

export type SidenavGroup = {
    label: string;
    items: SidenavItem[];
};
