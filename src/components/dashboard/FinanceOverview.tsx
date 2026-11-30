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
        <article className="card">
            <h2 className="card-header">
                <span>{"\u{F0128}"}</span>
                finance
                {err != "" ? <InfoTooltip text={err} /> : ""}
            </h2>
            <div className="flex flex-col gap-5 px-4 pt-3 pb-5">
                <div>
                    <div className="mb-1.5 flex items-baseline">
                        <span className="text-(--text-muted)">income</span>
                        <span className="num ml-auto text-(--success-text)">
                            +{income} {curr}
                        </span>
                    </div>
                    <div className="h-3 w-full border border-(--border) p-px">
                        <div
                            className="fill h-full bg-(--color-positive)"
                            style={{ width: `${!SpendBigger ? 100 : procent}%` }}
                        ></div>
                    </div>
                </div>
                <div>
                    <div className="mb-1.5 flex items-baseline">
                        <span className="text-(--text-muted)">spending</span>
                        <span className="num ml-auto text-(--warning-text)">
                            {expenses} {curr}
                        </span>
                    </div>
                    <div className="h-3 w-full border border-(--border) p-px">
                        <div
                            className="fill h-full bg-(--color-negative)"
                            style={{ width: `${SpendBigger ? 100 : procent}%` }}
                        ></div>
                    </div>
                </div>
            </div>
        </article>
    );
};

export default FinanceOverview;
