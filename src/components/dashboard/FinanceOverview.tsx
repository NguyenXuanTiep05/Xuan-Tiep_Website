"use client";
import "../../assets/FinanceOverview.css";
import FinanceSummaryDto from "@/models/finance/FinanceSummaryDto";

import { apiClient } from "@/api/client";

import { useEffect, useState } from "react";

import InfoTooltip from "../shared/InfoTooltip";
import axios from "axios";
const FinanceOverview = () => {
    const [data, setData] = useState<FinanceSummaryDto>({
        totalIncome: 0,
        totalExpenses: 0,
        currency: "CZK",
    });
    const [err, setErr] = useState("");
    useEffect(() => {
        const controller = new AbortController();
        apiClient
            .get(`/finance/summary`, {})
            .then((res) => {
                setData(res.data);
            })
            .catch((error) => {
                if (axios.isCancel(error)) return;
                setErr(error.message);
            });

        return () => controller.abort();
    }, []);

    const income = data?.totalIncome;
    const expenses = data?.totalExpenses;
    const curr = data!.currency;
    const SpendBigger = Math.abs(expenses) > income;
    const procent =
        (Math.abs(SpendBigger ? income : expenses) * 100) /
        Math.abs(SpendBigger ? expenses : income);

    return (
        <section className="w-96 min-w-0 shrink max-tablet-sm:w-full">
            <h2 className="heading">
                Finance
                {err != "" ? <InfoTooltip text={err} /> : ""}
            </h2>
            <div className="flex flex-col gap-6">
                <div>
                    <div className="mb-2 flex items-baseline">
                        <span className="text-(--text-lighter)">Income</span>
                        <span className="num ml-auto text-(--success-text)">
                            {income} {curr}
                        </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden bg-(--bg-light)">
                        <div
                            className="fill h-full bg-(--color-positive)"
                            style={{ width: `${!SpendBigger ? 100 : procent}%` }}
                        ></div>
                    </div>
                </div>
                <div>
                    <div className="mb-2 flex items-baseline">
                        <span className="text-(--text-lighter)">Spending</span>
                        <span className="num ml-auto text-(--warning-text)">
                            {expenses} {curr}
                        </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden bg-(--bg-light)">
                        <div
                            className="fill h-full bg-(--color-negative)"
                            style={{ width: `${SpendBigger ? 100 : procent}%` }}
                        ></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FinanceOverview;
