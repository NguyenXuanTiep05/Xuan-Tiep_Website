import FinanceOverview from "@/components/dashboard/FinanceOverview";
import Clock from "@/components/shared/Clock";
import PageHeader from "@/components/shared/PageHeader";

const DashboardView = () => {
    return (
        <div className="slide-in content-wrapper">
            <PageHeader title="Dashboard" />
            <FinanceOverview>
                <Clock
                    clockSize="288px"
                    svgClassName="h-auto max-w-full"
                    dTimeClassName="num text-base text-(--text-lighter)"
                    containerClassName="max-w-full"
                    showFocus={false}
                />
            </FinanceOverview>
        </div>
    );
};

export default DashboardView;
