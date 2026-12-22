import NotesView from "@/view/NotesView";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Notes",
    description: "Notes application - Xuan Tiep",
};

export default function Page() {
    return <NotesView />;
}
