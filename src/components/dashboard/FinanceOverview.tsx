"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { apiClient } from "@/api/client";
import ErrorMessage from "@/components/shared/ErrorMessage";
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
    const spendBigger = Math.abs(expenses) > income;
    const percent =
        (Math.abs(spendBigger ? income : expenses) * 100) /
        Math.abs(spendBigger ? expenses : income);

    return (
        <section className="w-96 min-w-0 shrink max-tablet-sm:w-full">
            <h2 className="heading">
                Finance
            </h2>
            <ErrorMessage text={error} className="mb-4" />
            <div className="flex flex-col gap-6">
                <div>
                    <div className="mb-2 flex items-baseline">
                        <span className="text-(--text-lighter)">Income</span>
                        <span className="num ml-auto text-(--success-text)">
                            {income} {currency}
                        </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden bg-(--bg-light)">
                        <div
                            className="fill h-full bg-(--color-positive)"
                            style={{ width: `${!spendBigger ? 100 : percent}%` }}
                        ></div>
                    </div>
                </div>
                <div>
                    <div className="mb-2 flex items-baseline">
                        <span className="text-(--text-lighter)">Spending</span>
                        <span className="num ml-auto text-(--warning-text)">
                            {expenses} {currency}
                        </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden bg-(--bg-light)">
                        <div
                            className="fill h-full bg-(--color-negative)"
                            style={{ width: `${spendBigger ? 100 : percent}%` }}
                        ></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FinanceOverview;
