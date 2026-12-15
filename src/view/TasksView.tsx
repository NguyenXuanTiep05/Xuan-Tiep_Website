import Clock from "@/components/shared/Clock";
import PageHeader from "@/components/shared/PageHeader";

const TasksView = () => {
    return (
        <div className="slide-in content-wrapper">
            <PageHeader title="Tasks" />
            <div className="m-auto flex aspect-square w-96 max-w-full shrink-0">
                <Clock
                    dTimeClassName="num text-lg text-(--text-lighter)"
                    containerClassName="flex-1 min-h-0 w-full"
                />
            </div>
        </div>
    );
};

export default TasksView;
