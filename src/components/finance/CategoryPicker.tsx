"use client";
import { useEffect, useRef, useState } from "react";
import { skipShortcut } from "@/lib/shortcuts";

const CategoryPicker = ({
    options,
    value,
    onChange,
}: {
    options: string[];
    value: string;
    onChange: (category: string) => void;
}) => {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(0);
    const boxRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (!open) {
                if (!skipShortcut(e) && e.key.toLowerCase() === "c") {
                    e.preventDefault();
                    setActive(Math.max(options.indexOf(value), 0));
                    setOpen(true);
                }
                return;
            }
            const key = e.key.toLowerCase();
            if (key === "escape") {
                setOpen(false);
            } else if (key === "arrowdown" || key === "j") {
                setActive((prev) => (prev + 1) % options.length);
            } else if (key === "arrowup" || key === "k") {
                setActive((prev) => (prev - 1 + options.length) % options.length);
            } else if (key === "enter") {
                onChange(options[active]);
                setOpen(false);
            } else if (/^[1-9]$/.test(key) && Number(key) <= options.length) {
                onChange(options[Number(key) - 1]);
                setOpen(false);
            } else {
                return;
            }
            e.preventDefault();
            e.stopPropagation();
        };
        const handleClick = (e: MouseEvent) => {
            if (!boxRef.current?.contains(e.target as Node)) {
                setOpen(false);
            }
        };

        window.addEventListener("keydown", handleKey, true);
        document.addEventListener("mousedown", handleClick);
        return () => {
            window.removeEventListener("keydown", handleKey, true);
            document.removeEventListener("mousedown", handleClick);
        };
    }, [open, active, options, value, onChange]);

    useEffect(() => {
        boxRef.current?.querySelector("[aria-selected='true']")?.scrollIntoView({ block: "nearest" });
    }, [active, open]);

    const toggle = () => {
        if (open) {
            setOpen(false);
            return;
        }
        setActive(Math.max(options.indexOf(value), 0));
        setOpen(true);
    };

    const pick = (category: string) => {
        onChange(category);
        setOpen(false);
    };

    return (
        <div ref={boxRef} className="relative shrink-0 max-tablet:min-w-0 max-phone:col-span-2">
            <button
                type="button"
                onClick={toggle}
                className={`input-primary flex w-44 cursor-pointer items-center gap-2 whitespace-nowrap max-tablet:w-full ${open ? "border-(--input-highlight)" : ""}`}
            >
                <span className="italic text-(--text-muted)">Category</span>
                <span className="truncate capitalize">{value}</span>
            </button>
            {open && (
                <div className="animate-slide-in absolute left-0 top-full z-20 mt-1 w-64 border border-(--border) bg-(--bg) select-none">
                    <div className="flex justify-between border-b border-(--border) px-3 py-1.5 text-sm italic text-(--text-muted)">
                        <span>Category</span>
                        <span className="num">
                            {active + 1}/{options.length}
                        </span>
                    </div>
                    <ul role="listbox" className="no-scrollbar max-h-64 overflow-y-auto py-1">
                        {options.map((option, index) => (
                            <li
                                key={option}
                                role="option"
                                aria-selected={index === active}
                                onMouseEnter={() => setActive(index)}
                                onClick={() => pick(option)}
                                className={`flex cursor-pointer items-center gap-2 px-3 py-1 ${index === active ? "bg-(--bg-hover) text-(--text)" : "text-(--text-lighter)"}`}
                            >
                                <span className={`size-1.5 shrink-0 rotate-45 ${index === active ? "bg-(--input-highlight)" : ""}`}></span>
                                <span className="num w-3 text-(--text-muted)">{index < 9 ? index + 1 : ""}</span>
                                <span className="flex-1 truncate capitalize">{option}</span>
                                {option === value && <span className="label">current</span>}
                            </li>
                        ))}
                    </ul>
                    <div className="label border-t border-(--border) px-3 py-1.5">
                        j/k move · 1-9 pick · enter select · esc close
                    </div>
                </div>
            )}
        </div>
    );
};

export default CategoryPicker;
