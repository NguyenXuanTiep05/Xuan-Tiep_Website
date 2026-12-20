const brass = "border border-(--ornament) bg-linear-160 from-(--glint) via-(--input-highlight) to-(--ornament)";

const halves = ["M50 0H0V100H50", "M50 0H100V100H50"];

const Frame = ({ className = "", children }: { className?: string; children: React.ReactNode }) => {
    return (
        <section
            className={`frame group/frame relative border border-(--ornament) bg-(--bg) ${className}`}
        >
            <svg className="frame-inlay" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
                {halves.map((d) => (
                    <path key={d} d={d} pathLength={1} stroke="var(--ornament)" opacity={0.55} vectorEffect="non-scaling-stroke" className="flourish-line" />
                ))}
                {halves.map((d) => (
                    <path key={`gild ${d}`} d={d} pathLength={1} vectorEffect="non-scaling-stroke" className="frame-inlay__gild" />
                ))}
            </svg>
            <span className={`pointer-events-none absolute top-9 -left-px h-6.5 w-1.25 ${brass}`} aria-hidden="true"></span>
            <span className={`pointer-events-none absolute bottom-9 -left-px h-6.5 w-1.25 ${brass}`} aria-hidden="true"></span>
            <span className={`pointer-events-none absolute top-1/2 -right-px h-5.5 w-2.25 -translate-y-1/2 ${brass}`} aria-hidden="true">
                <span className="absolute top-1.5 left-0.5 h-1.75 w-0.75 rounded-t-xs bg-(--bg-dark)"></span>
            </span>
            {children}
        </section>
    );
};

export default Frame;
