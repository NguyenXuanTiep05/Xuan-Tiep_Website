"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { apiClient } from "@/api/client";
import FinanceList from "@/components/finance/FinanceList";
import FinanceValueForm from "@/components/finance/FinanceValueForm";
import IncomeExpense from "@/components/finance/IncomeExpense";
import ErrorMessage from "@/components/shared/ErrorMessage";
import PageHeader from "@/components/shared/PageHeader";
import FinanceOverviewDto from "@/models/finance/FinanceOverviewDto";
import FinanceChangeDto from "@/models/finance/FinanceChangeDto";
import DateRangePicker from "@/components/finance/DateRangePicker";

const toParam = (date: Date) => {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
};

const FinanceView = ({ savedRange }: { savedRange?: string }) => {
    const [data, setData] = useState<FinanceOverviewDto>();
    const [error, setError] = useState("");
    const [added, setAdded] = useState("");
    const [range, setRange] = useState(() => {
        if (savedRange) {
            const [from, to] = savedRange.split("_");
            return { from: new Date(`${from}T00:00`), to: new Date(`${to}T00:00`) };
        }
        const today = new Date();
        return {
            from: new Date(today.getFullYear(), today.getMonth(), 1),
            to: new Date(today.getFullYear(), today.getMonth() + 1, 0),
        };
    });

    useEffect(() => {
        const controller = new AbortController();
        const load = async () => {
            try {
                const res = await apiClient.get("/finance/overview", {
                    params: { dateFrom: toParam(range.from), dateTo: toParam(range.to) },
                    signal: controller.signal,
                });
                setData(res.data);
            } catch (e) {
                if (axios.isCancel(e)) {
                    return;
                }
                setError("Records could not be loaded.");
            }
        };
        load();
        return () => controller.abort();
    }, [range]);

    const changeRange = (from: Date, to: Date) => {
        setRange({ from, to });
        document.cookie = `financeRange=${toParam(from)}_${toParam(to)}; path=/; max-age=31536000`;
    };

    const addRecord = (record: FinanceChangeDto) => {
        setAdded(`${record.type}-${record.recordId}`);
        setData((prev) => {
            if (!prev) {
                return prev;
            }
            if (record.type === "income") {
                return {
                    ...prev,
                    income: [record, ...prev.income],
                    summary: { ...prev.summary, totalIncome: prev.summary.totalIncome + record.value },
                };
            }
            return {
                ...prev,
                expenses: [record, ...prev.expenses],
                summary: { ...prev.summary, totalExpenses: prev.summary.totalExpenses + record.value },
            };
        });
    };

    const removeRecord = (id: string, type: string) => {
        setData((prev) => {
            if (!prev) {
                return prev;
            }
            if (type === "income") {
                const removed = prev.income.find((r) => r.recordId === id);
                return {
                    ...prev,
                    income: prev.income.filter((r) => r.recordId !== id),
                    summary: { ...prev.summary, totalIncome: prev.summary.totalIncome - (removed?.value ?? 0) },
                };
            }
            const removed = prev.expenses.find((r) => r.recordId === id);
            return {
                ...prev,
                expenses: prev.expenses.filter((r) => r.recordId !== id),
                summary: { ...prev.summary, totalExpenses: prev.summary.totalExpenses - (removed?.value ?? 0) },
            };
        });
    };

    return (
        <div className="slide-in content-wrapper">
            <div className="flex flex-wrap items-start justify-between gap-x-4">
                <PageHeader title="Finance" />
                <DateRangePicker from={range.from} to={range.to} onChange={changeRange} />
            </div>
            <ErrorMessage text={error} className="mb-4 shrink-0" />
            <div className="slide-in flex flex-1 min-h-0 gap-10 max-tablet:flex-col max-tablet:flex-none max-tablet:gap-8">
                <div className="flex w-[30%] min-w-72 min-h-0 shrink-0 flex-col gap-8 max-tablet:w-full max-tablet:min-w-0">
                    <IncomeExpense
                        amounts={[
                            (data?.summary.totalIncome ?? 0) +
                                (data?.summary.totalExpenses ?? 0),
                            data?.summary.totalIncome ?? 0,
                            data?.summary.totalExpenses ?? 0,
                        ]}
                    />
                    <section className="flex flex-1 min-h-0 flex-col max-tablet:h-60 max-tablet:flex-none">
                        <h2 className="heading">Breakdown</h2>
                        <div className="callout flex flex-1 border border-dashed border-(--border) bg-transparent">
                            <p className="label m-auto">WIP: Pie chart here</p>
                        </div>
                    </section>
                </div>
                <section className="flex min-w-0 flex-1 min-h-0 flex-col max-tablet:h-[75vh] max-tablet:flex-none">
                    <h2 className="heading">History</h2>
                    <FinanceValueForm onAdd={addRecord} />
                    <FinanceList
                        history={
                            data
                                ? [
                                      ...(data.income ?? []),
                                      ...(data.expenses ?? []),
                                  ].sort(
                                      (a, b) =>
                                          new Date(b.date).getTime() -
                                          new Date(a.date).getTime(),
                                  )
                                : null
                        }
                        onDelete={removeRecord}
                        added={added}
                    />
                </section>
            </div>
        </div>
    );
};

export default FinanceView;
