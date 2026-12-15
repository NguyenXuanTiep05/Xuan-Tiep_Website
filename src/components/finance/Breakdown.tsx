"use client";
import { CSSProperties, useEffect, useState } from "react";
import ModeToggle from "@/components/finance/ModeToggle";
import Emblem from "@/components/shared/Emblem";
import { formatMoney, round } from "@/lib/format";
import { skipShortcut } from "@/lib/shortcuts";
import FinanceChangeDto from "@/models/finance/FinanceChangeDto";

const colors = ["--chart-1", "--chart-2", "--chart-3", "--chart-4", "--chart-5", "--chart-6", "--chart-7"];

const Breakdown = ({ income, expenses }: { income: FinanceChangeDto[]; expenses: FinanceChangeDto[] }) => {
    const [isIncome, setIsIncome] = useState(false);
    const [hovered, setHovered] = useState<string | null>(null);

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (skipShortcut(e)) {
                return;
            }
            if (e.key.toLowerCase() === "b") {
                setIsIncome((prev) => !prev);
            }
        };

        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, []);

    const type = isIncome ? "income" : "expense";
    const totals = new Map<string, number>();
    for (const record of isIncome ? income : expenses) {
        const category = record.category ?? "none";
        totals.set(category, round((totals.get(category) ?? 0) + Math.abs(record.value)));
    }
    const sorted = [...totals].sort((a, b) => b[1] - a[1]);
    let total = 0;
    for (const [, amount] of sorted) {
        total = round(total + amount);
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
        <section className="flex flex-1 min-h-0 flex-col max-laptop:flex-none">
            <h2 className="heading">
                Breakdown
                <ModeToggle income={isIncome} onChange={setIsIncome} className="ml-auto" />
            </h2>
            <div className="flex min-h-0 items-center gap-6 max-phone:flex-col">
                {total === 0 ? (
                    <div className="m-auto flex flex-col items-center gap-2.5 py-8">
                        <Emblem className="emblem-empty size-12 opacity-40" />
                        <span className="label">There is no data to show.</span>
                    </div>
                ) : (
                    <>
                        <div className="relative aspect-square w-40 shrink-0">
                            <svg viewBox="0 0 100 100" className="size-full -rotate-90">
                                <mask id="breakdown-mask">
                                    <circle
                                        key={type}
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
                                            className={`cursor-pointer transition-all duration-400 ease-(--ease-punch) ${hovered && slice.category !== hovered ? "opacity-30" : ""}`}
                                        />
                                    ))}
                                </g>
                                <circle cx="50" cy="50" r="49.6" fill="none" stroke="var(--input-highlight)" strokeWidth="0.5" />
                                <circle cx="50" cy="50" r="30.4" fill="none" stroke="var(--ornament)" strokeWidth="0.4" />
                            </svg>
                            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                                <span className="label capitalize">{active ? active.category : isIncome ? "Income" : "Expenses"}</span>
                                <span className="num text-base font-semibold">{formatMoney(active ? active.amount : total)}</span>
                                <span className="label num">{active ? `${Math.round(active.percent)}%` : "CZK"}</span>
                            </div>
                        </div>
                        <ul key={type} className="no-scrollbar flex max-h-full min-h-0 min-w-0 flex-1 flex-col overflow-y-auto max-phone:w-full">
                            {slices.map((slice, index) => (
                                <li
                                    key={slice.category}
                                    onMouseEnter={() => setHovered(slice.category)}
                                    onMouseLeave={() => setHovered(null)}
                                    className={`row-in flex items-center gap-2 px-2 py-1 ${slice.category === hovered ? "bg-(--bg-light)" : ""}`}
                                    style={{ "--i": index } as CSSProperties}
                                >
                                    <span
                                        className="size-2 shrink-0 rotate-45"
                                        style={{ background: `var(${colors[index % colors.length]})` }}
                                    />
                                    <span className="flex-1 truncate capitalize text-(--text-lighter)">{slice.category}</span>
                                    <span className="num w-10 text-right text-(--text-muted)">{Math.round(slice.percent)}%</span>
                                    <span className="num w-22 whitespace-nowrap text-right">{formatMoney(slice.amount)}</span>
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
