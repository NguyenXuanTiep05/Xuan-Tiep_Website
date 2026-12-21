import { CSSProperties } from "react";
import { round } from "@/lib/format";

const polar = (radius: number, degrees: number) => {
    const angle = (degrees * Math.PI) / 180;
    return `${round(radius * Math.cos(angle))} ${round(radius * Math.sin(angle))}`;
};

let teeth = "";
for (let i = 0; i < 20; i++) {
    const angle = i * 18;
    teeth += `${i === 0 ? "M" : "L"} ${polar(7.5, angle)} Q ${polar(8.6, angle + 1.5)} ${polar(9.15, angle + 4.5)} `;
    teeth += `L ${polar(10, angle + 8.25)} Q ${polar(9.1, angle + 9.15)} ${polar(7.5, angle + 10.1)} `;
    teeth += `A 7.5 7.5 0 0 1 ${polar(7.5, angle + 18)} `;
}
teeth += "Z M 6.5 0 A 6.5 6.5 0 1 0 -6.5 0 A 6.5 6.5 0 1 0 6.5 0 Z";

const coils: string[] = [];
for (let coil = 0; coil < 12; coil++) {
    let points = "";
    for (let i = 0; i <= 60; i++) {
        const along = (coil + i / 60) / 12;
        points += `${polar(1.55 + 4.35 * along, 20 - (1 - along) * 4320)} `;
    }
    coils.push(points);
}

const screwAngles = [9, 27, 45, 63, 81, 99, 117, 135, 153, 207, 225, 243, 261, 279, 297, 315, 333];

const bar = (d: string, width: number, fill: string, edge: string) => (
    <>
        <path d={d} fill="none" stroke={edge} strokeWidth={width + 0.3} strokeLinecap="round" />
        <path d={d} fill="none" stroke={fill} strokeWidth={width} strokeLinecap="round" />
    </>
);

const jewel = (radius: number) => (
    <>
        <circle r={radius * 1.55} fill="url(#clock-brass)" stroke="var(--ornament)" strokeWidth={0.1} />
        <circle r={radius} fill="url(#clock-ruby)" />
        <circle r={radius * 0.28} fill="var(--velvet-dark)" />
    </>
);

const screw = (radius: number, color: string) => (
    <>
        <circle r={radius} fill={color} stroke="var(--bg-dark)" strokeWidth={0.08} />
        <line x1={-radius * 0.75} x2={radius * 0.75} stroke="var(--bg-dark)" strokeWidth={radius * 0.3} />
    </>
);

const rim = (radius: number, start: number, end: number) => {
    return `M ${polar(radius, start)} A ${radius} ${radius} 0 0 1 ${polar(radius, end)}`;
};

const Escapement = () => {
    return (
        <>
            <g transform="translate(0 13) scale(-1 1) rotate(5.25)">
                <g className="clock-wheel" style={{ transform: "rotate(calc(var(--tick) * 9deg))" }}>
                    <path d={teeth} fill="url(#clock-steel)" fillRule="evenodd" stroke="var(--steel-dark)" strokeWidth={0.12} />
                    {[0, 72, 144, 216, 288].map((angle) => (
                        <g key={angle}>
                            {bar(
                                `M ${polar(1.7, angle)} C ${polar(3.6, angle + 30)} ${polar(5, angle + 8)} ${polar(6.7, angle + 28)}`,
                                0.55,
                                "url(#clock-steel)",
                                "var(--steel-dark)"
                            )}
                        </g>
                    ))}
                    <circle r={2} fill="url(#clock-steel)" stroke="var(--steel-dark)" strokeWidth={0.12} />
                </g>
                {jewel(0.55)}
            </g>
            <g transform="translate(0 -1.6)">
                <g transform="translate(-2.3 -5.2)">{jewel(0.28)}</g>
                <g transform="translate(2.3 -5.2)">{jewel(0.28)}</g>
                <g className="clock-wheel" style={{ transform: "rotate(calc(var(--beat) * -9deg))" }}>
                    {bar("M -0.6 0.4 C -2.4 1.4 -2.23 2.36 -3.33 4.06", 1.15, "url(#clock-steel)", "var(--steel-dark)")}
                    {bar("M 0.6 0.4 C 2.4 1.4 2.23 2.36 3.33 4.06", 1.15, "url(#clock-steel)", "var(--steel-dark)")}
                    <path
                        d="M -0.45 -2.2 L 0.45 -2.2 L 0.45 0.55 L -0.45 1 L -0.45 0.55 Z"
                        fill="url(#clock-ruby)"
                        stroke="var(--warning-text)"
                        strokeWidth={0.07}
                        transform="translate(-3.83 5.36) rotate(157.49)"
                    />
                    <path
                        d="M -0.45 -2.2 L 0.45 -2.2 L 0.45 0.55 L 0.45 1 L -0.45 0.55 Z"
                        fill="url(#clock-ruby)"
                        stroke="var(--warning-text)"
                        strokeWidth={0.07}
                        transform="translate(3.83 5.36) rotate(202.51)"
                    />
                    {bar("M 0 -0.6 L 0 -7.4", 0.9, "url(#clock-steel)", "var(--steel-dark)")}
                    <path
                        d="M -0.75 -7.2 C -1.3 -8 -2.1 -9.2 -1.9 -10 L -0.8 -10 C -0.75 -9.4 -0.6 -8.9 -0.45 -8.75 L 0.45 -8.75 C 0.6 -8.9 0.75 -9.4 0.8 -10 L 1.9 -10 C 2.1 -9.2 1.3 -8 0.75 -7.2 Z"
                        fill="url(#clock-steel)"
                        stroke="var(--steel-dark)"
                        strokeWidth={0.12}
                    />
                    <path d="M 0 -8.2 L 0.18 -7.4 L -0.18 -7.4 Z" fill="var(--glint)" />
                    <circle r={1.5} fill="url(#clock-steel)" stroke="var(--steel-dark)" strokeWidth={0.12} />
                </g>
                {jewel(0.45)}
            </g>
            <g transform="translate(0 -12.5)">
                <g className="clock-balance">
                    <circle r={2.7} fill="url(#clock-steel)" stroke="var(--steel-dark)" strokeWidth={0.1} />
                    <path
                        d="M -0.55 2.25 L 0.55 2.25 L 0.55 3.05 A 0.55 0.55 0 0 1 -0.55 3.05 Z"
                        fill="url(#clock-ruby)"
                        stroke="var(--warning-text)"
                        strokeWidth={0.06}
                    />
                    <circle r={1.7} fill="url(#clock-steel)" stroke="var(--steel-dark)" strokeWidth={0.1} />
                    <path d="M -0.6 1.62 A 0.6 0.6 0 0 0 0.6 1.62" fill="var(--bg-dark)" />
                    {bar("M -7.3 0 L 7.3 0", 0.85, "url(#clock-brass)", "var(--ornament)")}
                    <path d={rim(8.15, 3, 172)} fill="none" stroke="url(#clock-brass)" strokeWidth={0.85} />
                    <path d={rim(8.15, 183, 352)} fill="none" stroke="url(#clock-brass)" strokeWidth={0.85} />
                    <path d={rim(7.45, 3, 172)} fill="none" stroke="url(#clock-steel)" strokeWidth={0.55} />
                    <path d={rim(7.45, 183, 352)} fill="none" stroke="url(#clock-steel)" strokeWidth={0.55} />
                    {screwAngles.map((angle) => (
                        <g key={angle} transform={`rotate(${angle}) translate(8.75 0) rotate(${angle * 2})`}>
                            {screw(0.55, "url(#clock-brass)")}
                        </g>
                    ))}
                    <g transform="translate(7.3 0)">{screw(0.4, "url(#clock-brass)")}</g>
                    <g transform="translate(-7.3 0)">{screw(0.4, "url(#clock-brass)")}</g>
                </g>
                {coils.map((points, i) => (
                    <polyline
                        key={i}
                        className="clock-balance"
                        points={points}
                        fill="none"
                        stroke="var(--glint)"
                        strokeWidth={0.11}
                        opacity={0.8}
                        style={{ "--reach": round(0.9 * (1 - (i + 0.5) / 12)) } as CSSProperties}
                    />
                ))}
                <path
                    d="M 5.54 2.02 C 6.5 -1.15 5.64 -2.05 3.99 -4.14 S 3.52 -2.96 3.39 -2.65"
                    fill="none"
                    stroke="var(--glint)"
                    strokeWidth={0.13}
                />
                {bar("M -0.75 1.41 L 6.1 -11.48", 0.55, "url(#clock-steel)", "var(--steel-dark)")}
                {bar("M 0.75 -1.41 L -1.6 3", 0.9, "url(#clock-steel)", "var(--steel-dark)")}
                <circle r={2.1} fill="none" stroke="url(#clock-steel)" strokeWidth={0.6} />
                <circle cx={3.86} cy={-3.99} r={0.18} fill="var(--steel)" />
                <circle cx={4.13} cy={-4.28} r={0.18} fill="var(--steel)" />
                <g transform="translate(3.39 -2.65)">
                    <rect x={-0.55} y={-0.4} width={1.1} height={0.8} fill="url(#clock-steel)" stroke="var(--steel-dark)" strokeWidth={0.08} />
                    {screw(0.22, "var(--blued)")}
                </g>
                {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => (
                    <path
                        key={i}
                        d={`M ${polar(12.2, -62 + i * 4)} L ${polar(i % 2 === 0 ? 13.2 : 12.8, -62 + i * 4)}`}
                        stroke="var(--text-muted)"
                        strokeWidth={0.12}
                    />
                ))}
                <g fill="var(--text-muted)" fontSize={1.4} textAnchor="middle" dominantBaseline="central">
                    <text x={3.46} y={-13.88}>A</text>
                    <text x={9.57} y={-10.63}>R</text>
                </g>
                <g transform="translate(-3.98 -2.3)">{screw(0.35, "var(--blued)")}</g>
                {jewel(0.5)}
            </g>
        </>
    );
};

export default Escapement;
