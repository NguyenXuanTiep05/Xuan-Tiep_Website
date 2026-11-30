"use client";
import Clock from "@/components/shared/Clock";
import PageHeader from "@/components/shared/PageHeader";

const TasksView = () => {
    return (
        <div className="slide-in content-wrapper">
            <PageHeader title="Tasks" />
            <div className="callout flex aspect-square w-72 max-w-full shrink-0">
                <Clock
                    dTimeClassName="num text-lg text-(--text-lighter)"
                    ContainerClassName="flex-1 min-h-0 w-full py-6"
                />
            </div>
        </div>
    );
};

export default TasksView;
