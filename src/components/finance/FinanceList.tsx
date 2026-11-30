"use client";
import { apiClient } from "@/api/client";
import FinanceChangeDto from "@/models/finance/FinanceChangeDto";
import { useState } from "react";

const ArrowLeft = ({ size = 30, className = "" }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M19 12H5" />
        <path d="M12 19l-7-7 7-7" />
    </svg>
);

const ArrowRight = ({ size = 30, className = "" }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M5 12h14" />
        <path d="M12 5l7 7-7 7" />
    </svg>
);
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
        <>
            <article className="h-full w-full card flex flex-col">
                <h2 className="card-header">
                    <span className="text-sm leading-none">{"\u{F02DA}"}</span>
                    History
                    {error && (
                        <span className="ml-auto normal-case tracking-normal font-sans text-xs text-(--warning-text)">
                            {error}
                        </span>
                    )}
                </h2>
                <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden no-scrollbar">
                    <table className="w-full table-auto border-collapse text-sm">
                        <thead className="sticky top-0 bg-(--bg)">
                            <tr className="label border-b border-(--highlight)">
                                <th className="w-fit max-tablet:hidden"></th>
                                <th className="w-px whitespace-nowrap px-4 py-2 text-left font-normal max-tablet-sm:hidden">
                                    Datum
                                </th>
                                <th className="px-4 py-2 text-left font-normal">
                                    Description
                                </th>
                                <th className="px-4 py-2 text-right font-normal">Value</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {History == null || History.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="label px-4 py-10 text-center"
                                    >
                                        There is no data to show.
                                    </td>
                                </tr>
                            ) : (
                                History.map((val) => (
                                    <tr
                                        key={`${val.type}-${val.recordId}`}
                                        className={`border-t border-(--border) hover:bg-(--bg-light) transition-colors duration-100 ${added === `${val.type}-${val.recordId}` ? "row-added" : ""}`}
                                    >
                                        <td className="w-10 pl-4 max-tablet:hidden">
                                            <div className="flex items-center justify-center">
                                                {val.value > 0 ? (
                                                    <ArrowRight size={16} className="text-(--success-text)" />
                                                ) : (
                                                    <ArrowLeft size={16} className="text-(--warning-text)" />
                                                )}
                                            </div>
                                        </td>
                                        <td className="num w-px whitespace-nowrap px-4 text-xs text-(--text-muted) max-tablet-sm:hidden">
                                            {new Date(val.date).toLocaleString(
                                                "en-GB",
                                                {
                                                    day: "numeric",
                                                    month: "short",
                                                    year: "numeric",
                                                    hour: "2-digit",
                                                    minute: "2-digit",
                                                },
                                            )}
                                        </td>
                                        <td className="w-auto px-4 py-2.5 text-(--text) max-phone:px-2">
                                            <div className="flex flex-col">
                                                <span>{val.description}</span>
                                                <span className="num hidden text-xs text-(--text-muted) max-tablet-sm:block">
                                                    {new Date(
                                                        val.date,
                                                    ).toLocaleString("en-GB", {
                                                        day: "numeric",
                                                        month: "short",
                                                        year: "numeric",
                                                        hour: "2-digit",
                                                        minute: "2-digit",
                                                    })}
                                                </span>
                                            </div>
                                        </td>
                                        <td
                                            className={`num w-fit whitespace-nowrap text-right px-4 ${val.value > 0 ? "text-(--success-text)" : "text-(--warning-text)"} max-phone:px-2`}
                                        >
                                            {val.value} {val.currency}
                                        </td>
                                        <td className="w-[1em] py-1 pr-3 text-right">
                                            <button
                                                onClick={() =>
                                                    DeleteRecord(
                                                        val.recordId,
                                                        val.type,
                                                    )
                                                }
                                                disabled={deleting === `${val.type}-${val.recordId}`}
                                                className="btn btn-sm border-transparent bg-transparent text-(--text-muted) hover:text-(--warning-text)"
                                            >
                                                <span className="text-sm leading-none">{"\u{F0A7A}"}</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </article>
        </>
    );
};

export default FinanceList;
