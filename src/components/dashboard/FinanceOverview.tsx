"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { apiClient } from "@/api/client";
import ErrorMessage from "@/components/shared/ErrorMessage";
import { formatMoney } from "@/lib/format";
import FinanceSummaryDto from "@/models/finance/FinanceSummaryDto";
import "@/assets/FinanceOverview.css";

const FinanceOverview = () => {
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
        <section className="w-96 min-w-0 shrink max-tablet-sm:w-full">
            <h2 className="heading">
                Finance
            </h2>
            <ErrorMessage text={error} className="mb-4" />
            <p className={`num mb-6 text-3xl font-semibold ${balance >= 0 ? "text-(--success-text)" : "text-(--warning-text)"}`}>
                {formatMoney(balance)}
                <span className="ml-1.5 text-sm font-normal text-(--text-muted)">{currency}</span>
            </p>
            <div className="flex flex-col gap-6">
                <div>
                    <div className="mb-2 flex items-baseline">
                        <span className="text-(--text-lighter)">income</span>
                        <span className="num ml-auto text-(--success-text)">
                            {formatMoney(income)} {currency}
                        </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden bg-(--bg-light)">
                        <div
                            className="fill h-full bg-(--color-positive)"
                            style={{ width: `${incomeWidth}%` }}
                        ></div>
                    </div>
                </div>
                <div>
                    <div className="mb-2 flex items-baseline">
                        <span className="text-(--text-lighter)">expenses</span>
                        <span className="num ml-auto text-(--warning-text)">
                            {formatMoney(expenses)} {currency}
                        </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden bg-(--bg-light)">
                        <div
                            className="fill h-full bg-(--color-negative)"
                            style={{ width: `${expensesWidth}%` }}
                        ></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FinanceOverview;
