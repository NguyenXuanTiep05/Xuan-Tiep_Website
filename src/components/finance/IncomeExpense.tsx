import CountUp from "@/components/shared/CountUp";
import { amountColor, round } from "@/lib/format";

const IncomeExpense = ({ income, expenses }: { income: number; expenses: number }) => {
    const balance = round(income + expenses);
    return (
        <section className="shrink-0">
            <dl className="flex flex-col gap-0.5">
                <div className="flex items-baseline gap-2 px-2 py-1.5 hover:bg-(--bg-light)">
                    <dt className="w-28 shrink-0 italic text-(--text-muted) max-phone:w-20">Balance</dt>
                    <dd className={`num min-w-0 break-all text-2xl font-semibold ${amountColor(balance)}`}>
                        <CountUp value={balance} />
                        <span className="ml-2 font-sans text-base font-normal text-(--text-muted)">CZK</span>
                    </dd>
                </div>
                <div className="flex items-baseline gap-2 px-2 py-1.5 hover:bg-(--bg-light)">
                    <dt className="w-28 shrink-0 italic text-(--text-muted) max-phone:w-20">Income</dt>
                    <dd className="num text-(--success-text)"><CountUp value={income} /> CZK</dd>
                </div>
                <div className="flex items-baseline gap-2 px-2 py-1.5 hover:bg-(--bg-light)">
                    <dt className="w-28 shrink-0 italic text-(--text-muted) max-phone:w-20">Expenses</dt>
                    <dd className="num text-(--warning-text)"><CountUp value={expenses} /> CZK</dd>
                </div>
            </dl>
        </section>
    );
};

export default IncomeExpense;
