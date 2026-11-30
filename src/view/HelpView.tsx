import { tabs } from "@/lib/shortcuts";

const sections = [
    {
        title: "Navigation",
        icon: "\u{F0A1D}",
        shortcuts: [
            ...tabs.map((tab) => ({ keys: ["g", tab.key], label: tab.label })),
            { keys: ["?"], label: "Help" },
        ],
    },
    {
        title: "Finance",
        icon: "\u{F0BDD}",
        shortcuts: [
            { keys: ["a"], label: "Add record (focus amount)" },
            { keys: ["i"], label: "Switch to income" },
            { keys: ["e"], label: "Switch to expense" },
            { keys: ["Enter"], label: "Save record" },
        ],
    },
    {
        title: "Tasks",
        icon: "\u{F0135}",
        shortcuts: [
            { keys: ["f"], label: "Clock focus mode" },
            { keys: ["Esc"], label: "Leave focus mode" },
        ],
    },
    {
        title: "General",
        icon: "\u{F097B}",
        shortcuts: [{ keys: ["Esc"], label: "Leave the current input" }],
    },
];

const HelpView = () => {
    return (
        <div className="slide-in content-wrapper">
            <h1 className="page-title">Help</h1>
            <p className="mb-5 text-sm text-(--text-muted)">
                Shortcuts work anywhere outside a text field. For two-key
                shortcuts, press the keys one after the other.
            </p>
            <div className="slide-in grid grid-cols-2 items-start gap-4 max-laptop:grid-cols-1">
                {sections.map((section) => (
                    <section key={section.title} className="card">
                        <h2 className="card-header">
                            <span className="text-sm leading-none">{section.icon}</span>
                            {section.title}
                        </h2>
                        <ul>
                            {section.shortcuts.map((shortcut) => (
                                <li
                                    key={shortcut.label}
                                    className="flex items-center border-t border-(--border) px-4 py-2.5 text-sm first:border-t-0"
                                >
                                    {shortcut.label}
                                    <span className="ml-auto flex gap-1">
                                        {shortcut.keys.map((key) => (
                                            <kbd
                                                key={key}
                                                className="min-w-6 border border-(--highlight) bg-(--bg-light) px-1.5 py-0.5 text-center font-mono text-xs text-(--text-lighter)"
                                            >
                                                {key}
                                            </kbd>
                                        ))}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
        </div>
    );
};

export default HelpView;
