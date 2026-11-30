import FinanceOverview from "../components/dashboard/FinanceOverview";
import Clock from "@/components/shared/Clock";
import PageHeader from "@/components/shared/PageHeader";

const DashboardView = () => {
    return (
        <div className="slide-in content-wrapper">
            <PageHeader title="Dashboard" />
            <div className="slide-in flex items-start gap-10 max-tablet-sm:flex-col max-tablet-sm:gap-8">
                <section className="max-w-full">
                    <h2 className="heading">Clock</h2>
                    <div className="callout flex aspect-square w-72 max-w-full shrink-0">
                        <Clock
                            dTimeClassName="num text-lg text-(--text-lighter)"
                            ContainerClassName="flex-1 min-h-0 w-full py-6"
                            showFocus={false}
                        />
                    </div>
                </section>
                <FinanceOverview />
            </div>
        </div>
    );
};

export default DashboardView;
