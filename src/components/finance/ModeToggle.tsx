const ModeToggle = ({
    income,
    onChange,
    className = "",
}: {
    income: boolean;
    onChange: (income: boolean) => void;
    className?: string;
}) => {
    return (
        <span className={`relative grid shrink-0 grid-cols-2 gap-1 select-none ${className}`}>
            <span
                className={`absolute inset-y-0 left-0 w-[calc(50%_-_0.125rem)] transition-[translate,background-color] duration-400 ease-(--ease-punch) ${income ? "bg-(--color-positive)/25" : "translate-x-[calc(100%_+_0.25rem)] bg-(--color-negative)/25"}`}
            ></span>
            <button
                type="button"
                onClick={() => onChange(true)}
                className={`tag relative cursor-pointer justify-center py-1! font-normal transition-colors ${income ? "text-(--success-text)" : "text-(--text-muted) hover:bg-(--bg-light)"}`}
            >
                Income
            </button>
            <button
                type="button"
                onClick={() => onChange(false)}
                className={`tag relative cursor-pointer justify-center py-1! font-normal transition-colors ${!income ? "text-(--warning-text)" : "text-(--text-muted) hover:bg-(--bg-light)"}`}
            >
                Expense
            </button>
        </span>
    );
};

export default ModeToggle;
