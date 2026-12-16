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
    { teeth: 20, size: 1, spokes: 6, x: 50, y: 50, phase: 0, duration: 50, reverse: false, layer: 0 },
    { teeth: 18, size: 1, spokes: 5, x: 58.03, y: 32.78, phase: 132.78, duration: 45, reverse: true, layer: 0 },
    { teeth: 14, size: 1, spokes: 5, x: 33.26, y: 47.05, phase: 11.43, duration: 35, reverse: true, layer: 0 },
    { teeth: 16, size: 1, spokes: 5, x: 63.79, y: 61.57, phase: 236.25, duration: 40, reverse: true, layer: 0 },
    { teeth: 12, size: 1, spokes: 4, x: 28.81, y: 59.26, phase: 300, duration: 30, reverse: false, layer: 0 },
    { teeth: 12, size: 1, spokes: 4, x: 51.66, y: 68.57, phase: 350, duration: 30, reverse: false, layer: 0 },
    { teeth: 10, size: 0.7, spokes: 3, x: 58.03, y: 32.78, phase: 0, duration: 45, reverse: true, layer: 1 },
    { teeth: 16, size: 0.7, spokes: 4, x: 48.93, y: 32.78, phase: 11.25, duration: 72, reverse: false, layer: 1 },
    { teeth: 10, size: 0.7, spokes: 3, x: 63.79, y: 61.57, phase: 0, duration: 40, reverse: true, layer: 1 },
];

const tear =
    "M61.9 49.3 L63.9 50.2 L65.8 51.7 L67 52.8 L68.4 53.5 L69.9 56 L70.8 59.1 L72.3 60.8 L73.5 61.7 L73.3 62.8 L72.9 63.6 L73 64.6 L72.8 65.8 L73.5 66.5 L74.5 67.2 L75.3 68.1 L75.9 68.8 L75.1 68.6 L74.3 68.4 L73.3 67.6 L72 66.9 L71.2 67.4 L70 68.6 L69 69.1 L68.3 69.3 L66.3 69.5 L64.9 69.6 L62.8 70.2 L60.9 70.1 L60 71 L59.6 71.8 L58.8 73.1 L58.1 73.8 L57.3 74.2 L56.1 74.8 L54.4 75.1 L52.8 76.1 L52.5 74.9 L52.3 74.1 L52 72.9 L51.4 71.2 L50.7 72.5 L50.6 73.7 L50.8 74.8 L50.6 76.2 L50.4 75.8 L50 75.5 L49.1 75.2 L48.6 74.8 L48.4 70.3 L47.5 66.2 L46.5 63.5 L45.8 61.7 L45.3 61.5 L44.8 61.1 L44.3 60.6 L43.9 60.4 L43.7 60 L43.3 59.4 L43.2 59.1 L42.9 58.8 L41.9 60.4 L40.9 61.1 L39.6 62 L38.6 63.1 L39.8 61.7 L40.4 60.6 L41.1 59.6 L42.5 58.5 L42.2 57.9 L41.9 57.5 L41.8 57.2 L41.6 56.9 L40.2 56.4 L39.3 56 L38.8 55.6 L38.1 55.2 L35.3 55.5 L31.2 54.8 L26 55.9 L21.3 57.9 L22.2 54.9 L22.7 53.3 L24 51.2 L24.3 49.9 L26 49.9 L27.9 49.3 L29.1 49.2 L30.3 49.1 L28.3 48.4 L26.7 48.3 L25.8 47.9 L24.4 47.7 L24.3 47.4 L24.1 46.8 L24 46.1 L23.9 45.8 L25.6 44.6 L26.4 43.7 L27.1 41.9 L29.5 39.5 L31.7 38.9 L34 39.2 L35.5 39.4 L36.9 39.5 L38.1 39.6 L39.3 39.7 L40.1 39.8 L41.1 40.1 L38.9 37.7 L37.8 35.7 L37.3 34.4 L35.9 32.7 L37 33.8 L38.5 34.6 L40 36.8 L41.6 39.6 L42.2 39.9 L42.6 40.1 L43.5 40.4 L44.4 40.8 L45 40.1 L45.4 39.1 L45.7 37.7 L46.2 36.6 L46.9 34.2 L47.3 31.8 L47.3 28.4 L48.1 25.7 L49.2 24.7 L51.1 23.7 L51.8 23.4 L52.7 22.7 L53.3 24.3 L53.3 25.6 L53.3 26.7 L53.1 27.8 L53.9 26.5 L54.1 25.2 L54.6 24.4 L55 23 L55.9 22.6 L56.4 22.1 L57.4 21.5 L58.4 21.2 L59.8 21.6 L61.3 21.5 L63 21.7 L64.3 21.6 L65.6 23.9 L66.4 25.9 L66.7 28.2 L68 30.6 L69.3 29.8 L70.4 29.1 L71.6 28.3 L72.8 27.5 L71.9 28.4 L71.2 29 L70 30.1 L68.9 31.6 L69 32.1 L69.2 33 L69.3 33.6 L69.4 34 L67.3 37.2 L65.9 40.4 L64 42.8 L61.5 45.6 L61.8 46.4 L61.8 46.8 L61.8 47.2 L61.9 47.7 L61.9 48 L61.9 48.3 L61.9 48.8Z";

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
                    animationDuration: `${gear.duration}s`,
                    animationDirection: gear.reverse ? "reverse" : "normal",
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

const face = (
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
        {gears.map(drawGear)}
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
    const delta = (((next - prev) % 360) + 360) % 360;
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
    const [angles, setAngles] = useState({
        hour: 0,
        minute: 0,
        second: 0,
    });
    const [isLoaded, setIsLoaded] = useState(false);
    const [time, setTime] = useState(new Date());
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
            const seconds = date.getSeconds();
            const minutes = date.getMinutes();
            const hours = (date.getHours() % 12) + minutes / 60;

            setAngles((prev) => ({
                second: forward(prev.second, seconds * 6),
                minute: forward(prev.minute, minutes * 6),
                hour: forward(prev.hour, hours * 30),
            }));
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
        transition: "transform 110ms cubic-bezier(.25,2.6,.5,1)",
    });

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
                role="img"
                onDoubleClick={() => setTimeVisible((prev) => !prev)}
            >
                {face}
                {isLoaded && (
                    <g>
                        <g
                            className="clock-hand"
                            fill="var(--text)"
                            stroke="var(--bg-dark)"
                            strokeWidth={0.3}
                            style={handStyle(angles.hour)}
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
                            style={handStyle(angles.minute)}
                        >
                            <path
                                d="M50 6 L50.15 11.6 L51.5 22.5 C50.9 23.4 50.55 24.9 50.45 27.5 L50.45 50 L50.25 57 L49.75 57 L49.55 50 L49.55 27.5 C49.45 24.9 49.1 23.4 48.5 22.5 L49.85 11.6 Z"
                            />
                        </g>
                        <g className="clock-hand" style={handStyle(angles.second)}>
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
