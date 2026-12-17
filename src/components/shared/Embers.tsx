import { useEffect, useRef } from "react";

const count = 60;

const Embers = ({ path, flare }: { path: string; flare: number }) => {
    const pathRef = useRef<SVGPathElement>(null);
    const groupRef = useRef<SVGGElement>(null);
    const flareRef = useRef(flare);

    useEffect(() => {
        flareRef.current = flare;
    }, [flare]);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }
        const source = pathRef.current!;
        const length = source.getTotalLength();
        const embers = Array.from(groupRef.current!.children, (node) => ({
            node,
            x: 0,
            y: 0,
            vx: 0,
            vy: 0,
            age: 0,
            life: 0,
            size: 0,
            seed: 0,
        }));
        let last = performance.now();
        let frameId = 0;
        let seenFlare = flareRef.current;
        let burstUntil = 0;

        const frame = (now: number) => {
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            const time = now / 1000;
            if (flareRef.current !== seenFlare) {
                seenFlare = flareRef.current;
                burstUntil = now + 1000;
            }
            const burst = now < burstUntil;
            let spawns = Math.random() < dt * 9 ? 1 : 0;
            if (burst) {
                spawns = 3;
            }
            for (let i = 0; i < spawns; i++) {
                const free = embers.find((ember) => ember.age >= ember.life);
                if (!free) {
                    break;
                }
                const point = source.getPointAtLength(Math.random() * length);
                free.x = point.x + (Math.random() - 0.5) * 1.2;
                free.y = point.y + (Math.random() - 0.5) * 1.2;
                free.vx = (Math.random() - 0.5) * (burst ? 9 : 2.5);
                free.vy = -(burst ? 5 + Math.random() * 9 : 2 + Math.random() * 4);
                free.age = 0;
                free.life = 1.4 + Math.random() * 2.2;
                free.size = 0.5 + Math.random();
                free.seed = Math.random() * 100;
            }
            for (const ember of embers) {
                if (ember.age >= ember.life) {
                    ember.node.setAttribute("opacity", "0");
                    continue;
                }
                ember.age += dt;
                ember.vy -= 1.6 * dt;
                ember.vx += Math.sin(time * 2.7 + ember.seed) * 4 * dt;
                ember.vx *= 1 - 0.8 * dt;
                ember.x += ember.vx * dt;
                ember.y += ember.vy * dt;
                const t = ember.age / ember.life;
                const alpha = t < 0.1 ? t / 0.1 : 1 - (t - 0.1) / 0.9;
                ember.node.setAttribute("opacity", String(Math.max(0, alpha)));
                ember.node.setAttribute("transform", `translate(${ember.x} ${ember.y}) scale(${ember.size * (1 - t * 0.6)})`);
            }
            frameId = requestAnimationFrame(frame);
        };

        frameId = requestAnimationFrame(frame);
        return () => cancelAnimationFrame(frameId);
    }, []);

    return (
        <>
            <path ref={pathRef} d={path} fill="none" />
            <g ref={groupRef} style={{ mixBlendMode: "screen" }}>
                {Array.from({ length: count }, (_, i) => (
                    <g key={i} opacity={0}>
                        <circle r={1} fill="var(--ember)" opacity={0.18} />
                        <circle r={0.35} fill="var(--glint)" />
                    </g>
                ))}
            </g>
        </>
    );
};

export default Embers;
