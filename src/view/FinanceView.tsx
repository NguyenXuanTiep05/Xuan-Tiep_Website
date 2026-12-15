"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { apiClient } from "@/api/client";
import Breakdown from "@/components/finance/Breakdown";
import FinanceList from "@/components/finance/FinanceList";
import FinanceValueForm from "@/components/finance/FinanceValueForm";
import IncomeExpense from "@/components/finance/IncomeExpense";
import ErrorMessage from "@/components/shared/ErrorMessage";
import Frame from "@/components/shared/Frame";
import PageHeader from "@/components/shared/PageHeader";
import FinanceOverviewDto from "@/models/finance/FinanceOverviewDto";
import FinanceChangeDto from "@/models/finance/FinanceChangeDto";
import DateRangePicker from "@/components/finance/DateRangePicker";

const toParam = (date: Date) => {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
};

const round = (value: number) => {
    return Math.round(value * 100) / 100;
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
                    summary: { ...prev.summary, totalIncome: round(prev.summary.totalIncome + record.value) },
                };
            }
            return {
                ...prev,
                expenses: [record, ...prev.expenses],
                summary: { ...prev.summary, totalExpenses: round(prev.summary.totalExpenses + record.value) },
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
                    summary: { ...prev.summary, totalIncome: round(prev.summary.totalIncome - (removed?.value ?? 0)) },
                };
            }
            const removed = prev.expenses.find((r) => r.recordId === id);
            return {
                ...prev,
                expenses: prev.expenses.filter((r) => r.recordId !== id),
                summary: { ...prev.summary, totalExpenses: round(prev.summary.totalExpenses - (removed?.value ?? 0)) },
            };
        });
    };

    let history: FinanceChangeDto[] | null = null;
    if (data) {
        history = [...data.income, ...data.expenses].sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
        );
    } else if (error) {
        history = [];
    }

    return (
        <div className="slide-in content-wrapper">
            <PageHeader title="Finance">
                <DateRangePicker from={range.from} to={range.to} onChange={changeRange} />
            </PageHeader>
            <ErrorMessage text={error} className="mb-6 shrink-0 text-center" />
            <Frame className="grid flex-1 min-h-0 grid-cols-[minmax(0,2fr)_minmax(0,3fr)] max-laptop:flex-none max-laptop:grid-cols-1">
                <div className="relative flex min-h-0 flex-col gap-6 border-r-4 border-double border-(--ornament) px-9 pt-9 pb-6 max-laptop:border-r-0 max-laptop:border-b-4 max-phone:px-4">
                    <h2 className="plaque">Overview</h2>
                    <IncomeExpense
                        amounts={[
                            round((data?.summary.totalIncome ?? 0) + (data?.summary.totalExpenses ?? 0)),
                            data?.summary.totalIncome ?? 0,
                            data?.summary.totalExpenses ?? 0,
                        ]}
                    />
                    <Breakdown income={data?.income ?? []} expenses={data?.expenses ?? []} />
                </div>
                <div className="relative flex min-w-0 min-h-0 flex-col px-9 pt-9 pb-6 max-laptop:h-[75vh] max-phone:px-4">
                    <h2 className="plaque">Ledger</h2>
                    <FinanceValueForm onAdd={addRecord} />
                    <FinanceList
                        history={history}
                        onDelete={removeRecord}
                        added={added}
                    />
                </div>
            </Frame>
        </div>
    );
};

export default FinanceView;
