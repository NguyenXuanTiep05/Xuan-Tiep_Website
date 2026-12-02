import type { CSSProperties } from "react";

const PageHeader = ({
    title,
    description,
}: {
    title: string;
    description?: string;
}) => {
    return (
        <header className="mb-6 shrink-0">
            <h1 className="text-3xl font-semibold tracking-tight lowercase text-(--text) max-tablet:text-2xl">
                <span className="text-(--text-muted)">~/</span>
                <span className="typewriter" style={{ "--chars": title.length } as CSSProperties}>
                    {title}
                </span>
                <span className="cursor"></span>
            </h1>
            {description && (
                <p className="mt-2 max-w-2xl text-(--text-muted)">{description}</p>
            )}
        </header>
    );
};

export default PageHeader;
