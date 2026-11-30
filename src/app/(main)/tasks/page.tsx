import TasksView from "@/view/TasksView";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "XT - Tasks",
    description: "Personal task board",
};

export default function Page() {
    return <TasksView />;
}
