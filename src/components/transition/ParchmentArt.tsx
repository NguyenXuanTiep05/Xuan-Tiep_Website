const corner = "M10 150V40C10 20 30 10 50 14C70 18 80 6 100 12C116 16 124 6 140 10M10 90c20-10 32 2 20 14M10 60c16-14 34-6 26 8M70 12c0-12 14-14 18-6M112 12c6-8 18-6 16 4M24 120c-8-6-6-16 4-14";

const bell = "M0 0c-10 2-13 14-14 26 5-3 9 1 14-2 5 3 9-1 14 2-1-12-4-24-14-26z";

const bells: { x: number; y: number; scale: number; delay: number }[] = [];
for (let i = 0; i < 6; i++) {
    bells.push({ x: 200 - i * 18 + i * i, y: 70 + i * 34, scale: 1 - i * 0.06, delay: 700 + i * 70 });
}
for (let i = 0; i < 4; i++) {
    bells.push({ x: 40 + i * 14, y: 250 - i * 10 + i * i * 6, scale: 0.85 - i * 0.05, delay: 800 + i * 70 });
}

const arches = [
    "[animation-delay:150ms]",
    "[animation-delay:250ms]",
    "[animation-delay:350ms]",
];

const daisies = [
    "top-[20%] left-[43%] size-20 [animation-delay:500ms]",
    "top-[74%] left-[56%] size-10 [animation-delay:600ms]",
    "top-[54%] left-[91%] size-24 [animation-delay:700ms]",
    "top-[17%] left-[70%] size-8 [animation-delay:550ms]",
];

const ParchmentArt = () => {
    return (
        <>
            <div className="curtain__ivory absolute inset-0"></div>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_45%,rgb(243_234_211/0.7),rgb(236_227_207/0.35)_70%)]"></div>
            <svg viewBox="0 0 160 160" className="absolute top-[34px] left-[34px] size-[150px] max-tablet:top-4 max-tablet:left-4 max-tablet:size-[90px]" fill="none" stroke="var(--curtain-ink)" strokeWidth="3.2" strokeLinecap="round">
                <path className="curtain-draw" pathLength={1} d={corner} />
                <circle cx="20" cy="22" r="7" fill="var(--ornament)" stroke="none" />
            </svg>
            <svg viewBox="0 0 160 160" className="absolute top-[34px] right-[34px] size-[150px] -scale-x-100 max-tablet:top-4 max-tablet:right-4 max-tablet:size-[90px]" fill="none" stroke="var(--curtain-ink)" strokeWidth="3.2" strokeLinecap="round">
                <path className="curtain-draw" pathLength={1} d={corner} />
                <circle cx="20" cy="22" r="7" fill="var(--ornament)" stroke="none" />
            </svg>
            <div className="absolute top-10 left-1/2 flex -translate-x-1/2 flex-col items-center max-tablet:hidden">
                <svg viewBox="0 0 280 40" className="h-10 w-[280px]" fill="none" stroke="var(--curtain-ink)" strokeWidth="1.6">
                    <path className="curtain-draw" pathLength={1} d="M10 26c40-14 70-10 110-4M270 26c-40-14-70-10-110-4M40 20c-10-8-24-4-20 6M240 20c10-8 24-4 20 6" />
                    <circle className="curtain-bloom origin-[140px_16px] [animation-delay:300ms]" cx="140" cy="16" r="7" stroke="var(--ornament)" strokeWidth="5" strokeDasharray="2 2" />
                </svg>
                <p className="curtain-fade font-display text-[15px] tracking-[0.3em] text-(--highlight) [animation-delay:400ms]">III</p>
            </div>
            <svg viewBox="0 0 600 600" className="absolute top-(--y) left-(--x) size-[min(42vw,600px)] -translate-1/2 max-tablet:size-[min(80vw,420px)]" fill="none" stroke="var(--ornament)" strokeWidth="1.6">
                <circle className="curtain-draw [animation-delay:100ms]" pathLength={1} cx="300" cy="300" r="270" />
                <circle className="curtain-draw [animation-delay:300ms]" pathLength={1} cx="230" cy="270" r="60" strokeWidth="1" opacity="0.6" />
            </svg>
            <div className="curtain__line text-(--highlight)">
                <div className="curtain-fade flex items-center gap-2.5 [animation-delay:500ms]">
                    <span className="h-px w-[300px] max-w-[60vw] bg-linear-to-r from-(--curtain-ink) via-(--input-highlight) to-transparent"></span>
                    <span className="size-2 rotate-45 bg-(--ornament)"></span>
                </div>
                <p className="curtain-fade font-sans text-[22px] tracking-normal italic [font-variant-caps:normal] [animation-delay:600ms]">turning the page</p>
            </div>
            <div className="absolute top-[24%] right-[9%] flex items-end gap-[18px] max-tablet:top-auto max-tablet:right-1/2 max-tablet:bottom-[16%] max-tablet:translate-x-1/2 max-tablet:gap-3">
                {arches.map((arch) => (
                    <div
                        key={arch}
                        className={`curtain-arch curtain__garden relative h-[min(55vh,500px)] w-[min(12.5vw,180px)] rounded-t-full ${arch} shadow-[0_0_0_1px_var(--ornament),0_0_0_7px_var(--text),0_0_0_8px_var(--input-highlight),0_20px_40px_rgb(40_30_10/0.3)] max-tablet:h-[36vh] max-tablet:w-[24vw]`}
                    >
                        <div className="curtain__iris curtain__gilt absolute top-[22%] left-1/4 aspect-[90/128] w-1/2 opacity-90"></div>
                    </div>
                ))}
            </div>
            <svg viewBox="0 0 300 560" className="absolute top-[30%] right-[4%] h-[min(62vh,560px)] w-auto max-tablet:hidden" fill="#f3ead3" stroke="var(--curtain-ink)" strokeWidth="2" strokeLinecap="round">
                <path className="curtain-draw [animation-delay:500ms]" pathLength={1} fill="none" d="M150 540C140 400 120 200 210 60" />
                <path className="curtain-draw [animation-delay:550ms]" pathLength={1} fill="none" d="M150 540C130 420 70 300 30 240" />
                <path className="curtain-draw [animation-delay:600ms]" pathLength={1} fill="#e3d6b4" d="M150 540c-60-80-120-160-110-260 30 80 80 160 110 260z" />
                <path className="curtain-draw [animation-delay:650ms]" pathLength={1} fill="#e3d6b4" d="M152 540c30-120 90-200 140-240-20 90-70 170-140 240z" />
                {bells.map((b) => (
                    <path key={`${b.x}-${b.y}`} className="curtain-fade" style={{ animationDelay: `${b.delay}ms` }} transform={`translate(${b.x} ${b.y}) scale(${b.scale.toFixed(2)})`} d={bell} />
                ))}
            </svg>
            {daisies.map((place) => (
                <svg key={place} viewBox="0 0 60 60" className={`curtain-bloom absolute max-tablet:hidden ${place}`}>
                    <circle cx="30" cy="30" r="20" fill="none" stroke="var(--input-highlight)" strokeWidth="18" strokeDasharray="2 2.6" opacity="0.7" />
                    <circle cx="30" cy="30" r="7" fill="#f3ead3" />
                </svg>
            ))}
            <svg className="curtain-lace absolute inset-x-0 bottom-0 h-[120px] w-full max-tablet:h-[70px]">
                <defs>
                    <pattern id="curtain-lace" width="60" height="60" patternUnits="userSpaceOnUse">
                        <path d="M0 30c10-20 20-20 30 0s20 20 30 0M30 6l7 9-7 9-7-9zM0 54h60M0 58h60" fill="none" stroke="#a88a4f" strokeWidth="2" />
                        <circle cx="15" cy="44" r="3" fill="#a88a4f" />
                        <circle cx="45" cy="44" r="3" fill="#a88a4f" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#curtain-lace)" />
            </svg>
        </>
    );
};

export default ParchmentArt;
