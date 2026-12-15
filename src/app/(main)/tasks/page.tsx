import TasksView from "@/view/TasksView";
import type { Metadata } from "next";
import PageTransition from "@/components/shared/PageTransition";

export const metadata: Metadata = {
    title: "Tasks",
    description: "Personal task board",
};

export default function Page() {
    return (
        <PageTransition>
            <TasksView />
        </PageTransition>
    );
}
