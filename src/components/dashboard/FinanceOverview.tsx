"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { apiClient } from "@/api/client";
import ErrorMessage from "@/components/shared/ErrorMessage";
import SummaryCard from "@/components/dashboard/SummaryCard";
import CountUp from "@/components/shared/CountUp";
import { amountColor, round, toParam } from "@/lib/format";
import FinanceChangeDto from "@/models/finance/FinanceChangeDto";
import FinanceOverviewDto from "@/models/finance/FinanceOverviewDto";
import FinanceSummaryDto from "@/models/finance/FinanceSummaryDto";

const latest = (records: FinanceChangeDto[]) => {
    return [...records].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 3);
};

const FinanceOverview = ({ children }: { children: React.ReactNode }) => {
    const [data, setData] = useState<FinanceSummaryDto>({
        totalIncome: 0,
        totalExpenses: 0,
        currency: "CZK",
    });
    const [recent, setRecent] = useState<FinanceOverviewDto>();
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();
        const load = async () => {
            try {
                const today = new Date();
                const from = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 90);
                const [summary, overview] = await Promise.all([
                    apiClient.get("/finance/summary", { signal: controller.signal }),
                    apiClient.get("/finance/overview", {
                        params: { dateFrom: toParam(from), dateTo: toParam(today) },
                        signal: controller.signal,
                    }),
                ]);
                setData(summary.data);
                setRecent(overview.data);
            } catch (e) {
                if (axios.isCancel(e)) {
                    return;
                }
                setError("Summary could not be loaded.");
            }
        };
        load();
        return () => controller.abort();
    }, []);

    const income = data.totalIncome;
    const expenses = data.totalExpenses;
    const balance = round(income + expenses);
    const larger = Math.max(income, Math.abs(expenses));
    const incomeWidth = larger === 0 ? 0 : (income * 100) / larger;
    const expensesWidth = larger === 0 ? 0 : (Math.abs(expenses) * 100) / larger;

    return (
        <div className="slide-in grid flex-1 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] content-center items-center gap-12 max-tablet:grid-cols-2 max-tablet:gap-x-6 max-tablet:gap-y-12 max-phone:grid-cols-1">
            <SummaryCard
                income
                total={income}
                currency={data.currency}
                width={incomeWidth}
                records={recent && latest(recent.income)}
            />
            <section className="flex flex-col items-center gap-3 max-tablet:order-first max-tablet:col-span-2 max-phone:col-span-1">
                {children}
                <ErrorMessage text={error} />
                <div className="flex min-w-64 flex-col items-center gap-0.5 border-t border-(--border) pt-3">
                    <span className="label text-base">Balance</span>
                    <p className={`num text-3xl font-semibold ${amountColor(balance)}`}>
                        <CountUp value={balance} />
                        <span className="ml-2 font-sans text-base font-normal text-(--text-muted)">{data.currency}</span>
                    </p>
                </div>
            </section>
            <SummaryCard
                income={false}
                total={expenses}
                currency={data.currency}
                width={expensesWidth}
                records={recent && latest(recent.expenses)}
            />
        </div>
    );
};

export default FinanceOverview;
