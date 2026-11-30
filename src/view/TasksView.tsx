"use client";
import Clock from "@/components/shared/Clock";

const TasksView = () => {
    return (
        <div className="slide-in content-wrapper">
            <h1 className="page-title">Tasks</h1>
            <section className="card w-72">
                <h2 className="card-header">
                    <span>{"\u{F0135}"}</span>
                    clock
                </h2>
                <Clock
                    dTimeClassName="num text-(--text-muted)"
                    ContainerClassName="w-full h-72 pb-4"
                />
            </section>
        </div>
    );
};

export default TasksView;
