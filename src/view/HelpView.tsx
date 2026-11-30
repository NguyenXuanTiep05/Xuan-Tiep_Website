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
            <p className="mb-8 max-w-2xl text-(--text-muted)">
                Shortcuts work anywhere outside a text field. For two-key
                shortcuts, press the keys one after the other.
            </p>
            <div className="slide-in grid grid-cols-2 items-start gap-6 max-laptop:grid-cols-1">
                {sections.map((section) => (
                    <section key={section.title} className="card">
                        <h2 className="card-header">
                            <span>{section.icon}</span>
                            {section.title}
                        </h2>
                        <ul className="px-2 pb-2">
                            {section.shortcuts.map((shortcut) => (
                                <li
                                    key={shortcut.label}
                                    className="flex items-center gap-4 px-2 py-1.5 text-(--text-lighter) hover:bg-(--bg-light)"
                                >
                                    {shortcut.label}
                                    <span className="ml-auto flex items-center gap-1 text-(--text-muted)">
                                        {shortcut.keys.map((key) => (
                                            <kbd
                                                key={key}
                                                className="min-w-6 bg-(--highlight) px-1.5 text-center text-(--text)"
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
