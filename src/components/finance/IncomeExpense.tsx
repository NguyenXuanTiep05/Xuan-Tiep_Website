"use client";

const IncomeExpense = ({ amounts }: { amounts: number[] }) => {
    return (
        <article className="card">
            <h2 className="card-header">
                <span>{"\u{F05D1}"}</span>
                balance
            </h2>
            <p
                className={`num px-4 pt-3 pb-4 text-3xl font-semibold ${amounts[0] > 0 ? "text-(--success-text)" : "text-(--warning-text)"}`}
            >
                {amounts[0]}
                <span className="ml-2 text-sm font-normal text-(--text-muted)">
                    CZK
                </span>
            </p>
            <div className="flex gap-6 border-t border-dashed border-(--border) px-4 py-3">
                <p>
                    <span className="label mr-2">in</span>
                    <span className="num text-(--success-text)">+{amounts[1]}</span>
                </p>
                <p>
                    <span className="label mr-2">out</span>
                    <span className="num text-(--warning-text)">{amounts[2]}</span>
                </p>
            </div>
        </article>
    );
};

export default IncomeExpense;
