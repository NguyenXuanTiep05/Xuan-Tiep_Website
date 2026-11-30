"use client";
import { apiClient } from "@/api/client";
import FinanceChangeDto from "@/models/finance/FinanceChangeDto";
import { useState } from "react";

const financeChanges: FinanceChangeDto[] = [
    {
        recordId: "1",
        value: 2500,
        currency: "USD",
        description: "Monthly salary",
        date: "2026-09-01",
        type: "income",
    },
    {
        recordId: "2",
        value: 950,
        currency: "USD",
        description: "Rent",
        date: "2026-09-02",
        type: "expense",
    },
    {
        recordId: "3",
        value: 78.4,
        currency: "USD",
        description: "Groceries",
        date: "2026-09-03",
        type: "expense",
    },
    {
        recordId: "4",
        value: 12.99,
        currency: "USD",
        description: "Streaming subscription",
        date: "2026-09-04",
        type: "expense",
    },
    {
        recordId: "5",
        value: 400,
        currency: "USD",
        description: "Freelance project",
        date: "2026-09-05",
        type: "income",
    },
    {
        recordId: "6",
        value: 45,
        currency: "EUR",
        description: "Train ticket",
        date: "2026-09-06",
        type: "expense",
    },
    {
        recordId: "7",
        value: 130.5,
        currency: "USD",
        description: "Electricity bill",
        date: "2026-09-08",
        type: "expense",
    },
    {
        recordId: "8",
        value: 60,
        currency: "USD",
        description: "Dinner with friends",
        date: "2026-09-10",
        type: "expense",
    },
    {
        recordId: "9",
        value: 150,
        currency: "USD",
        description: "Dividends",
        date: "2026-09-11",
        type: "income",
    },
    {
        recordId: "10",
        value: 89.99,
        currency: "USD",
        description: "New headphones",
        date: "2026-09-12",
        type: "expense",
    },
];

const FinanceList = ({
    History,
    onDelete,
    added,
}: {
    History: FinanceChangeDto[] | null;
    onDelete: (id: string, type: string) => void;
    added: string;
}) => {
    const [deleting, setDeleting] = useState<string | null>(null);
    const [error, setError] = useState("");

    const DeleteRecord = async (id: string, type: string) => {
        if (!window.confirm("Delete this record?")) {
            return;
        }
        setDeleting(`${type}-${id}`);
        setError("");
        try {
            await apiClient.post("finance/del_finance_rec", { id, type });

            onDelete(id, type);
        } catch {
            setError("Record could not be deleted.");
        }
        setDeleting(null);
    };

    return (
        <article className="h-full w-full card flex flex-col">
            <h2 className="card-header">
                <span>{"\u{F02DA}"}</span>
                history
            </h2>
            {error && (
                <p className="px-4 pt-1 text-(--warning-text)">{error}</p>
            )}
            <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden no-scrollbar px-2 pb-2">
                <table className="w-full table-auto border-collapse">
                    <thead className="sticky top-0 bg-(--bg-dark)">
                        <tr className="label border-b border-dashed border-(--highlight)">
                            <th className="w-px whitespace-nowrap px-2 py-1.5 text-left font-normal max-tablet-sm:hidden">
                                date
                            </th>
                            <th className="px-2 py-1.5 text-left font-normal">
                                description
                            </th>
                            <th className="px-2 py-1.5 text-right font-normal">value</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {History == null || History.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="label px-2 py-10 text-center">
                                    There is no data to show.
                                </td>
                            </tr>
                        ) : (
                            History.map((val) => (
                                <tr
                                    key={`${val.type}-${val.recordId}`}
                                    className={`group hover:bg-(--bg-light) ${added === `${val.type}-${val.recordId}` ? "row-added" : ""}`}
                                >
                                    <td className="num w-px whitespace-nowrap px-2 text-(--text-muted) max-tablet-sm:hidden">
                                        {new Date(val.date).toLocaleString("en-GB", {
                                            day: "2-digit",
                                            month: "short",
                                            year: "2-digit",
                                            hour: "2-digit",
                                            minute: "2-digit",
                                        })}
                                    </td>
                                    <td className="px-2 py-1.5 text-(--text)">
                                        <div className="flex flex-col">
                                            <span>{val.description}</span>
                                            <span className="num hidden text-xs text-(--text-muted) max-tablet-sm:block">
                                                {new Date(val.date).toLocaleString("en-GB", {
                                                    day: "2-digit",
                                                    month: "short",
                                                    year: "2-digit",
                                                    hour: "2-digit",
                                                    minute: "2-digit",
                                                })}
                                            </span>
                                        </div>
                                    </td>
                                    <td
                                        className={`num w-fit whitespace-nowrap text-right px-2 ${val.value > 0 ? "text-(--success-text)" : "text-(--warning-text)"}`}
                                    >
                                        {val.value > 0 ? "+" : ""}
                                        {val.value} {val.currency}
                                    </td>
                                    <td className="w-[1em] pr-1 text-right">
                                        <button
                                            onClick={() => DeleteRecord(val.recordId, val.type)}
                                            disabled={deleting === `${val.type}-${val.recordId}`}
                                            className="btn btn-sm border-transparent text-(--text-muted) opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-transparent hover:text-(--warning-text) max-tablet:opacity-100"
                                        >
                                            {"\u{F0A7A}"}
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </article>
    );
};

export default FinanceList;
