export const tabs = [
    // { label: "Resume", href: "/" },
    { label: "Dashboard", href: "/dashboard", key: "d" },
    { label: "Finance", href: "/finance", key: "f" },
    { label: "Notes", href: "/notes", key: "n" },
    { label: "Tasks", href: "/tasks", key: "t" },
];

export const isTextField = (target: HTMLElement) => {
    return target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
};

export const skipShortcut = (e: KeyboardEvent) => {
    return e.ctrlKey || e.metaKey || e.altKey || e.repeat || isTextField(e.target as HTMLElement);
};
