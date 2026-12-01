"use client";
import { useState } from "react";
import { apiClient } from "@/api/client";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import ErrorMessage from "@/components/shared/ErrorMessage";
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

    const deleteRecord = async (id: string, type: string) => {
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
            <ErrorMessage text={error} className="mb-2" />
            {pending && (
                <ConfirmDialog
                    text={`Delete "${pending.description}"?`}
                    onConfirm={() => {
                        deleteRecord(pending.recordId, pending.type);
                        setPending(null);
                    }}
                    onCancel={() => setPending(null)}
                />
            )}
            <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar">
                <table className="w-full border-collapse">
                    <thead className="sticky top-0 z-10 bg-(--bg-dark) lowercase">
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
                        {history == null || history.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="label px-2 py-10 text-center">
                                    There is no data to show.
                                </td>
                            </tr>
                        ) : (
                            history.map((val) => (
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
                                            onClick={() => setPending(val)}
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
