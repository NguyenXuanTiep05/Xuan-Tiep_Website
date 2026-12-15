import Header from "@/components/shared/Header";
import { cookies } from "next/headers";

export default async function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const store = await cookies();
    let className = "flex-col";
    if (!store.has("intro")) {
        className = store.has("handoff") ? "intro handoff flex-col" : "intro flex-col";
    }
    return (
        <main id="root" className={className}>
            <Header />
            {children}
        </main>
    );
}
