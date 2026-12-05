import { tabs } from "@/lib/shortcuts";
import PageHeader from "@/components/shared/PageHeader";

const sections = [
    {
        title: "Navigation",
        shortcuts: [
            ...tabs.map((tab) => ({ keys: ["g", tab.key], label: tab.label })),
            { keys: ["?"], label: "Help" },
        ],
    },
    {
        title: "Finance",
        shortcuts: [
            { keys: ["a"], label: "Add record (focus amount)" },
            { keys: ["i"], label: "Switch to income" },
            { keys: ["e"], label: "Switch to expense" },
            { keys: ["c"], label: "Choose category" },
            { keys: ["j", "k"], label: "Move in category list" },
            { keys: ["1-9"], label: "Pick category by number" },
            { keys: ["Enter"], label: "Save record" },
            { keys: ["b"], label: "Switch breakdown income / expense" },
        ],
    },
    {
        title: "Tasks",
        shortcuts: [
            { keys: ["f"], label: "Clock focus mode" },
            { keys: ["Esc"], label: "Leave focus mode" },
        ],
    },
    {
        title: "General",
        shortcuts: [{ keys: ["Esc"], label: "Leave the current input" }],
    },
];

const HelpView = () => {
    return (
        <div className="slide-in content-wrapper">
            <PageHeader
                title="Help"
                description="Shortcuts work anywhere outside a text field. For two-key shortcuts, press the keys one after the other."
            />
            <div className="slide-in grid flex-1 min-h-0 grid-cols-2 grid-rows-2 gap-x-10 gap-y-8 max-laptop:flex-none max-laptop:grid-cols-1 max-laptop:grid-rows-none">
                {sections.map((section) => (
                    <section key={section.title} className="flex min-h-0 flex-col">
                        <h2 className="heading">{section.title}</h2>
                        <ul className="min-h-0 overflow-y-auto no-scrollbar">
                            {section.shortcuts.map((shortcut) => (
                                <li
                                    key={shortcut.label}
                                    className="flex items-center gap-4 px-2 py-1.5 text-(--text-lighter) hover:bg-(--bg-light)"
                                >
                                    {shortcut.label}
                                    <span className="ml-auto flex items-center gap-1">
                                        {shortcut.keys.map((key) => (
                                            <kbd
                                                key={key}
                                                className="min-w-6 border border-(--border) bg-(--bg-light) px-1.5 py-0.5 text-center font-mono text-xs text-(--text)"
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
