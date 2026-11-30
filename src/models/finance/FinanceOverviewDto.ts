import FinanceSummaryDto from "@/models/finance/FinanceSummaryDto";
import FinanceChangeDto from "@/models/finance/FinanceChangeDto";

export default interface FinanceOverviewDto {
    income: FinanceChangeDto[];
    expenses: FinanceChangeDto[];
    summary: FinanceSummaryDto;
}
