import type { AiIconType } from "@aiandralves/ai-ui";

/** Item do menu: um link (`path`) ou uma pasta com submenu (`children`). */
export type SidenavItem = {
    icon: AiIconType;
    label: string;
    path?: string;
    exact?: boolean;
    children?: SidenavItem[];
};

export type SidenavGroup = {
    label: string;
    items: SidenavItem[];
};
