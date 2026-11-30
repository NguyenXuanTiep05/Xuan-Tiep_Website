import FinanceOverview from "../components/dashboard/FinanceOverview";
import Clock from "@/components/shared/Clock";

const DashboardView = () => {
    return (
        <div className="slide-in content-wrapper">
            <h1 className="page-title">Dashboard</h1>
            <div className="slide-in grid grid-cols-[16rem_minmax(0,32rem)] items-start gap-6 max-tablet-sm:grid-cols-1">
                <section className="card">
                    <h2 className="card-header">
                        <span>{"\u{F0135}"}</span>
                        clock
                    </h2>
                    <Clock
                        dTimeClassName="num text-(--text-muted)"
                        ContainerClassName="w-full pt-3 pb-5"
                        clockSize="150"
                        showFocus={false}
                    />
                </section>
                <FinanceOverview />
            </div>
        </div>
    );
};

export default DashboardView;
