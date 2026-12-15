import FinanceView from "@/view/FinanceView";
import type { Metadata } from "next";
import PageTransition from "@/components/shared/PageTransition";
import { cookies } from "next/headers";

export const metadata: Metadata = {
    title: "Finance",
    description: "Finance overview for Xuan Tiep website",
};

export default async function Page() {
    const savedRange = (await cookies()).get("financeRange")?.value;
    return (
        <PageTransition>
            <FinanceView savedRange={savedRange} />
        </PageTransition>
    );
}
