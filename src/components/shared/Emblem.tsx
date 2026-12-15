const Emblem = ({ className = "" }: { className?: string }) => {
    return (
        <svg viewBox="0 0 48 48" className={`shrink-0 ${className}`} aria-hidden="true">
            <path className="emblem-petal" d="M24 5C28.5 10 28.5 17 24 21C19.5 17 19.5 10 24 5Z" fill="var(--input-highlight)" />
            <g fill="none" stroke="var(--input-highlight)" strokeWidth={1.6}>
                <path className="emblem-stroke emblem-fall-left" pathLength={1} d="M24 21C19 17 11 17 7 22C12 24 19 24 24 21Z" />
                <path className="emblem-stroke emblem-fall-right" pathLength={1} d="M24 21C29 17 37 17 41 22C36 24 29 24 24 21Z" />
                <path className="emblem-stroke emblem-stem" pathLength={1} d="M24 21C24 29 19 33 21 39C22.5 43 27 44 29 42" />
            </g>
            <path className="emblem-leaf" d="M22 33C27 30 33 31 37 27C33 34 27 35 22 33Z" fill="var(--ornament)" />
            <path
                className="emblem-glint"
                pathLength={1}
                d="M24 21C24 29 19 33 21 39C22.5 43 27 44 29 42"
                fill="none"
                stroke="var(--glint)"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeDasharray="0.22 2"
                strokeDashoffset={-1}
                opacity={0}
            />
        </svg>
    );
};

export default Emblem;
