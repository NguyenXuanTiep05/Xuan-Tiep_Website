import HelpView from "@/view/HelpView";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Help",
    description: "Keyboard shortcuts for Xuan Tiep website",
};

export default function Page() {
    return <HelpView />;
}
