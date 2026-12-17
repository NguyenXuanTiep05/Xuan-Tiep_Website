"use client";
import { CSSProperties, useEffect, useState } from "react";
import ModeToggle from "@/components/finance/ModeToggle";
import Emblem from "@/components/shared/Emblem";
import { formatMoney, round } from "@/lib/format";
import { skipShortcut } from "@/lib/shortcuts";
import FinanceChangeDto from "@/models/finance/FinanceChangeDto";

const colors = ["--chart-1", "--chart-2", "--chart-3", "--chart-4", "--chart-5", "--chart-6", "--chart-7"];

const ticks = Array.from({ length: 100 }, (_, i) => (
    <line
        key={i}
        x1={i % 10 === 0 ? 94 : 95.5}
        y1={50}
        x2={98.5}
        y2={50}
        stroke={i % 10 === 0 ? "var(--input-highlight)" : "var(--text-muted)"}
        strokeWidth={i % 10 === 0 ? 0.5 : 0.2}
        transform={`rotate(${i * 3.6} 50 50)`}
    />
));

const Breakdown = ({ income, expenses }: { income: FinanceChangeDto[]; expenses: FinanceChangeDto[] }) => {
    const [isIncome, setIsIncome] = useState(false);
    const [hovered, setHovered] = useState<string | null>(null);
    const [pointer, setPointer] = useState(0);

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
        slices.push({ category, amount, percent, length, start, angle: (start + percent / 2) * 3.6 });
        start += percent;
    }
    const active = slices.find((slice) => slice.category === hovered);

    const hover = (slice: { category: string; angle: number }) => {
        setHovered(slice.category);
        setPointer((prev) => prev + ((((slice.angle - prev) % 360) + 540) % 360) - 180);
    };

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
                        <div className="relative aspect-square w-52 shrink-0">
                            <svg viewBox="0 0 100 100" className="size-full -rotate-90">
                                <linearGradient id="breakdown-brass" x1="0" y1="0" x2="1" y2="1">
                                    <stop offset="0" stopColor="var(--glint)" />
                                    <stop offset="1" stopColor="var(--ornament)" />
                                </linearGradient>
                                <mask id="breakdown-mask">
                                    <circle
                                        key={type}
                                        cx="50"
                                        cy="50"
                                        r="34.5"
                                        fill="none"
                                        stroke="white"
                                        strokeWidth="17"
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
                                            r={slice === active ? 34.5 : 33}
                                            fill="none"
                                            strokeWidth={slice === active ? 15 : 12}
                                            pathLength="100"
                                            stroke={`var(${colors[index % colors.length]})`}
                                            strokeDasharray={`${slice.length} ${100 - slice.length}`}
                                            strokeDashoffset={-slice.start}
                                            onMouseEnter={() => hover(slice)}
                                            onMouseLeave={() => setHovered(null)}
                                            className={`cursor-pointer transition-all duration-400 ease-(--ease-punch) ${active && slice !== active ? "opacity-30" : ""}`}
                                        />
                                    ))}
                                </g>
                                {ticks}
                                <circle cx="50" cy="50" r="49.6" fill="none" stroke="var(--input-highlight)" strokeWidth="0.5" />
                                <circle cx="50" cy="50" r="42.6" fill="none" stroke="var(--ornament)" strokeWidth="0.3" />
                                <circle cx="50" cy="50" r="26.4" fill="none" stroke="var(--ornament)" strokeWidth="0.4" />
                                {active && (
                                    <path
                                        d="M 93.2 50 L 98.8 47.4 L 98.8 52.6 Z"
                                        fill="url(#breakdown-brass)"
                                        stroke="var(--ornament)"
                                        strokeWidth={0.3}
                                        className="transition-transform duration-450 ease-(--ease-recoil)"
                                        style={{ transform: `rotate(${pointer}deg)`, transformOrigin: "50px 50px", transformBox: "view-box" }}
                                    />
                                )}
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
                                    onMouseEnter={() => hover(slice)}
                                    onMouseLeave={() => setHovered(null)}
                                    className={`row-in flex items-center gap-2 px-2 py-1 ${slice === active ? "bg-(--bg-light)" : ""}`}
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
