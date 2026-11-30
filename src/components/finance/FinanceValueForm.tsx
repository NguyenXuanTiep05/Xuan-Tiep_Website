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
        <form onSubmit={HandleSubmit} className="card">
            <div className="card-header">
                <span>{"\u{F0415}"}</span>
                add record
            </div>
            <div className="flex flex-col gap-4 px-4 pt-3 pb-4">
                <div className="flex w-fit border border-(--highlight) select-none">
                    <button
                        type="button"
                        onClick={() => setMode(true)}
                        className={`px-3 py-0.5 cursor-pointer transition-colors duration-100 ${mode ? "bg-(--color-positive) text-(--bg-dark)" : "text-(--text-muted) hover:text-(--text)"}`}
                    >
                        income
                    </button>
                    <button
                        type="button"
                        onClick={() => setMode(false)}
                        className={`px-3 py-0.5 cursor-pointer transition-colors duration-100 ${!mode ? "bg-(--color-negative) text-(--text)" : "text-(--text-muted) hover:text-(--text)"}`}
                    >
                        expense
                    </button>
                </div>
                <div className="flex gap-4 max-phone:flex-col">
                    <label className="flex w-32 items-baseline gap-2 max-phone:w-full">
                        <span className="text-(--text-muted)">Kč</span>
                        <input
                            ref={amountRef}
                            name="value"
                            type="number"
                            className="num w-full input-primary"
                            autoComplete="off"
                            placeholder="0"
                            value={val}
                            onChange={(e) => setVal(e.target.value)}
                        />
                    </label>
                    <input
                        name="description"
                        type="text"
                        className="min-w-0 flex-1 input-primary"
                        autoComplete="off"
                        placeholder="description"
                        value={desc}
                        onChange={(e) => setDesc(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-4">
                    {error && (
                        <p className="text-(--warning-text)">{error}</p>
                    )}
                    <button
                        className="primary-btn btn ml-auto"
                        type="submit"
                        disabled={Number(val) === 0 || submitting}
                    >
                        save {"\u23CE"}
                    </button>
                </div>
            </div>
        </form>
    );
}
