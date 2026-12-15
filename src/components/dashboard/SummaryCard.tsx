import { CSSProperties } from "react";
import CountUp from "@/components/shared/CountUp";
import Frame from "@/components/shared/Frame";
import { formatMoney } from "@/lib/format";
import FinanceChangeDto from "@/models/finance/FinanceChangeDto";

const SummaryCard = ({
    income,
    total,
    currency,
    width,
    records,
}: {
    income: boolean;
    total: number;
    currency: string;
    width: number;
    records?: FinanceChangeDto[];
}) => {
    const color = income ? "text-(--success-text)" : "text-(--warning-text)";
    return (
        <Frame
            className={`mt-36 flex -translate-y-1/2 flex-col gap-3.5 self-start px-8 pt-9 pb-7 max-tablet:mt-0 max-tablet:translate-y-0 max-tablet:self-center max-phone:px-6 ${income ? "items-end text-right" : "items-start"}`}
        >
            <h2 className="plaque">{income ? "Income" : "Expenses"}</h2>
            <p className={`num text-2xl font-semibold ${color}`}>
                <CountUp value={total} />
                <span className="ml-2 font-sans text-base font-normal text-(--text-muted)">{currency}</span>
            </p>
            <div className={`flex h-1.5 w-full overflow-hidden bg-(--bg-light) ${income ? "justify-end" : ""}`}>
                <div
                    className={`fill h-full ${income ? "bg-(--color-positive)" : "bg-(--color-negative)"}`}
                    style={{ width: `${width}%`, transformOrigin: income ? "right" : "left" }}
                ></div>
            </div>
            {records && (
                <ul className="w-full border-t border-(--border) pt-2.5 text-left">
                    {records.map((record, index) => (
                        <li key={record.recordId} className="row-in flex items-baseline gap-3 py-0.5" style={{ "--i": index } as CSSProperties}>
                            <span className="label w-14 shrink-0">
                                {new Date(record.date).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                            </span>
                            <span className="flex-1 truncate text-(--text-lighter)">{record.description}</span>
                            <span className={`num ${color}`}>{formatMoney(record.value)}</span>
                        </li>
                    ))}
                </ul>
            )}
        </Frame>
    );
};

export default SummaryCard;
