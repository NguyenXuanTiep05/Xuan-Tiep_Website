"use client";
import { CSSProperties, useEffect, useEffectEvent, useRef, useState } from "react";
import CollageArt from "@/components/transition/CollageArt";
import LedgerArt from "@/components/transition/LedgerArt";
import ParchmentArt from "@/components/transition/ParchmentArt";
import SketchArt from "@/components/transition/SketchArt";
import "@/assets/Curtain.css";

export const textures = ["velvet", "goldstrip", "gold", "blued", "ruby", "greenfog", "ivory", "garden"].map((name) => `/transitions/${name}.webp`);

const designs: Record<string, { name: string; title: string; art: React.ReactNode }> = {
    "/": { name: "collage", title: "Dashboard", art: <CollageArt /> },
    "/finance": { name: "ledger", title: "Finance", art: <LedgerArt /> },
    "/notes": { name: "parchment", title: "Notes", art: <ParchmentArt /> },
    "/tasks": { name: "sketch", title: "Tasks", art: <SketchArt /> },
};

const Curtain = ({ href, onDone }: { href: string; onDone: () => void }) => {
    const titleRef = useRef<HTMLHeadingElement>(null);
    const [top] = useState(() => document.querySelector<HTMLElement>(".masthead")?.offsetHeight ?? 0);
    const finish = useEffectEvent(onDone);
    const design = designs[href];

    useEffect(() => {
        const root = document.getElementById("root");
        root?.classList.add("curtain-on");

        const fly = setTimeout(() => {
            const title = titleRef.current!;
            const target = document.querySelector<HTMLElement>("[data-curtain-title]");
            if (!target) {
                title.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" });
                return;
            }
            const from = title.getBoundingClientRect();
            const to = target.getBoundingClientRect();
            const x = to.left + to.width / 2 - (from.left + from.width / 2);
            const y = to.top + to.height / 2 - (from.top + from.height / 2);
            const scale = parseFloat(getComputedStyle(target).fontSize) / parseFloat(getComputedStyle(title).fontSize);
            const end: Keyframe = { transform: `translate(${x}px, ${y}px) scale(${scale})` };
            if (target.dataset.curtainTitle === "fade") {
                end.opacity = 0;
            }
            title.animate([{ transform: "none" }, end], {
                duration: 700,
                easing: "cubic-bezier(0.65, 0, 0.25, 1)",
                fill: "forwards",
            });
        }, 1100);
        const done = setTimeout(finish, 2400);

        return () => {
            clearTimeout(fly);
            clearTimeout(done);
            root?.classList.remove("curtain-on");
        };
    }, []);

    return (
        <div className={`curtain curtain--${design.name}`} style={{ top }} aria-hidden="true">
            <div className="curtain__cover">{design.art}</div>
            <h2 ref={titleRef} className="curtain__title">
                <span className="curtain__letters">
                    {design.title.split("").map((letter, i) => (
                        <span
                            key={i}
                            className={design.name === "parchment" ? "curtain__letter curtain__letter--ink" : "curtain__letter foil"}
                            style={{ "--i": i } as CSSProperties}
                        >
                            {letter}
                        </span>
                    ))}
                </span>
                <span className="curtain__word foil">{design.title}</span>
            </h2>
        </div>
    );
};

export default Curtain;
