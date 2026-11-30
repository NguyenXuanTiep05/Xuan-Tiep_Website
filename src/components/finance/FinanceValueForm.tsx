"use client";
import { apiClient } from "@/api/client";
import FinanceChangeDto from "@/models/finance/FinanceChangeDto";
import React, { useEffect, useRef, useState } from "react";
import { isTyping } from "@/lib/shortcuts";
export default function FinanceValueForm({
    onAdd,
}: {
    onAdd: (r: FinanceChangeDto) => void;
}) {
    const [val, setVal] = useState<string>("");
    const [desc, setDesc] = useState<string>("");
    const [mode, setMode] = useState<boolean>(true);
    const [submitting, setSubmitting] = useState<boolean>(false);
    const [error, setError] = useState("");
    const amountRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (isTyping(e)) {
                return;
            }
            if (e.key === "a") {
                e.preventDefault();
                amountRef.current?.focus();
            }
            if (e.key === "i") {
                setMode(true);
            }
            if (e.key === "e") {
                setMode(false);
            }
        };

        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, []);

    const sendValue = async () => {
        try {
            if (Number(val) === 0 || submitting) return;
            setSubmitting(true);
            setError("");

            const value = mode ? Math.abs(Number(val)) : -Math.abs(Number(val));
            const description = desc.trim() == "" ? "Others" : desc;

            const res = await apiClient.post(
                mode ? "finance/create_income" : "finance/create_expense",
                { value, description },
            );
            onAdd({
                recordId: res.data.message,
                type: mode ? "income" : "expense",
                value,
                description,
                date: new Date().toISOString(),
                currency: "CZK",
            });

            setVal("");
            setDesc("");
            amountRef.current?.focus();
        } catch {
            setError("Record could not be saved.");
        }
        setSubmitting(false);
    };

    const HandleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();

        try {
            await sendValue();
        } catch {}
    };

    return (
        <form onSubmit={HandleSubmit} className="mb-2 shrink-0">
            <div className="flex flex-wrap items-center gap-2">
                <div className="flex shrink-0 gap-1 select-none">
                    <button
                        type="button"
                        onClick={() => setMode(true)}
                        className={`tag cursor-pointer py-1! ${mode ? "bg-(--color-positive)/25 text-(--success-text)" : "text-(--text-muted) hover:bg-(--bg-light)"}`}
                    >
                        Income
                    </button>
                    <button
                        type="button"
                        onClick={() => setMode(false)}
                        className={`tag cursor-pointer py-1! ${!mode ? "bg-(--color-negative)/25 text-(--warning-text)" : "text-(--text-muted) hover:bg-(--bg-light)"}`}
                    >
                        Expense
                    </button>
                </div>
                <div className="relative w-36 shrink-0 max-tablet-sm:flex-1">
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-(--text-muted) pointer-events-none select-none">
                        Kč
                    </span>
                    <input
                        ref={amountRef}
                        name="value"
                        type="number"
                        className="num w-full input-primary pl-8"
                        autoComplete="off"
                        placeholder="0"
                        value={val}
                        onChange={(e) => setVal(e.target.value)}
                    />
                </div>
                <input
                    name="description"
                    type="text"
                    className="min-w-48 flex-1 input-primary"
                    autoComplete="off"
                    placeholder="Description"
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                />
                <button
                    className="primary-btn btn py-1.5 max-phone:w-full"
                    type="submit"
                    disabled={Number(val) === 0 || submitting}
                >
                    Save
                </button>
            </div>
            {error && (
                <p className="mt-2 text-(--warning-text)">{error}</p>
            )}
        </form>
    );
}
