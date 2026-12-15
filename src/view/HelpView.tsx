"use client";
import { useEffect, useState } from "react";
import { tabs } from "@/lib/shortcuts";
import Frame from "@/components/shared/Frame";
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
    const [pressed, setPressed] = useState("");

    useEffect(() => {
        const handleDown = (e: KeyboardEvent) => {
            let key = e.key.toLowerCase();
            if (e.key === "Escape") {
                key = "Esc";
            }
            if (e.key === "Enter") {
                key = "Enter";
            }
            if (/^[1-9]$/.test(key)) {
                key = "1-9";
            }
            setPressed(key);
        };
        const handleUp = () => setPressed("");

        window.addEventListener("keydown", handleDown);
        window.addEventListener("keyup", handleUp);
        return () => {
            window.removeEventListener("keydown", handleDown);
            window.removeEventListener("keyup", handleUp);
        };
    }, []);

    return (
        <div className="slide-in content-wrapper">
            <PageHeader
                title="Help"
                description="Shortcuts work anywhere outside a text field. For two-key shortcuts, press the keys one after the other."
            />
            <div className="slide-in grid grid-cols-2 gap-x-10 gap-y-12 pt-3 max-laptop:gap-x-6 max-tablet:grid-cols-1">
                {sections.map((section) => (
                    <Frame key={section.title} className="flex min-h-0 flex-col px-8 pt-8 pb-5 max-phone:px-4">
                        <h2 className="plaque">{section.title}</h2>
                        <ul className="min-h-0 overflow-y-auto no-scrollbar">
                            {section.shortcuts.map((shortcut) => (
                                <li
                                    key={shortcut.label}
                                    className="flex items-center gap-2 px-2 py-1.5 text-(--text-lighter) hover:bg-(--bg-light)"
                                >
                                    {shortcut.label}
                                    <span className="h-px min-w-4 flex-1 translate-y-1.5 border-b border-dotted border-(--highlight)"></span>
                                    <span className="flex items-center gap-1">
                                        {shortcut.keys.map((key) => (
                                            <kbd key={key} className={pressed === key ? "key pressed" : "key"}>
                                                {key}
                                            </kbd>
                                        ))}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </Frame>
                ))}
            </div>
        </div>
    );
};

export default HelpView;
