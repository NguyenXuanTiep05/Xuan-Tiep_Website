const drawing = [
    "M150 300a150 150 0 1 0 300 0a150 150 0 1 0-300 0",
    "M190 300a110 110 0 1 0 220 0a110 110 0 1 0-220 0",
    "M440 420a80 80 0 1 0 160 0a80 80 0 1 0-160 0",
    "M470 420a50 50 0 1 0 100 0a50 50 0 1 0-100 0",
    "M300 300l0-150M300 300l90 60M300 300L180 220",
    "M520 420l60-40M520 420l-30 60",
    "M60 140a60 60 0 1 0 120 0a60 60 0 1 0-120 0",
    "M120 200L300 300L520 420M40 580h620",
];

const SketchArt = () => {
    return (
        <>
            <div className="curtain__fog absolute inset-0"></div>
            <div className="curtain__vignette absolute inset-0"></div>
            <svg viewBox="0 0 700 600" className="absolute top-[6%] right-[3%] h-[84%] w-1/2 max-tablet:top-[22%] max-tablet:right-0 max-tablet:h-[70%] max-tablet:w-full" fill="none" stroke="var(--input-highlight)" strokeWidth="1.1" opacity="0.45">
                {drawing.map((d, i) => (
                    <path key={d} className="curtain-draw" style={{ animationDelay: `${100 + i * 80}ms` }} pathLength={1} d={d} />
                ))}
            </svg>
            <div className="curtain-card absolute top-[22%] left-[18%] aspect-square w-[min(25vw,360px)] bg-[#0a110d] shadow-[0_0_0_10px_#2c271c,0_0_0_11px_var(--ornament),0_40px_80px_rgb(0_0_0/0.6)] [animation-delay:120ms] max-tablet:top-[8%] max-tablet:left-[8%] max-tablet:w-[34vw]">
                <svg viewBox="0 0 400 400" className="size-full" fill="none" stroke="var(--input-highlight)">
                    <path d="M0 247h400M247 0v400M247 153h153M306 153v94M247 211h59" opacity="0.3" />
                    <path className="curtain-draw [animation-delay:250ms]" pathLength={1} strokeWidth="1.6" d="M247 247c0-32 26-58 58-58s58 26 58 58c0 63-52 115-116 115-94 0-152-79-152-173C95 80 185-5 305-5" />
                    <circle className="curtain-draw [animation-delay:350ms]" pathLength={1} cx="247" cy="247" r="152" opacity="0.35" />
                    <circle className="curtain-draw [animation-delay:450ms]" pathLength={1} cx="247" cy="247" r="95" opacity="0.35" />
                </svg>
            </div>
            <div className="curtain-fade absolute top-[48%] left-[18%] flex flex-col items-center gap-1.5 [animation-delay:300ms] max-tablet:hidden">
                <span className="h-[120px] w-px bg-(--input-highlight)"></span>
                <span className="size-1.5 rotate-45 bg-(--glint)"></span>
                <span className="font-display text-[15px] text-(--text-lighter)">IV</span>
            </div>
            <div className="curtain__line text-(--text-lighter)">
                <p className="curtain-fade [animation-delay:650ms]">winding the clock</p>
                <div className="h-px w-[280px] max-w-[70vw] bg-(--input-highlight)/25">
                    <div className="curtain-grow size-full bg-(--glint) shadow-[0_0_8px_var(--glint)]"></div>
                </div>
            </div>
        </>
    );
};

export default SketchArt;
