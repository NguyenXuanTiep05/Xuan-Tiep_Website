import { round } from "@/lib/format";

const lunation = 29.530588853;
const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14);

const stars = [
    [-1.5, -4.2],
    [1.2, -3.9],
    [3.6, -2.6],
    [-3.9, -2.2],
    [0.2, -1.4],
    [2.1, -1.2],
    [-2.3, -0.9],
    [-0.4, 4.1],
    [3.2, 2.8],
    [-3.4, 2.6],
    [1.6, 4.4],
    [-1.8, 1.6],
];

const face = (
    <>
        <circle r={1.9} fill="url(#clock-moon-face)" />
        <circle cx={-0.5} cy={-0.4} r={0.38} fill="var(--ornament)" opacity={0.45} />
        <circle cx={0.6} cy={0.3} r={0.28} fill="var(--ornament)" opacity={0.4} />
        <circle cx={-0.1} cy={0.8} r={0.2} fill="var(--ornament)" opacity={0.4} />
    </>
);

const MoonPhase = ({ date }: { date: Date }) => {
    const days = (date.getTime() - knownNewMoon) / 86400000;
    const age = ((days % lunation) + lunation) % lunation;

    return (
        <g transform="translate(60 69)">
            <defs>
                <radialGradient id="clock-moon-sky" cx={0.5} cy={0.35} r={0.7}>
                    <stop offset={0} stopColor="var(--blued)" />
                    <stop offset={1} stopColor="var(--bg-dark)" />
                </radialGradient>
                <radialGradient id="clock-moon-face" cx={0.38} cy={0.35} r={0.75}>
                    <stop offset={0} stopColor="var(--glint)" />
                    <stop offset={0.7} stopColor="var(--input-highlight)" />
                    <stop offset={1} stopColor="var(--ornament)" />
                </radialGradient>
                <clipPath id="clock-moon-window">
                    <path d="M -5.2 0 A 5.2 5.2 0 0 1 5.2 0 Z" />
                </clipPath>
            </defs>
            <circle r={6.4} fill="var(--bg-light)" stroke="var(--ornament)" strokeWidth={0.3} />
            <g clipPath="url(#clock-moon-window)">
                <g transform={`rotate(${round((age / lunation) * 180)})`}>
                    <circle r={5.2} fill="url(#clock-moon-sky)" />
                    {stars.map(([x, y]) => (
                        <circle key={`${x} ${y}`} cx={x} cy={y} r={0.14} fill="var(--glint)" />
                    ))}
                    <g transform="translate(-3 0)">{face}</g>
                    <g transform="translate(3 0)">{face}</g>
                </g>
                <circle cx={-3} r={1.9} fill="var(--bg-light)" />
                <circle cx={3} r={1.9} fill="var(--bg-light)" />
            </g>
            <path
                d="M -5.2 0 A 5.2 5.2 0 0 1 5.2 0 M -5.2 0 L -4.9 0 A 1.9 1.9 0 0 1 -1.1 0 L 1.1 0 A 1.9 1.9 0 0 1 4.9 0 L 5.2 0"
                fill="none"
                stroke="var(--ornament)"
                strokeWidth={0.25}
            />
            <text
                className="font-display"
                y={2.7}
                fill="var(--text-muted)"
                fontSize={1.7}
                fontWeight={600}
                letterSpacing={0.35}
                textAnchor="middle"
                dominantBaseline="central"
            >
                LVNA
            </text>
        </g>
    );
};

export default MoonPhase;
