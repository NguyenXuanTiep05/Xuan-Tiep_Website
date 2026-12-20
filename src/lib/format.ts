export const round = (value: number) => {
    return Math.round(value * 100) / 100;
};

export const toParam = (date: Date) => {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
};

export const currentMonth = () => {
    const today = new Date();
    return {
        from: new Date(today.getFullYear(), today.getMonth(), 1),
        to: new Date(today.getFullYear(), today.getMonth() + 1, 0),
    };
};

export const formatMoney = (value: number) => {
    return value.toLocaleString("cs-CZ", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

export const amountColor = (value: number) => {
    if (value > 0) {
        return "text-(--success-text)";
    }
    if (value < 0) {
        return "text-(--warning-text)";
    }
    return "text-(--text-lighter)";
};
