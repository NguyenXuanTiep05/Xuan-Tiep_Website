"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { apiClient } from "@/api/client";
import ErrorMessage from "@/components/shared/ErrorMessage";
import Frame from "@/components/shared/Frame";
import { formatMoney } from "@/lib/format";
import FinanceSummaryDto from "@/models/finance/FinanceSummaryDto";
import "@/assets/FinanceOverview.css";

const FinanceOverview = ({ children }: { children: React.ReactNode }) => {
    const [data, setData] = useState<FinanceSummaryDto>({
        totalIncome: 0,
        totalExpenses: 0,
        currency: "CZK",
    });
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();
        const load = async () => {
            try {
                const res = await apiClient.get("/finance/summary", { signal: controller.signal });
                setData(res.data);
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
    const currency = data.currency;
    const balance = Math.round((income + expenses) * 100) / 100;
    const larger = Math.max(income, Math.abs(expenses));
    const incomeWidth = larger === 0 ? 0 : (income * 100) / larger;
    const expensesWidth = larger === 0 ? 0 : (Math.abs(expenses) * 100) / larger;

    return (
        <div className="slide-in grid flex-1 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] content-center items-center gap-12 max-tablet:grid-cols-2 max-tablet:gap-x-6 max-tablet:gap-y-12 max-phone:grid-cols-1">
            <Frame className="flex flex-col items-end gap-3.5 px-8 pt-9 pb-7 text-right max-phone:px-6">
                <h2 className="plaque">Income</h2>
                <p className="num text-2xl font-semibold text-(--success-text)">
                    {formatMoney(income)}
                    <span className="ml-2 font-sans text-base font-normal text-(--text-muted)">{currency}</span>
                </p>
                <div className="flex h-1.5 w-full justify-end overflow-hidden bg-(--bg-light)">
                    <div
                        className="fill h-full bg-(--color-positive)"
                        style={{ width: `${incomeWidth}%`, transformOrigin: "right" }}
                    ></div>
                </div>
            </Frame>
            <section className="flex flex-col items-center gap-3 max-tablet:order-first max-tablet:col-span-2 max-phone:col-span-1">
                {children}
                <ErrorMessage text={error} />
                <div className="flex min-w-64 flex-col items-center gap-0.5 border-t border-(--border) pt-3">
                    <span className="label text-base">Balance</span>
                    <p className={`num text-3xl font-semibold ${balance >= 0 ? "text-(--success-text)" : "text-(--warning-text)"}`}>
                        {formatMoney(balance)}
                        <span className="ml-2 font-sans text-base font-normal text-(--text-muted)">{currency}</span>
                    </p>
                </div>
            </section>
            <Frame className="flex flex-col items-start gap-3.5 px-8 pt-9 pb-7 max-phone:px-6">
                <h2 className="plaque">Expenses</h2>
                <p className="num text-2xl font-semibold text-(--warning-text)">
                    {formatMoney(expenses)}
                    <span className="ml-2 font-sans text-base font-normal text-(--text-muted)">{currency}</span>
                </p>
                <div className="h-1.5 w-full overflow-hidden bg-(--bg-light)">
                    <div
                        className="fill h-full bg-(--color-negative)"
                        style={{ width: `${expensesWidth}%` }}
                    ></div>
                </div>
            </Frame>
        </div>
    );
};

export default FinanceOverview;
