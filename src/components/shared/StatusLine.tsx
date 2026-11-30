"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const StatusLine = () => {
    const pathname = usePathname();
    const [time, setTime] = useState("");

    useEffect(() => {
        const tick = () => {
            setTime(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }));
        };
        tick();
        const interval = setInterval(tick, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <footer className="flex h-6 shrink-0 items-stretch border-t border-(--border) bg-(--bg) text-xs select-none">
            <span className="flex items-center bg-(--text) px-3 font-semibold text-(--bg-dark)">
                ~{pathname}
            </span>
            <span className="ml-auto flex items-stretch">
                {pathname !== "/" && (
                    <span className="flex items-center gap-4 px-3 text-(--text-muted) max-tablet-sm:hidden">
                        <span>
                            <span className="text-(--text-lighter)">g</span> + key go
                        </span>
                        <span>
                            <span className="text-(--text-lighter)">?</span> help
                        </span>
                    </span>
                )}
                <span className="num flex items-center border-l border-(--border) px-3 text-(--text-lighter)">
                    {time}
                </span>
            </span>
        </footer>
    );
};

export default StatusLine;
