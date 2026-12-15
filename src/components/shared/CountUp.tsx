"use client";
import { useEffect, useRef, useState } from "react";
import { formatMoney } from "@/lib/format";

const CountUp = ({ value }: { value: number }) => {
    const [shown, setShown] = useState(0);
    const current = useRef(0);

    useEffect(() => {
        const duration = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--duration-slow")) * 1000;
        const delay = document.getElementById("root")?.classList.contains("intro") ? 1500 : 0;
        const from = current.current;
        let start = 0;
        let frame = 0;

        const step = (now: number) => {
            if (start === 0) {
                start = now + delay;
            }
            let progress = 1;
            if (duration > 0) {
                progress = Math.min(Math.max((now - start) / duration, 0), 1);
            }
            current.current = from + (value - from) * (1 - Math.pow(1 - progress, 3));
            setShown(current.current);
            if (progress < 1) {
                frame = requestAnimationFrame(step);
            }
        };

        frame = requestAnimationFrame(step);
        return () => cancelAnimationFrame(frame);
    }, [value]);

    return formatMoney(shown);
};

export default CountUp;
