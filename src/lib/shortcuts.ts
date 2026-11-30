export const tabs = [
    // { label: "Resume", href: "/" },
    { label: "Dashboard", href: "/dashboard", icon: "\u{F0A1D}", key: "d" },
    { label: "Finance", href: "/finance", icon: "\u{F0BDD}", key: "f" },
    { label: "Notes", href: "/notes", icon: "\u{F11D7}", key: "n" },
    { label: "Tasks", href: "/tasks", icon: "\u{F0135}", key: "t" },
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
