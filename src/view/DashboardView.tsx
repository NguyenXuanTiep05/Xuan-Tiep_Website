import FinanceOverview from "../components/dashboard/FinanceOverview";
import Clock from "@/components/shared/Clock";

const DashboardView = () => {
    return (
        <div className="slide-in content-wrapper">
            <h1 className="page-title">Dashboard</h1>
            <div className="slide-in grid grid-cols-[auto_minmax(0,28rem)] items-start gap-4 max-tablet-sm:grid-cols-1">
                <Clock
                    dTimeClassName="num text-sm text-(--text-muted)"
                    ContainerClassName="card w-[220px] py-6 max-tablet-sm:w-full"
                    clockSize="160"
                    showFocus={false}
                />
                <FinanceOverview />
            </div>
        </div>
    );
};

export default DashboardView;
