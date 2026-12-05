export default interface FinanceChangeDto {
    recordId: string;
    value: number;
    currency: string;
    description: string;
    date: string;
    type: string;
    category: string | null;
}
