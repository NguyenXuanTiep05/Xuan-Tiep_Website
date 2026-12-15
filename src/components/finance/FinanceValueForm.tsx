"use client";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { apiClient } from "@/api/client";
import Emblem from "@/components/shared/Emblem";
import ErrorMessage from "@/components/shared/ErrorMessage";
import CategoryPicker from "@/components/finance/CategoryPicker";
import { skipShortcut } from "@/lib/shortcuts";
import FinanceChangeDto from "@/models/finance/FinanceChangeDto";
import FinanceCategoryDto from "@/models/finance/FinanceCategoryDto";

const FinanceValueForm = ({ onAdd }: { onAdd: (record: FinanceChangeDto) => void }) => {
    const [val, setVal] = useState("");
    const [desc, setDesc] = useState("");
    const [mode, setMode] = useState(true);
    const [categories, setCategories] = useState<FinanceCategoryDto[]>([]);
    const [category, setCategory] = useState("Other");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [bloom, setBloom] = useState(0);
    const amountRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const load = async () => {
            try {
                const res = await apiClient.get("finance/categories");
                setCategories(res.data);
            } catch {
                setError("Categories could not be loaded.");
            }
        };
        load();
    }, []);

    const switchMode = (income: boolean) => {
        if (income === mode) {
            return;
        }
        setMode(income);
        setCategory("Other");
    };

    const handleKey = useEffectEvent((e: KeyboardEvent) => {
        if (skipShortcut(e)) {
            return;
        }
        const key = e.key.toLowerCase();
        if (key === "a") {
            e.preventDefault();
            amountRef.current?.focus();
        }
        if (key === "i") {
            switchMode(true);
        }
        if (key === "e") {
            switchMode(false);
        }
    });

    useEffect(() => {
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, []);

    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();
        if (Number(val) === 0 || submitting) {
            return;
        }
        try {
            setSubmitting(true);
            setError("");

            const value = mode ? Math.abs(Number(val)) : -Math.abs(Number(val));
            const description = desc.trim() === "" ? "Others" : desc;

            const res = await apiClient.post(
                mode ? "finance/create_income" : "finance/create_expense",
                { value, description, category },
            );
            onAdd({
                recordId: res.data.message,
                type: mode ? "income" : "expense",
                value,
                description,
                date: new Date().toISOString(),
                currency: "CZK",
                category,
            });

            setBloom((prev) => prev + 1);
            setVal("");
            setDesc("");
            setCategory("Other");
            amountRef.current?.focus();
        } catch {
            setError("Record could not be saved.");
        }
        setSubmitting(false);
    };

    return (
        <form onSubmit={handleSubmit} className="mb-2 shrink-0">
            <div className="flex flex-wrap items-center gap-2 max-tablet:grid max-tablet:grid-cols-[auto_1fr_1fr] max-phone:grid-cols-[auto_1fr]">
                <div className="flex shrink-0 gap-1 select-none">
                    <button
                        type="button"
                        onClick={() => switchMode(true)}
                        className={`tag cursor-pointer py-1! ${mode ? "income-tag" :"text-(--text-muted) hover:bg-(--bg-light)"}`}
                    >
                        Income
                    </button>
                    <button
                        type="button"
                        onClick={() => switchMode(false)}
                        className={`tag cursor-pointer py-1! ${!mode ? "expense-tag" :"text-(--text-muted) hover:bg-(--bg-light)"}`}
                    >
                        Expense
                    </button>
                </div>
                <div className="relative w-36 shrink-0 max-tablet:w-auto">
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-(--text-muted) pointer-events-none select-none">
                        CZK
                    </span>
                    <input
                        ref={amountRef}
                        name="value"
                        type="number"
                        className="num w-full input-primary pl-11"
                        autoComplete="off"
                        placeholder="0"
                        value={val}
                        onChange={(e) => setVal(e.target.value)}
                    />
                </div>
                <CategoryPicker
                    options={categories
                        .filter((c) => c.type === (mode ? "income" : "expense"))
                        .map((c) => c.category)}
                    value={category}
                    onChange={setCategory}
                />
                <input
                    name="description"
                    type="text"
                    className="min-w-48 flex-1 input-primary max-tablet:col-span-2 max-tablet:min-w-0"
                    autoComplete="off"
                    placeholder="Description"
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                />
                <div className="relative max-phone:col-span-2">
                    <button
                        className="primary-btn btn w-full py-1.5"
                        type="submit"
                        disabled={Number(val) === 0 || submitting}
                    >
                        Save
                    </button>
                    {bloom > 0 && (
                        <Emblem
                            key={bloom}
                            className="emblem-bloom pointer-events-none absolute -top-8 left-1/2 -ml-3.5 size-7"
                        />
                    )}
                </div>
            </div>
            <ErrorMessage text={error} className="mt-2" />
        </form>
    );
};

export default FinanceValueForm;
