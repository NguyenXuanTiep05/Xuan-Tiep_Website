export const tabs = [
    // { label: "Resume", href: "/" },
    { label: "Dashboard", href: "/dashboard", key: "d" },
    { label: "Finance", href: "/finance", key: "f" },
    { label: "Notes", href: "/notes", key: "n" },
    { label: "Tasks", href: "/tasks", key: "t" },
];

export const isTyping = (e: KeyboardEvent) => {
    const target = e.target as HTMLElement;
    return (
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        target.isContentEditable ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
    );
};
