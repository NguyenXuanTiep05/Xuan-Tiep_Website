// app/(main)/layout.tsx
import Header from "@/components/shared/Header";

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <main id="root" className="max-tablet:flex-col-reverse">
            <Header />
            {children}
        </main>
    );
}
