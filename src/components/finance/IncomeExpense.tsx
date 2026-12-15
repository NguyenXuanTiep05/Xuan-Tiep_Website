import { formatMoney } from "@/lib/format";

const IncomeExpense = ({ amounts }: { amounts: number[] }) => {
    return (
        <section className="shrink-0">
            <h2 className="heading">Overview</h2>
            <dl className="flex flex-col gap-0.5">
                <div className="flex items-baseline gap-2 px-2 py-1.5 hover:bg-(--bg-light)">
                    <dt className="w-28 shrink-0 text-(--text-muted) max-phone:w-20">balance</dt>
                    <dd
                        className={`num min-w-0 break-all text-2xl font-semibold ${amounts[0] >= 0 ? "text-(--success-text)" : "text-(--warning-text)"}`}
                    >
                        {formatMoney(amounts[0])}
                        <span className="ml-1.5 text-sm font-normal text-(--text-muted)">CZK</span>
                    </dd>
                </div>
                <div className="flex items-baseline gap-2 px-2 py-1.5 hover:bg-(--bg-light)">
                    <dt className="w-28 shrink-0 text-(--text-muted) max-phone:w-20">income</dt>
                    <dd className="num text-(--success-text)">{formatMoney(amounts[1])} CZK</dd>
                </div>
                <div className="flex items-baseline gap-2 px-2 py-1.5 hover:bg-(--bg-light)">
                    <dt className="w-28 shrink-0 text-(--text-muted) max-phone:w-20">expenses</dt>
                    <dd className="num text-(--warning-text)">{formatMoney(amounts[2])} CZK</dd>
                </div>
            </dl>
        </section>
    );
};

export default IncomeExpense;
