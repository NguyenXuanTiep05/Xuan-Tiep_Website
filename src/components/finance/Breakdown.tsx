"use client";
import { useEffect, useState } from "react";
import { formatMoney } from "@/lib/format";
import { skipShortcut } from "@/lib/shortcuts";
import FinanceChangeDto from "@/models/finance/FinanceChangeDto";

const colors = ["--chart-1", "--chart-2", "--chart-3", "--chart-4", "--chart-5", "--chart-6", "--chart-7"];

const Breakdown = ({ income, expenses }: { income: FinanceChangeDto[]; expenses: FinanceChangeDto[] }) => {
    const [mode, setMode] = useState(false);
    const [hovered, setHovered] = useState<string | null>(null);

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (skipShortcut(e)) {
                return;
            }
            if (e.key.toLowerCase() === "b") {
                setMode((prev) => !prev);
            }
        };

        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, []);

    const totals = new Map<string, number>();
    for (const record of mode ? income : expenses) {
        const category = record.category ?? "none";
        totals.set(category, Math.round(((totals.get(category) ?? 0) + Math.abs(record.value)) * 100) / 100);
    }
    const sorted = [...totals].sort((a, b) => b[1] - a[1]);
    let total = 0;
    for (const [, amount] of sorted) {
        total = Math.round((total + amount) * 100) / 100;
    }

    const gap = sorted.length > 1 ? 0.6 : 0;
    const slices = [];
    let start = 0;
    for (const [category, amount] of sorted) {
        const percent = (amount / total) * 100;
        const length = percent > gap * 2 ? percent - gap : percent;
        slices.push({ category, amount, percent, length, start });
        start += percent;
    }
    const active = slices.find((slice) => slice.category === hovered);

    return (
        <section className="flex flex-1 min-h-0 flex-col max-laptop:order-1 max-laptop:flex-none">
            <h2 className="heading">
                Breakdown
                <span className="ml-auto flex gap-1 select-none">
                    <button
                        type="button"
                        onClick={() => setMode(true)}
                        className={`tag cursor-pointer py-1! font-normal ${mode ? "income-tag" :"text-(--text-muted) hover:bg-(--bg-light)"}`}
                    >
                        Income
                    </button>
                    <button
                        type="button"
                        onClick={() => setMode(false)}
                        className={`tag cursor-pointer py-1! font-normal ${!mode ? "expense-tag" :"text-(--text-muted) hover:bg-(--bg-light)"}`}
                    >
                        Expense
                    </button>
                </span>
            </h2>
            <div className="callout flex flex-1 min-h-0 flex-col gap-4 p-4">
                {total === 0 ? (
                    <p className="label m-auto">There is no data to show.</p>
                ) : (
                    <>
                        <div className="relative mx-auto aspect-square w-full max-w-64 shrink-0">
                            <svg viewBox="0 0 100 100" className="size-full -rotate-90">
                                <mask id="breakdown-mask">
                                    <circle
                                        key={mode ? "income" : "expense"}
                                        cx="50"
                                        cy="50"
                                        r="40"
                                        fill="none"
                                        stroke="white"
                                        strokeWidth="20"
                                        pathLength="100"
                                        strokeDasharray="100 0"
                                        className="animate-draw"
                                    />
                                </mask>
                                <g mask="url(#breakdown-mask)">
                                    {slices.map((slice, index) => (
                                        <circle
                                            key={slice.category}
                                            cx="50"
                                            cy="50"
                                            r="40"
                                            fill="none"
                                            strokeWidth={slice.category === hovered ? 18 : 14}
                                            pathLength="100"
                                            stroke={`var(${colors[index % colors.length]})`}
                                            strokeDasharray={`${slice.length} ${100 - slice.length}`}
                                            strokeDashoffset={-slice.start}
                                            onMouseEnter={() => setHovered(slice.category)}
                                            onMouseLeave={() => setHovered(null)}
                                            className={`cursor-pointer transition-all duration-200 ${hovered && slice.category !== hovered ? "opacity-30" : ""}`}
                                        />
                                    ))}
                                </g>
                            </svg>
                            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                                <span className="label lowercase">{active ? active.category : mode ? "income" : "expenses"}</span>
                                <span className="num text-xl font-semibold">{formatMoney(active ? active.amount : total)}</span>
                                <span className="label num">{active ? `${Math.round(active.percent)}%` : "CZK"}</span>
                            </div>
                        </div>
                        <ul className="no-scrollbar mx-auto flex min-h-0 w-full max-w-md flex-col overflow-y-auto">
                            {slices.map((slice, index) => (
                                <li
                                    key={slice.category}
                                    onMouseEnter={() => setHovered(slice.category)}
                                    onMouseLeave={() => setHovered(null)}
                                    className={`flex items-center gap-2 px-2 py-1 ${slice.category === hovered ? "bg-(--bg-light)" : ""}`}
                                >
                                    <span
                                        className="size-2.5 shrink-0"
                                        style={{ background: `var(${colors[index % colors.length]})` }}
                                    />
                                    <span className="flex-1 truncate lowercase text-(--text-lighter)">{slice.category}</span>
                                    <span className="num w-10 text-right text-(--text-muted)">{Math.round(slice.percent)}%</span>
                                    <span className="num w-32 whitespace-nowrap text-right">{formatMoney(slice.amount)} CZK</span>
                                </li>
                            ))}
                        </ul>
                    </>
                )}
            </div>
        </section>
    );
};

export default Breakdown;
