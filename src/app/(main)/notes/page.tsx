import NotesView from "@/view/NotesView";
import type { Metadata } from "next";
import PageTransition from "@/components/shared/PageTransition";

export const metadata: Metadata = {
    title: "Notes",
    description: "Notes application - Xuan Tiep",
};

export default function Page() {
    return (
        <PageTransition>
            <NotesView />
        </PageTransition>
    );
}
