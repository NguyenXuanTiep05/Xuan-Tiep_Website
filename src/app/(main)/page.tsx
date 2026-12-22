import DashboardView from "@/view/DashboardView";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Dashboard",
    description: "Dashboard for Xuan Tiep website",
};

export default function Page() {
    return <DashboardView />;
}
