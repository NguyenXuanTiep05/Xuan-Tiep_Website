import DashboardView from "@/view/DashboardView";
import type { Metadata } from "next";
import PageTransition from "@/components/shared/PageTransition";

export const metadata: Metadata = {
    title: "Dashboard",
    description: "Dashboard for Xuan Tiep website",
};

export default function Page() {
    return (
        <PageTransition>
            <DashboardView />
        </PageTransition>
    );
}
