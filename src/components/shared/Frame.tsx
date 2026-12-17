const brass = "border border-(--ornament) bg-linear-160 from-(--glint) via-(--input-highlight) to-(--ornament)";

const Frame = ({ className = "", children }: { className?: string; children: React.ReactNode }) => {
    return (
        <section
            className={`group/frame relative border border-(--ornament) bg-(--bg) inset-shadow-[0_0_0_7px_var(--bg-dark),0_0_0_8px_var(--ornament),0_14px_30px_-14px_black] ${className}`}
        >
            <span className="frame-glint" aria-hidden="true"></span>
            <span className={`pointer-events-none absolute top-9 -left-px h-6.5 w-1.25 ${brass}`} aria-hidden="true"></span>
            <span className={`pointer-events-none absolute bottom-9 -left-px h-6.5 w-1.25 ${brass}`} aria-hidden="true"></span>
            <span className={`pointer-events-none absolute top-1/2 -right-px h-5.5 w-2.25 -translate-y-1/2 ${brass}`} aria-hidden="true">
                <span className="absolute top-1.5 left-0.5 h-1.75 w-0.75 rounded-t-xs bg-(--bg-dark)"></span>
            </span>
            {children}
            <span className="frame-sweep" aria-hidden="true"></span>
        </section>
    );
};

export default Frame;
