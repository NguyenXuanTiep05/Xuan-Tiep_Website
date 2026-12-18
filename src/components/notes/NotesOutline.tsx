import { useState } from "react";

const NotesOutline = ({ body, onSelect }: { body: string; onSelect: (index: number) => void }) => {
    const [collapsed, setCollapsed] = useState<number[]>([]);

    const headings = [];
    let inCode = false;
    for (const line of body.split("\n")) {
        if (line.startsWith("```")) {
            inCode = !inCode;
            continue;
        }
        const match = line.match(/^(#{1,6})\s+(.*)/);
        if (!inCode && match) {
            headings.push({ level: match[1].length, text: match[2] });
        }
    }

    const toggle = (index: number) => {
        setCollapsed((prev) => (prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]));
    };

    const minLevel = Math.min(...headings.map((heading) => heading.level));
    const items = [];
    let hiddenBelow = 7;
    for (let i = 0; i < headings.length; i++) {
        const heading = headings[i];
        if (heading.level > hiddenBelow) {
            continue;
        }
        const hasChildren = i + 1 < headings.length && headings[i + 1].level > heading.level;
        const isCollapsed = collapsed.includes(i);
        const isTop = heading.level === minLevel;
        hiddenBelow = isCollapsed ? heading.level : 7;

        items.push(
            <li
                key={i}
                className={`flex items-center transition-colors hover:bg-(--bg-light) ${isTop ? "mt-1.5 first:mt-0" : ""}`}
                style={{ paddingLeft: `${(heading.level - minLevel) * 0.85}rem` }}
            >
                {hasChildren ? (
                    <button
                        type="button"
                        onClick={() => toggle(i)}
                        aria-label={isCollapsed ? "Expand" : "Collapse"}
                        className="flex size-5 shrink-0 cursor-pointer items-center justify-center text-(--text-muted) hover:text-(--text)"
                    >
                        <svg
                            viewBox="0 0 16 16"
                            className={`size-3 transition-transform ${isCollapsed ? "" : "rotate-90"}`}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                        >
                            <path d="M6 4l4 4-4 4" />
                        </svg>
                    </button>
                ) : (
                    <span className="size-5 shrink-0"></span>
                )}
                <button
                    type="button"
                    onClick={() => onSelect(i)}
                    className={`min-w-0 flex-1 cursor-pointer truncate py-0.5 pr-2 text-left transition-colors hover:text-(--text) ${
                        isTop ? "text-(--text-lighter)" : "text-(--text-muted)"
                    }`}
                >
                    {heading.text.split("`").map((part, index) =>
                        index % 2 === 1 ? (
                            <code key={index} className="bg-(--bg-light) px-1 font-mono text-[0.85em] text-(--text-lighter)">
                                {part}
                            </code>
                        ) : (
                            part
                        ),
                    )}
                </button>
            </li>,
        );
    }

    return <ul className="mt-1.5 mb-2 ml-4 flex flex-col border-l border-(--border) pl-1 text-sm max-tablet:hidden">{items}</ul>;
};

export default NotesOutline;
