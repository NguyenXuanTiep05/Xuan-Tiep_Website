"use client";
import { useEffect, useRef, useState } from "react";

const weekDays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
};

const DateRangePicker = ({
    from,
    to,
    onChange,
}: {
    from: Date;
    to: Date;
    onChange: (from: Date, to: Date) => void;
}) => {
    const [open, setOpen] = useState(false);
    const [draftFrom, setDraftFrom] = useState(from);
    const [draftTo, setDraftTo] = useState<Date | null>(to);
    const [view, setView] = useState(from);
    const boxRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) {
            return;
        }
        const handleClick = (e: MouseEvent) => {
            if (!boxRef.current?.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClick);
        window.addEventListener("keydown", handleKey);
        return () => {
            document.removeEventListener("mousedown", handleClick);
            window.removeEventListener("keydown", handleKey);
        };
    }, [open]);

    const toggle = () => {
        if (open) {
            setOpen(false);
            return;
        }
        setDraftFrom(from);
        setDraftTo(to);
        setView(new Date(from.getFullYear(), from.getMonth(), 1));
        setOpen(true);
    };

    const pickDay = (day: Date) => {
        if (draftTo || day.getTime() < draftFrom.getTime()) {
            setDraftFrom(day);
            setDraftTo(null);
            return;
        }
        setDraftTo(day);
    };

    const clear = () => {
        const now = new Date();
        const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        setDraftFrom(monthStart);
        setDraftTo(new Date(now.getFullYear(), now.getMonth() + 1, 0));
        setView(monthStart);
    };

    const apply = () => {
        if (!draftTo) {
            return;
        }
        onChange(draftFrom, draftTo);
        setOpen(false);
    };

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(view.getFullYear(), view.getMonth(), 1 - ((view.getDay() + 6) % 7));
    const days = [];
    for (let i = 0; i < 42; i++) {
        days.push(new Date(start.getFullYear(), start.getMonth(), start.getDate() + i));
    }

    return (
        <div ref={boxRef} className="relative shrink-0">
            <button
                type="button"
                onClick={toggle}
                className={`num input-primary flex cursor-pointer items-center gap-2 whitespace-nowrap ${open ? "border-(--input-highlight)" : ""}`}
            >
                <span className="font-sans text-base italic text-(--text-muted)">from</span>
                {formatDate(from)}
                <span className="font-sans text-base italic text-(--text-muted)">to</span>
                {formatDate(to)}
            </button>
            {open && (
                <div className="animate-slide-in absolute left-1/2 top-full z-20 mt-1 w-80 -translate-x-1/2 border border-(--border) bg-(--bg) text-left select-none">
                    <div className="flex items-center justify-between border-b border-(--border) px-1 py-1">
                        <button
                            type="button"
                            className="btn btn-sm px-2!"
                            onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
                        >
                            ‹
                        </button>
                        <span className="font-display text-(--text-lighter)">
                            {view.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
                        </span>
                        <button
                            type="button"
                            className="btn btn-sm px-2!"
                            onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}
                        >
                            ›
                        </button>
                    </div>
                    <div className="grid grid-cols-7 p-2">
                        {weekDays.map((day) => (
                            <span key={day} className="label py-1.5 text-center">
                                {day}
                            </span>
                        ))}
                        {days.map((day) => {
                            const time = day.getTime();
                            let className = "text-(--text-lighter) hover:bg-(--bg-hover)";
                            if (day.getMonth() !== view.getMonth()) {
                                className = "text-(--highlight) hover:bg-(--bg-hover)";
                            }
                            if (time === today.getTime()) {
                                className = "text-(--input-highlight) hover:bg-(--bg-hover)";
                            }
                            if (draftTo && time > draftFrom.getTime() && time < draftTo.getTime()) {
                                className = "bg-(--input-highlight)/20 text-(--text) hover:bg-(--input-highlight)/35";
                            }
                            if (time === draftFrom.getTime() || time === draftTo?.getTime()) {
                                className = "bg-(--input-highlight) font-semibold text-(--bg-dark)";
                            }
                            return (
                                <button
                                    key={time}
                                    type="button"
                                    onClick={() => pickDay(day)}
                                    className={`num h-8 cursor-pointer transition-colors duration-100 ${className}`}
                                >
                                    {day.getDate()}
                                </button>
                            );
                        })}
                    </div>
                    <div className="flex justify-end gap-1 whitespace-nowrap border-t border-(--border) px-2 py-1.5">
                        <button type="button" className="btn mr-auto" onClick={clear}>
                            Clear
                        </button>
                        <button type="button" className="btn" onClick={() => setOpen(false)}>
                            Cancel
                        </button>
                        <button
                            type="button"
                            className="btn text-(--input-highlight) hover:text-(--input-highlight)"
                            disabled={!draftTo}
                            onClick={apply}
                        >
                            Apply
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DateRangePicker;
