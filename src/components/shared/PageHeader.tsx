const PageHeader = ({
    title,
    description,
}: {
    title: string;
    description?: string;
}) => {
    return (
        <header className="mb-6 shrink-0">
            <h1 className="text-4xl font-bold tracking-tight text-(--text) max-tablet:text-3xl">
                {title}
            </h1>
            {description && (
                <p className="mt-2 max-w-2xl text-(--text-muted)">{description}</p>
            )}
        </header>
    );
};

export default PageHeader;
