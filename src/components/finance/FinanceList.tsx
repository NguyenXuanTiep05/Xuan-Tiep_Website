"use client";
import { CSSProperties, Fragment, useLayoutEffect, useRef, useState } from "react";
import { apiClient } from "@/api/client";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import Emblem from "@/components/shared/Emblem";
import ErrorMessage from "@/components/shared/ErrorMessage";
import { formatMoney } from "@/lib/format";
import FinanceChangeDto from "@/models/finance/FinanceChangeDto";

const FinanceList = ({
    history,
    onDelete,
    added,
}: {
    history: FinanceChangeDto[] | null;
    onDelete: (id: string, type: string) => void;
    added: string;
}) => {
    const [deleting, setDeleting] = useState<string | null>(null);
    const [error, setError] = useState("");
    const [pending, setPending] = useState<FinanceChangeDto | null>(null);
    const rows = useRef(new Map<string, HTMLTableRowElement>());
    const positions = useRef(new Map<string, number>());

    useLayoutEffect(() => {
        if (positions.current.size === 0) {
            return;
        }
        const style = getComputedStyle(document.documentElement);
        const duration = parseFloat(style.getPropertyValue("--duration")) * 1000;
        const easing = style.getPropertyValue("--ease-emphasized");
        for (const [key, row] of rows.current) {
            const oldTop = positions.current.get(key);
            if (oldTop === undefined) {
                continue;
            }
            const shift = oldTop - row.getBoundingClientRect().top;
            if (shift === 0) {
                continue;
            }
            row.animate([{ transform: `translateY(${shift}px)` }, { transform: "none" }], { duration, easing });
        }
        positions.current.clear();
    }, [history]);

    let lastMonth = "";

    const deleteRecord = async (id: string, type: string) => {
        const key = `${type}-${id}`;
        setDeleting(key);
        setError("");
        try {
            await apiClient.post("/finance/del_finance_rec", { id, type });

            const row = rows.current.get(key);
            if (row) {
                row.classList.add("row-strike");
                await Promise.all(row.getAnimations({ subtree: true }).map((animation) => animation.finished));
                row.classList.add("animate-fade-out");
                await Promise.all(row.getAnimations().map((animation) => animation.finished));
            }
            for (const [rowKey, other] of rows.current) {
                positions.current.set(rowKey, other.getBoundingClientRect().top);
            }
            onDelete(id, type);
        } catch {
            setError("Record could not be deleted.");
        }
        setDeleting(null);
    };

    return (
        <div className="flex flex-1 min-h-0 flex-col">
            <ErrorMessage text={error} className="mb-2" />
            {pending && (
                <ConfirmDialog
                    text={`Delete "${pending.description}"?`}
                    action="Delete"
                    onConfirm={() => deleteRecord(pending.recordId, pending.type)}
                    onClose={() => setPending(null)}
                />
            )}
            <div className="scroll-fade-end flex-1 min-h-0 overflow-y-auto no-scrollbar">
                <table className="w-full border-collapse">
                    <thead className="scroll-shadow sticky top-0 z-10 bg-(--bg)">
                        <tr className="border-b border-(--ornament) text-left italic text-(--text-muted)">
                            <th className="w-44 px-2 py-2 font-normal max-laptop:hidden">Date</th>
                            <th className="px-2 py-2 font-normal">
                                Description
                            </th>
                            <th className="w-32 px-2 py-2 font-normal max-tablet-sm:hidden">
                                Category
                            </th>
                            <th className="w-28 px-2 py-2 text-right font-normal max-phone:hidden">
                                Income
                            </th>
                            <th className="w-28 px-2 py-2 text-right font-normal max-phone:w-24">
                                <span className="max-phone:hidden">Expenses</span>
                                <span className="hidden max-phone:inline">Amount</span>
                            </th>
                            <th className="w-16"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {history == null && (
                            <tr>
                                <td colSpan={6} className="px-2 py-10">
                                    <div className="flex flex-col items-center gap-2.5">
                                        <Emblem className="emblem-loading size-11" />
                                        <span className="label">Loading the ledger</span>
                                    </div>
                                </td>
                            </tr>
                        )}
                        {history?.length === 0 && (
                            <tr>
                                <td colSpan={6} className="px-2 py-10">
                                    <div className="flex flex-col items-center gap-2.5">
                                        <Emblem className="emblem-empty size-12 opacity-40" />
                                        <span className="label">There is no data to show.</span>
                                    </div>
                                </td>
                            </tr>
                        )}
                        {history?.map((val, index) => {
                            const key = `${val.type}-${val.recordId}`;
                            const day = new Date(val.date);
                            const month = day.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
                            const newMonth = month !== lastMonth;
                            lastMonth = month;
                            const date = day.toLocaleString("en-GB", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                            });
                            return (
                                <Fragment key={key}>
                                    {newMonth && (
                                        <tr className="row-in" style={{ "--i": index } as CSSProperties}>
                                            <td colSpan={6} className="px-2 pt-5 pb-1.5">
                                                <div className="flex items-center gap-2.5">
                                                    <span className="size-1.5 shrink-0 rotate-45 bg-(--input-highlight)"></span>
                                                    <span className="font-display text-(--text-lighter)">{month}</span>
                                                    <span className="h-px flex-1 bg-linear-to-r from-(--ornament) to-transparent"></span>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                    <tr
                                        ref={(row) => {
                                            rows.current.set(key, row!);
                                            return () => {
                                                rows.current.delete(key);
                                            };
                                        }}
                                        className={`group border-b border-(--border) transition-[opacity,background-color,box-shadow] duration-150 hover:bg-(--bg-light) hover:shadow-[inset_2px_0_0_var(--input-highlight)] ${added === key ? "row-added" : "row-in"} ${deleting === key ? "opacity-40" : ""}`}
                                        style={{ "--i": index } as CSSProperties}
                                    >
                                        <td className="num whitespace-nowrap px-2 py-2 text-(--text-muted) max-laptop:hidden">
                                            {date}
                                        </td>
                                        <td className="px-2 py-2 text-(--text)">
                                            {val.description}
                                            {val.category && (
                                                <span className="label hidden capitalize max-tablet-sm:block">
                                                    {val.category}
                                                </span>
                                            )}
                                            <span className="label hidden max-laptop:block">{date}</span>
                                        </td>
                                        <td className="px-2 py-2 capitalize text-(--text-lighter) max-tablet-sm:hidden">
                                            {val.category ?? <span className="text-(--text-muted)">-</span>}
                                        </td>
                                        <td className={`num whitespace-nowrap px-2 py-2 text-right text-(--success-text) ${val.type === "income" ? "" : "max-phone:hidden"}`}>
                                            {val.type === "income" && formatMoney(val.value)}
                                        </td>
                                        <td className={`num whitespace-nowrap px-2 py-2 text-right text-(--warning-text) ${val.type === "expense" ? "" : "max-phone:hidden"}`}>
                                            {val.type === "expense" && formatMoney(val.value)}
                                        </td>
                                        <td className="px-1 text-right">
                                            <button
                                                onClick={() => setPending(val)}
                                                disabled={deleting === key}
                                                className="btn btn-sm px-1.5! text-sm text-(--text-muted) opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-(--bg-hover) hover:text-(--warning-text) max-tablet:opacity-100"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                </Fragment>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default FinanceList;
