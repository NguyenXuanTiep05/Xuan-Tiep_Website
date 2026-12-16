"use client";

import { CSSProperties, useEffect, useEffectEvent, useState } from "react";
import { flushSync } from "react-dom";
import "@/assets/Clock.css";
import { round } from "@/lib/format";
import { skipShortcut } from "@/lib/shortcuts";

const numerals = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];

const layers = [
    { fill: "var(--ornament)", stroke: "var(--input-highlight)" },
    { fill: "var(--input-highlight)", stroke: "var(--glint)" },
];

const gears = [
    { teeth: 60, size: 0.2652, spokes: 5, x: 41.26, y: 50.44, phase: 0, speed: -0.6, layer: 0 },
    { teeth: 30, size: 0.625, spokes: 5, x: 59.5, y: 58.12, phase: 0, speed: -1 / 30, layer: 0 },
    { teeth: 20, size: 0.9, spokes: 5, x: 52.96, y: 43.66, phase: 0, speed: -9, layer: 0 },
    { teeth: 10, size: 0.625, spokes: 3, x: 50, y: 50, phase: 324.16, speed: 0.1, layer: 1 },
    { teeth: 6, size: 0.2652, spokes: 0, x: 50, y: 50, phase: 118.51, speed: 6, layer: 1 },
    { teeth: 32, size: 0.625, spokes: 4, x: 50, y: 50, phase: 0, speed: 1 / 120, layer: 0 },
    { teeth: 36, size: 0.4167, spokes: 3, x: 50, y: 50, phase: 0, speed: 0.1, layer: 1 },
    { teeth: 12, size: 0.7, spokes: 4, x: 50, y: 50, phase: 0, speed: 6, layer: 0 },
    { teeth: 6, size: 0.4167, spokes: 0, x: 41.26, y: 50.44, phase: 309.96, speed: -0.6, layer: 1 },
    { teeth: 8, size: 0.625, spokes: 3, x: 59.5, y: 58.12, phase: 0.2, speed: -1 / 30, layer: 1 },
    { teeth: 8, size: 0.7, spokes: 3, x: 52.96, y: 43.66, phase: 355, speed: -9, layer: 1 },
];

const tear =
    "M62.2 49.3 L62.5 49.9 L62.5 50.5 L63.2 51.3 L63.3 52.2 L64.1 53.3 L64.9 54.5 L65.8 56 L66.6 57.2 L66.8 58.1 L66.5 58.6 L66.6 59.5 L66.3 60.2 L65.5 60.9 L65 61.5 L64.1 61.6 L63.6 62.3 L63.6 63.2 L63.5 64.2 L63.1 65 L67.5 69.1 L63.6 64.5 L62.9 66 L61.9 65.8 L60.8 65.6 L59.3 65.2 L63.6 70.4 L61 66 L58.4 65.3 L57.4 65.7 L56.7 66.1 L55.7 66.3 L54.6 66.8 L53.6 65.1 L52.9 63.4 L51.9 61.8 L51.1 60.1 L50.8 60.4 L50.2 60.6 L49.9 61 L50.3 66.4 L50.5 61.1 L49.3 61.4 L48.7 61.3 L48.1 60.5 L47.8 60.5 L47.1 59.9 L46.7 59.4 L46.7 59.1 L46.3 58.5 L46 58.1 L45 58.6 L44.7 58.6 L44 59.2 L43.1 59.6 L43.4 59.1 L43.1 58 L43.2 57.5 L43.3 56.8 L41.6 57.1 L40.3 57.5 L38.7 57.3 L37.3 57.7 L37.1 57.2 L37.5 56.9 L37.5 56.1 L37.5 55.6 L36.6 54.8 L36 54 L35.6 52.8 L34.7 52.2 L34.6 51.6 L34.2 51.6 L34.3 50.9 L34 50.7 L34.6 49.7 L35.2 48.5 L36 47.9 L36.7 46.8 L37.7 46.4 L38.5 46.2 L39.2 46 L40 45.6 L39.2 44.6 L39.2 44 L38.7 43.1 L36.3 42.8 L39.3 44.2 L38 42.1 L39.4 42.5 L40.8 42.8 L42.1 43 L43.6 43.5 L43.5 42.8 L43.3 42.1 L42.7 41.7 L42.5 40.8 L43 40.3 L43.7 39.2 L44.2 38.7 L44.7 37.9 L45 37.1 L45.9 36.8 L46 36.2 L46.7 35.6 L47.1 36.3 L47.9 36.9 L48.3 37.1 L48.8 37.9 L49.5 38.1 L49.9 38.1 L50.8 38.4 L51.2 38.4 L53.3 34.6 L55 31.2 L56.8 27.3 L58.9 23.7 L60 23.6 L60.7 24 L61.4 23.7 L62.5 23.9 L62.9 25.1 L63.5 26.4 L64 27.2 L64.3 28.6 L63.4 31.5 L62.9 34.5 L62 37.8 L61.1 40.9 L61.4 41.4 L61.1 41.9 L61.4 42.4 L61.5 43.2 L61.5 44.1 L61.4 44.6 L61.3 45.7 L61.1 46.2 L61.5 46.5 L62.1 47 L63.2 47.7 L63.6 48.1 L63 48.7 L62.8 48.9 L62.7 49.2Z";

const drawGear = (gear: (typeof gears)[number], index: number) => {
    const step = (2 * Math.PI) / gear.teeth;
    const radius = (gear.teeth * gear.size) / 2;
    const root = radius - 0.65 * gear.size;
    const tip = radius + 0.55 * gear.size;
    const hole = round(root - 1.4 * gear.size);
    const layer = layers[gear.layer];
    const point = (distance: number, angle: number) => {
        return `${round(distance * Math.cos(angle))} ${round(distance * Math.sin(angle))}`;
    };
    let outline = "";
    for (let i = 0; i < gear.teeth; i++) {
        const angle = i * step;
        outline += `${i === 0 ? "M" : "L"} ${point(root, angle - 0.25 * step)} `;
        outline += `L ${point(tip, angle - 0.15 * step)} L ${point(tip, angle + 0.15 * step)} `;
        outline += `L ${point(root, angle + 0.25 * step)} `;
    }
    outline += `Z M ${hole} 0 A ${hole} ${hole} 0 1 0 ${-hole} 0 A ${hole} ${hole} 0 1 0 ${hole} 0 Z`;
    return (
        <g key={index} transform={`translate(${gear.x} ${gear.y}) rotate(${gear.phase})`}>
            <g
                className="clock-gear"
                fill={layer.fill}
                stroke={layer.stroke}
                strokeWidth={0.3}
                style={{
                    transform: `rotate(calc(var(--tick) * ${gear.speed}deg))`,
                }}
            >
                {Array.from({ length: gear.spokes }, (_, i) => (
                    <line
                        key={i}
                        x1={0}
                        y1={0}
                        x2={hole + 0.3}
                        y2={0}
                        stroke={layer.fill}
                        strokeWidth={radius / 8}
                        transform={`rotate(${(i * 360) / gear.spokes})`}
                    />
                ))}
                <path d={outline} fillRule="evenodd" />
                <circle r={radius / 5 + 0.6} />
                <circle r={0.6} fill="var(--bg-dark)" />
            </g>
        </g>
    );
};

const back = (
    <>
        <defs>
            <mask id="clock-window" maskUnits="userSpaceOnUse" x={0} y={0} width={100} height={100}>
                <rect width={100} height={100} fill="white" />
                <path d={tear} fill="black" filter="url(#clock-rough)" />
            </mask>
            <filter id="clock-rough" filterUnits="userSpaceOnUse" x={0} y={0} width={100} height={100}>
                <feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={3} seed={4} />
                <feDisplacementMap in="SourceGraphic" scale={1.2} xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <filter id="clock-burn" filterUnits="userSpaceOnUse" x={0} y={0} width={100} height={100}>
                <feGaussianBlur stdDeviation={1} />
            </filter>
            <filter id="clock-shadow" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx={0} dy={0.8} stdDeviation={1.2} floodColor="black" floodOpacity={0.9} />
            </filter>
        </defs>
        <circle cx={50} cy={50} r={49} fill="var(--bg-dark)" stroke="var(--input-highlight)" strokeWidth={0.8} />
    </>
);

const movement = (
    <>
        {gears.map(drawGear)}
        <g transform="translate(58.03 32.78) rotate(25)">
            <g className="clock-gear" style={{ transform: "rotate(calc(var(--beat) * -5deg))" }}>
                <path
                    d="M-3.9 3 L0 0 L3.9 3 M0 0 L0 -5 M-0.7 -5.8 L-0.5 -5 L0.5 -5 L0.7 -5.8"
                    fill="none"
                    stroke="var(--glint)"
                    strokeWidth={0.6}
                />
                <path d="M-3.9 3 L-3.7 3.8 M3.9 3 L3.7 3.8" stroke="var(--warning-text)" strokeWidth={0.8} />
                <circle r={0.7} fill="var(--glint)" />
            </g>
        </g>
        <g transform="translate(60.9 26.62) rotate(115)">
            <g className="clock-balance" fill="none" stroke="var(--input-highlight)">
                <circle r={4.5} strokeWidth={0.8} />
                {[60, 180, 300].map((angle) => (
                    <line key={angle} x2={4.5} strokeWidth={0.5} transform={`rotate(${angle})`} />
                ))}
                <circle r={1} fill="var(--input-highlight)" strokeWidth={0.3} />
                <circle cx={1.4} r={0.3} fill="var(--warning-text)" stroke="none" />
            </g>
        </g>
    </>
);

const dial = (
    <>
        <g filter="url(#clock-shadow)">
            <g mask="url(#clock-window)">
                <circle cx={50} cy={50} r={48.6} fill="var(--bg-light)" />
                <path d={tear} fill="none" stroke="var(--bg-dark)" strokeWidth={5} opacity={0.6} filter="url(#clock-burn)" />
                <path d={tear} fill="none" stroke="var(--bg-hover)" strokeWidth={1.6} filter="url(#clock-rough)" />
                <path d={tear} fill="none" stroke="var(--ornament)" strokeWidth={0.5} filter="url(#clock-rough)" />
            </g>
        </g>
        <circle cx={50} cy={50} r={47} fill="none" stroke="var(--ornament)" strokeWidth={0.4} />
        {Array.from({ length: 60 }, (_, i) => {
            const isHour = i % 5 === 0;
            return (
                <line
                    key={i}
                    x1={50}
                    y1={5}
                    x2={50}
                    y2={isHour ? 9 : 7}
                    stroke={isHour ? "var(--input-highlight)" : "var(--text-muted)"}
                    strokeWidth={isHour ? 1 : 0.4}
                    transform={`rotate(${i * 6} 50 50)`}
                />
            );
        })}
        <g className="font-display" fill="var(--text)" fontSize={7.5} textAnchor="middle" dominantBaseline="central">
            {numerals.map((numeral, i) => (
                <text
                    key={numeral}
                    x={round(50 + 33 * Math.sin((i * Math.PI) / 6))}
                    y={round(50 - 33 * Math.cos((i * Math.PI) / 6))}
                >
                    {numeral}
                </text>
            ))}
        </g>
    </>
);

const forward = (prev: number, next: number) => {
    const delta = (((next - prev) % 43200) + 43200) % 43200;
    return prev + delta;
};

const Clock = ({
    containerClassName = "",
    svgClassName = "",
    dTimeClassName = "",
    clockSize = "80%",
    showDTime = true,
    showFocus = true,
}: {
    containerClassName?: string;
    svgClassName?: string;
    dTimeClassName?: string;
    clockSize?: string;
    showDTime?: boolean;
    showFocus?: boolean;
}) => {
    const [focus, setFocus] = useState(false);
    const [timeVisible, setTimeVisible] = useState(showDTime);
    const [isLoaded, setIsLoaded] = useState(false);
    const [time, setTime] = useState(new Date());
    const [ticks, setTicks] = useState(0);
    const [focusStart, setFocusStart] = useState(0);

    const focusMode = async (next: boolean) => {
        if (!next && document.fullscreenElement) {
            document.exitFullscreen();
            return;
        }
        if (next) {
            await document.documentElement.requestFullscreen().catch(() => undefined);
        }
        const update = () => {
            flushSync(() => {
                setFocus(next);
                setTimeVisible(!next);
                setFocusStart(time.getTime());
            });
        };
        if (!("startViewTransition" in document)) {
            update();
            return;
        }
        document.startViewTransition(update);
    };

    const handleKey = useEffectEvent((e: KeyboardEvent) => {
        if (skipShortcut(e)) {
            return;
        }
        if (e.key.toLowerCase() === "f") {
            focusMode(!focus);
        }
        if (e.key === "Escape" && focus) {
            focusMode(false);
        }
    });

    const handleFullscreen = useEffectEvent(() => {
        if (!document.fullscreenElement && focus) {
            focusMode(false);
        }
    });

    useEffect(() => {
        if (!showFocus) {
            return;
        }
        window.addEventListener("keydown", handleKey);
        document.addEventListener("fullscreenchange", handleFullscreen);
        return () => {
            window.removeEventListener("keydown", handleKey);
            document.removeEventListener("fullscreenchange", handleFullscreen);
        };
    }, [showFocus]);

    const seconds = Math.floor((time.getTime() - focusStart) / 1000);
    const hours = Math.floor(seconds / 3600);
    const minutesAndSeconds = `${String(Math.floor((seconds % 3600) / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
    const focusTime = hours > 0 ? `${hours}:${minutesAndSeconds}` : minutesAndSeconds;

    useEffect(() => {
        if (!focus) {
            return;
        }
        const title = document.title;
        return () => {
            document.title = title;
            if (document.fullscreenElement) {
                document.exitFullscreen();
            }
        };
    }, [focus]);

    useEffect(() => {
        if (focus) {
            document.title = `${focusTime} · Focus`;
        }
    }, [focus, focusTime]);

    useEffect(() => {
        let timeoutId: ReturnType<typeof setTimeout>;

        const tick = () => {
            const date = new Date();
            setTime(date);
            const next = (date.getHours() % 12) * 3600 + date.getMinutes() * 60 + date.getSeconds();
            setTicks((prev) => forward(prev, next));
            setIsLoaded(true);
            timeoutId = setTimeout(tick, 1000 - date.getMilliseconds());
        };

        tick();
        return () => clearTimeout(timeoutId);
    }, []);

    const handStyle = (deg: number): CSSProperties => ({
        transform: `rotate(${deg}deg)`,
        transformOrigin: "50px 50px",
        transformBox: "view-box",
        transition: "transform 110ms var(--ease-punch)",
    });

    const beat = ticks % 2 === 0 ? 1 : -1;

    return (
        <div
            className={`relative flex flex-col justify-center items-center select-none ${containerClassName} ${focus ? "focused" : ""}`}
            style={{ viewTransitionName: "clock" }}
        >
            <svg
                viewBox="0 0 100 100"
                width={clockSize}
                height={clockSize}
                className={svgClassName}
                style={{ "--tick": ticks, "--beat": beat, "--swing": beat === 1 ? "swing-right" : "swing-left" } as CSSProperties}
                role="img"
                onDoubleClick={() => setTimeVisible((prev) => !prev)}
            >
                {back}
                {isLoaded && movement}
                {dial}
                {isLoaded && (
                    <g>
                        <g
                            className="clock-hand"
                            fill="var(--text)"
                            stroke="var(--bg-dark)"
                            strokeWidth={0.3}
                            style={handStyle(ticks / 120)}
                        >
                            <path
                                d="M50 23 L50.2 26.6 L51.9 33.9 C51.1 34.7 50.7 35.9 50.6 38 L50.6 50 L50.3 55 L49.7 55 L49.4 50 L49.4 38 C49.3 35.9 48.9 34.7 48.1 33.9 L49.8 26.6 Z"
                            />
                        </g>
                        <g
                            className="clock-hand"
                            fill="var(--text-lighter)"
                            stroke="var(--bg-dark)"
                            strokeWidth={0.3}
                            style={handStyle(ticks / 10)}
                        >
                            <path
                                d="M50 6 L50.15 11.6 L51.5 22.5 C50.9 23.4 50.55 24.9 50.45 27.5 L50.45 50 L50.25 57 L49.75 57 L49.55 50 L49.55 27.5 C49.45 24.9 49.1 23.4 48.5 22.5 L49.85 11.6 Z"
                            />
                        </g>
                        <g className="clock-hand" style={handStyle(ticks * 6)}>
                            <line
                                x1={50}
                                y1={6}
                                x2={50}
                                y2={62}
                                stroke="var(--warning-text)"
                                strokeWidth={0.5}
                            />
                            <circle
                                cx={50}
                                cy={60}
                                r={1.6}
                                fill="var(--warning-text)"
                            />
                        </g>
                    </g>
                )}
                <circle cx={50} cy={50} r={1.8} fill="var(--input-highlight)" />
            </svg>
            {timeVisible && (
                <div
                    className={`text-center w-full min-h-[1lh] mt-4 select-none ${dTimeClassName}`}
                >
                    {isLoaded && time.toLocaleTimeString()}
                </div>
            )}
            {focus && (
                <div className="mt-4 flex flex-col items-center gap-1">
                    <span className="label text-base">Focused for</span>
                    <span className="num text-4xl text-(--text-lighter)">{focusTime}</span>
                </div>
            )}
            {showFocus && (
                <button
                    className={`btn btn-sm bg-transparent text-(--text-muted) ${focus ? "absolute top-3 right-3" : "mt-2"}`}
                    onClick={() => focusMode(!focus)}
                    title={focus ? "Leave focus mode" : "Focus mode"}
                >
                    <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="square"
                        aria-hidden="true"
                    >
                        {focus ? (
                            <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
                        ) : (
                            <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
                        )}
                    </svg>
                </button>
            )}
        </div>
    );
};

export default Clock;
