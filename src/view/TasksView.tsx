"use client";
import Clock from "@/components/shared/Clock";

const TasksView = () => {
    return (
        <div className="slide-in content-wrapper">
            <h1 className="page-title">Tasks</h1>
            <Clock
                dTimeClassName="num text-sm text-(--text-muted)"
                ContainerClassName="card w-[260px] h-[260px]"
            />
        </div>
    );
};

export default TasksView;
