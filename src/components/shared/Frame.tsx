const corners = [
    "top-1.5 left-1.5",
    "top-1.5 right-1.5 -scale-x-100",
    "bottom-1.5 left-1.5 -scale-y-100",
    "bottom-1.5 right-1.5 -scale-100",
];

const Frame = ({ className = "", children }: { className?: string; children: React.ReactNode }) => {
    return (
        <section className={`group/frame relative border border-(--ornament) bg-(--bg) ${className}`}>
            <span className="frame-glint" aria-hidden="true"></span>
            {corners.map((corner) => (
                <svg
                    key={corner}
                    viewBox="0 0 22 22"
                    className={`pointer-events-none absolute size-5.5 transition-[width,height] duration-400 ease-(--ease-punch) group-hover/frame:size-8 ${corner}`}
                    aria-hidden="true"
                >
                    <path
                        d="M1 21V9C1 4.6 4.6 1 9 1H21"
                        fill="none"
                        stroke="var(--input-highlight)"
                        vectorEffect="non-scaling-stroke"
                    />
                    <path d="M7 4.5L9.5 7L7 9.5L4.5 7Z" fill="var(--input-highlight)" />
                </svg>
            ))}
            {children}
        </section>
    );
};

export default Frame;
