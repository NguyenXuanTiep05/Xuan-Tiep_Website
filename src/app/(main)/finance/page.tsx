import FinanceView from "@/view/FinanceView";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "XT - Finances",
    description: "Finance overview for Xuan Tiep website",
};

export default function Page() {
    // const token = (await cookies()).get("token")?.value;

    // const res = await fetch("https://xuan-tiep.com/api/auth/verify", {
    //   headers: { cookie: `token=${token}` },
    //   cache: "no-store",
    // });

    // if (res.status === 401) redirect("/login");

    return <FinanceView />;
}
