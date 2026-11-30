"use client";

const IncomeExpense = ({ amounts }: { amounts: number[] }) => {
    return (
        <article className="card">
            <h2 className="card-header">
                <span className="text-sm leading-none">{"\u{F05D1}"}</span>
                Balance
            </h2>
            <p
                className={`num px-4 py-5 text-3xl font-semibold ${amounts[0] > 0 ? "text-(--success-text)" : "text-(--warning-text)"}`}
            >
                {amounts[0]}
                <span className="ml-2 text-sm font-normal text-(--text-muted)">
                    CZK
                </span>
            </p>
            <div className="grid grid-cols-2 border-t border-(--border)">
                <div className="p-4">
                    <h3 className="label">Income</h3>
                    <p
                        className={`num mt-1 ${amounts[1] > 0 ? "text-(--success-text)" : "text-(--warning-text)"}`}
                    >
                        {amounts[1]} CZK
                    </p>
                </div>
                <div className="border-l border-(--border) p-4">
                    <h3 className="label">Expenses</h3>
                    <p
                        className={`num mt-1 ${amounts[2] > 0 ? "text-(--success-text)" : "text-(--warning-text)"}`}
                    >
                        {amounts[2]} CZK
                    </p>
                </div>
            </div>
        </article>
    );
};

export default IncomeExpense;
