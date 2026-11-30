// app/(main)/layout.tsx
import Header from "@/components/shared/Header";
import StatusLine from "@/components/shared/StatusLine";

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <main id="root">
            <Header />
            {children}
            <StatusLine />
        </main>
    );
}
