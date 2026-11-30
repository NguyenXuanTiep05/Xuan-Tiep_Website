"use client";

import { CSSProperties, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import "@/assets/Clock.css";
import { isTyping } from "@/lib/shortcuts";

type ClockProps = {
  ContainerClassName?: string;
  svgClassName?: string;
  dTimeClassName?: string;
  clockSize?: string;
  showDTime?: boolean;
  showFocus?: boolean;
};
type HandAngles = {
  hour: number;
  minute: number;
  second: number;
};
const Forward = (prev: number, next: number) => {
  const delta = (((next - prev) % 360) + 360) % 360;
  return prev + delta;
};

const Clock = ({
  ContainerClassName = "w-[200] h-[200]",
  svgClassName = "",
  dTimeClassName = "",
  clockSize = "80%",
  showDTime = true,
  showFocus = true,
}: ClockProps) => {
  const [focus, setFocus] = useState<boolean>(false);
  const [showDTime_, setShowDTime_] = useState<boolean>(showDTime);
  const [angles, setAngles] = useState<HandAngles>({
    hour: 0,
    minute: 0,
    second: 0,
  });
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [time, setTime] = useState<Date>(new Date());

  const FocusMode = (next: boolean) => {
    const update = () => {
      flushSync(() => {
        setFocus(next);
        setShowDTime_(!next);
      });
    };
    if (!("startViewTransition" in document)) {
      update();
      return;
    }
    document.startViewTransition(update);
  };

  useEffect(() => {
    if (!showFocus) {
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (isTyping(e)) {
        return;
      }
      if (e.key === "f") {
        FocusMode(!focus);
      }
      if (e.key === "Escape" && focus) {
        FocusMode(false);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });
  const TimeToggle = () => {
    setShowDTime_((prev: boolean) => !prev);
  };

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      const date = new Date();
      setTime(date);
      const seconds = date.getSeconds();
      const minutes = date.getMinutes();
      const hours = (date.getHours() % 12) + minutes / 60;

      setAngles((prev: HandAngles) => ({
        second: Forward(prev.second, seconds * 6),
        minute: Forward(prev.minute, minutes * 6),
        hour: Forward(prev.hour, hours * 30),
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
    transition: "transform 50ms cubic-bezier(.07,.2,.26,.92)",
  });

  return (
    <div
      className={`relative flex flex-col justify-center items-center ${ContainerClassName} ${focus ? "focused" : ""}`}
      style={{ viewTransitionName: "clock" }}
    >
      <svg
        viewBox="0 0 100 100"
        width={clockSize}
        height={clockSize}
        className={svgClassName}
        role="img"
        onDoubleClick={() => TimeToggle()}
      >
        {Array.from({ length: 60 }, (_, i) => {
          const isHour = i % 5 === 0;
          return (
            <line
              key={i}
              x1={50}
              y1={2}
              x2={50}
              y2={isHour ? 9 : 5}
              stroke={isHour ? "var(--text)" : "var(--text-muted)"}
              strokeWidth={isHour ? 1.5 : 0.5}
              transform={`rotate(${i * 6} 50 50)`}
            />
          );
        })}
        {isLoaded && (
          <g>
            <line
              x1={50}
              y1={26}
              x2={50}
              y2={56}
              stroke="var(--text)"
              strokeWidth={3.5}
              style={handStyle(angles.hour)}
            ></line>
            <line
              x1={50}
              y1={11}
              x2={50}
              y2={56}
              stroke="var(--text-lighter)"
              strokeWidth={2}
              style={handStyle(angles.minute)}
            ></line>
            <line
              x1={50}
              y1={4}
              x2={50}
              y2={62}
              stroke="var(--warning-text)"
              strokeWidth={0.6}
              style={handStyle(angles.second)}
            ></line>
          </g>
        )}
        <rect x={48} y={48} width={4} height={4} fill="var(--warning-text)"></rect>
      </svg>
      {showDTime_ && (
        <div className={`text-center w-full mt-4 select-none ${dTimeClassName}`}>
          {time.toLocaleTimeString()}
        </div>
      )}
      {showFocus && (
        <button
          className="btn btn-sm absolute top-3 right-3 bg-transparent text-(--text-muted)"
          onClick={() => FocusMode(!focus)}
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
