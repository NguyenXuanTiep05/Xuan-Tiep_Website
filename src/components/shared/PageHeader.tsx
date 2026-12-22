const PageHeader = ({
    title,
    description,
    children,
}: {
    title: string;
    description?: string;
    children?: React.ReactNode;
}) => {
    return (
        <header className="mb-8 flex shrink-0 flex-col items-center text-center">
            <h1 data-curtain-title className="foil font-display text-[2.75rem] leading-tight font-medium tracking-tight max-tablet:text-4xl">
                {title}
            </h1>
            {children ? (
                <div className="mt-2.5 flex w-full max-w-2xl items-center gap-3">
                    <span className="rule-grow h-px flex-1 origin-right bg-(--ornament)"></span>
                    <span className="size-1.5 rotate-45 bg-(--input-highlight)"></span>
                    {children}
                    <span className="size-1.5 rotate-45 bg-(--input-highlight)"></span>
                    <span className="rule-grow h-px flex-1 origin-left bg-(--ornament)"></span>
                </div>
            ) : (
                <svg viewBox="0 0 240 20" className="mt-2.5 w-60 max-w-full" fill="none" aria-hidden="true">
                    <g className="flourish-line" stroke="var(--ornament)">
                        <path pathLength={1} d="M108 10H44C36 10 30 4 24 6C18 8 20 15 26 14C30 13 30 9 27 9" />
                        <path pathLength={1} d="M132 10H196C204 10 210 4 216 6C222 8 220 15 214 14C210 13 210 9 213 9" />
                    </g>
                    <path d="M120 4L126 10L120 16L114 10Z" fill="var(--input-highlight)" />
                </svg>
            )}
            {description && (
                <p className="mt-3 max-w-2xl text-lg italic text-(--text-muted)">{description}</p>
            )}
        </header>
    );
};

export default PageHeader;
