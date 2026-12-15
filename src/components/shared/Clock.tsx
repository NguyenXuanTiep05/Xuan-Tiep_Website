"use client";

import { CSSProperties, useEffect, useEffectEvent, useState } from "react";
import { flushSync } from "react-dom";
import "@/assets/Clock.css";
import { skipShortcut } from "@/lib/shortcuts";

const numerals = [
    "XII",
    "I",
    "II",
    "III",
    "IIII",
    "V",
    "VI",
    "VII",
    "VIII",
    "IX",
    "X",
    "XI",
];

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

    const focusMode = (next: boolean) => {
        const update = () => {
            flushSync(() => {
                setFocus(next);
                setTimeVisible(!next);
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

    useEffect(() => {
        if (!showFocus) {
            return;
        }
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [showFocus]);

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
                <circle
                    cx={50}
                    cy={50}
                    r={49}
                    fill="var(--bg)"
                    stroke="var(--input-highlight)"
                    strokeWidth={0.8}
                />
                <circle
                    cx={50}
                    cy={50}
                    r={47}
                    fill="none"
                    stroke="var(--ornament)"
                    strokeWidth={0.4}
                />
                {Array.from({ length: 60 }, (_, i) => {
                    const isHour = i % 5 === 0;
                    return (
                        <line
                            key={i}
                            x1={50}
                            y1={5}
                            x2={50}
                            y2={isHour ? 9 : 7}
                            stroke={
                                isHour
                                    ? "var(--input-highlight)"
                                    : "var(--text-muted)"
                            }
                            strokeWidth={isHour ? 1 : 0.4}
                            transform={`rotate(${i * 6} 50 50)`}
                        />
                    );
                })}
                <g
                    className="font-display"
                    fill="var(--text)"
                    fontSize={7.5}
                    textAnchor="middle"
                    dominantBaseline="central"
                >
                    {numerals.map((numeral, i) => (
                        <text
                            key={numeral}
                            x={
                                Math.round(
                                    (50 + 33 * Math.sin((i * Math.PI) / 6)) *
                                        100,
                                ) / 100
                            }
                            y={
                                Math.round(
                                    (50 - 33 * Math.cos((i * Math.PI) / 6)) *
                                        100,
                                ) / 100
                            }
                        >
                            {numeral}
                        </text>
                    ))}
                </g>
                {isLoaded && (
                    <g>
                        <g
                            stroke="var(--text)"
                            fill="none"
                            style={handStyle(angles.hour)}
                        >
                            <line
                                x1={50}
                                y1={34}
                                x2={50}
                                y2={56}
                                strokeWidth={2}
                            />
                            <circle
                                cx={50}
                                cy={31.2}
                                r={2.8}
                                strokeWidth={1.2}
                            />
                            <line
                                x1={50}
                                y1={28.4}
                                x2={50}
                                y2={24}
                                strokeWidth={1.4}
                            />
                        </g>
                        <g
                            stroke="var(--text-lighter)"
                            fill="none"
                            style={handStyle(angles.minute)}
                        >
                            <line
                                x1={50}
                                y1={19}
                                x2={50}
                                y2={56}
                                strokeWidth={1.2}
                            />
                            <circle
                                cx={50}
                                cy={16.5}
                                r={2.2}
                                strokeWidth={0.9}
                            />
                            <line
                                x1={50}
                                y1={14.3}
                                x2={50}
                                y2={8}
                                strokeWidth={0.9}
                            />
                        </g>
                        <g style={handStyle(angles.second)}>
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
            {showFocus && (
                <button
                    className="btn btn-sm absolute top-3 right-3 bg-transparent text-(--text-muted)"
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
