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
        <div className="flex flex-1 min-h-0 flex-col">
            {error && (
                <p className="mb-2 text-(--warning-text)">{error}</p>
            )}
            <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar">
                <table className="w-full border-collapse">
                    <thead className="sticky top-0 z-10 bg-(--bg)">
                        <tr className="border-b border-(--border) text-left text-(--text-muted)">
                            <th className="border-r border-(--border) px-2 py-2 font-normal">
                                <span className="mr-1.5 text-xs">Aa</span>Description
                            </th>
                            <th className="w-28 border-r border-(--border) px-2 py-2 font-normal max-laptop:hidden">
                                Type
                            </th>
                            <th className="w-36 border-r border-(--border) px-2 py-2 text-right font-normal">
                                <span className="mr-1.5 text-xs">#</span>Value
                            </th>
                            <th className="w-48 px-2 py-2 font-normal max-laptop:hidden">Date</th>
                            <th className="w-16"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {History == null || History.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="label px-2 py-10 text-center">
                                    There is no data to show.
                                </td>
                            </tr>
                        ) : (
                            History.map((val) => (
                                <tr
                                    key={`${val.type}-${val.recordId}`}
                                    className={`group border-b border-(--border) hover:bg-(--bg-light) ${added === `${val.type}-${val.recordId}` ? "row-added" : ""}`}
                                >
                                    <td className="border-r border-(--border) px-2 py-2 text-(--text)">
                                        {val.description}
                                    </td>
                                    <td className="border-r border-(--border) px-2 py-2 max-laptop:hidden">
                                        <span
                                            className={`tag ${val.type === "income" ? "bg-(--color-positive)/25 text-(--success-text)" : "bg-(--color-negative)/25 text-(--warning-text)"}`}
                                        >
                                            {val.type === "income" ? "Income" : "Expense"}
                                        </span>
                                    </td>
                                    <td
                                        className={`num whitespace-nowrap border-r border-(--border) px-2 py-2 text-right ${val.value > 0 ? "text-(--success-text)" : "text-(--warning-text)"}`}
                                    >
                                        {val.value} {val.currency}
                                    </td>
                                    <td className="num whitespace-nowrap px-2 py-2 text-(--text-muted) max-laptop:hidden">
                                        {new Date(val.date).toLocaleString("en-GB", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric",
                                            hour: "2-digit",
                                            minute: "2-digit",
                                        })}
                                    </td>
                                    <td className="px-1 text-right">
                                        <button
                                            onClick={() => DeleteRecord(val.recordId, val.type)}
                                            disabled={deleting === `${val.type}-${val.recordId}`}
                                            className="btn btn-sm px-1.5! text-xs text-(--text-muted) opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-(--bg-hover) hover:text-(--warning-text) max-tablet:opacity-100"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default FinanceList;
