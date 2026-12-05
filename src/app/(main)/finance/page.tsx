import FinanceView from "@/view/FinanceView";
import type { Metadata } from "next";
import { cookies } from "next/headers";

export const metadata: Metadata = {
    title: "XT - Finances",
    description: "Finance overview for Xuan Tiep website",
};

export default async function Page() {
    const savedRange = (await cookies()).get("financeRange")?.value;
    return <FinanceView savedRange={savedRange} />;
}
