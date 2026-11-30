"use client";
import { useEffect, useState } from "react";
import { apiClient } from "@/api/client";
import FinanceList from "@/components/finance/FinanceList";
import FinanceValueForm from "@/components/finance/FinanceValueForm";
import IncomeExpense from "@/components/finance/IncomeExpense";
import FinanceOverviewDto from "@/models/finance/FinanceOverviewDto";
import FinanceChangeDto from "@/models/finance/FinanceChangeDto";
import "@/assets/FinanceOverview.css";
import axios from "axios";
import PageHeader from "@/components/shared/PageHeader";

// const incomeNames = [
//     "Salary",
//     "Freelance project",
//     "Bonus",
//     "Sold old phone",
//     "Interest",
//     "Gift",
// ];
// const expenseNames = [
//     "Rent",
//     "Groceries",
//     "Internet",
//     "Electricity",
//     "Fuel",
//     "Restaurant",
//     "Netflix",
//     "Gym",
//     "Pharmacy",
//     "Clothes",
//     "Phone bill",
//     "Coffee",
// ];
//
// function createMockOverview(count = 60): FinanceOverviewDto {
//     const income: FinanceChangeDto[] = [];
//     const expenses: FinanceChangeDto[] = [];
//
//     for (let i = 1; i <= count; i++) {
//         const isIncome = i % 4 === 0; // every 4th record is income
//         const names = isIncome ? incomeNames : expenseNames;
//         const month = String((i % 12) + 1).padStart(2, "0");
//         const day = String((i % 28) + 1).padStart(2, "0");
//
//         const item: FinanceChangeDto = {
//             recordId: i,
//             value: isIncome
//                 ? 5000 + ((i * 7919) % 4000000000)
//                 : (80 + ((i * 3571) % 1200000000)) * -1,
//             currency: "CZK",
//             description: names[i % names.length],
//             date: `2026-${month}-${day}`,
//             type: isIncome ? "income" : "expense",
//         };
//
//         (isIncome ? income : expenses).push(item);
//     }
//
//     return {
//         income,
//         expenses,
//         summary: {
//             totalIncome: income.reduce((sum, x) => sum + x.value, 0),
//             totalExpenses: expenses.reduce((sum, x) => sum + x.value, 0),
//             currency: "CZK",
//         },
//     };
// }

const FinanceView = () => {
    const [data, setData] = useState<FinanceOverviewDto>();
    const [err, setErr] = useState("");
    const [added, setAdded] = useState("");

    useEffect(() => {
        const controller = new AbortController();
        apiClient
            .get("/finance/overview", { signal: controller.signal })
            .then((res) => {
                setData(res.data);
            })
            .catch((error) => {
                // setData(() => createMockOverview());
                if (axios.isCancel(error)) return;
                setErr("Records could not be loaded.");
            });
        return () => controller.abort();
    }, []);

    const addRecord = (record: FinanceChangeDto) => {
        setAdded(`${record.type}-${record.recordId}`);
        setData((prev) => {
            if (!prev) return prev;

            if (record.type === "income") {
                const next = {
                    ...prev,
                    income: [record, ...prev.income],
                    summary: {
                        ...prev.summary,
                        totalIncome: prev.summary.totalIncome + record.value,
                    },
                };
                return next;
            } else {
                const next = {
                    ...prev,
                    expenses: [record, ...prev.expenses],
                    summary: {
                        ...prev.summary,
                        totalExpenses:
                            prev.summary.totalExpenses + record.value,
                    },
                };
                return next;
            }
        });
    };

    const removeRecord = (id: string, type: string) => {
        setData((prev) => {
            if (!prev) return prev;

            if (type === "income") {
                const removed = prev.income.find((r) => r.recordId === id);
                return {
                    ...prev,
                    income: prev.income.filter((r) => r.recordId !== id),
                    summary: {
                        ...prev.summary,
                        totalIncome:
                            prev.summary.totalIncome - (removed?.value ?? 0),
                    },
                };
            } else {
                const removed = prev.expenses.find((r) => r.recordId === id);
                return {
                    ...prev,
                    expenses: prev.expenses.filter((r) => r.recordId !== id),
                    summary: {
                        ...prev.summary,
                        totalExpenses:
                            prev.summary.totalExpenses - (removed?.value ?? 0),
                    },
                };
            }
        });
    };

    return (
        <div className="slide-in content-wrapper">
            <PageHeader title="Finance" />
            {err && (
                <p className="mb-4 shrink-0 text-(--warning-text)">{err}</p>
            )}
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
                        History={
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
