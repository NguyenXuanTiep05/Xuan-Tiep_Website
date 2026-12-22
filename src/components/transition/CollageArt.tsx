const rays: string[] = [];
for (let i = 0; i < 36; i++) {
    const angle = (i * Math.PI) / 18;
    rays.push(`M560 330l${(Math.cos(angle) * 150).toFixed(1)} ${(Math.sin(angle) * 150).toFixed(1)}`);
}

const lily = "M12 2c3 4 3 8 0 11-3-3-3-7 0-11zM12 13c-3-2-8-2-10 1 3 1 7 1 10-1zM12 13c3-2 8-2 10 1-3 1-7 1-10-1z";

const CollageArt = () => {
    return (
        <>
            <div className="curtain__velvet absolute inset-0"></div>
            <div className="curtain__vignette absolute inset-0"></div>
            <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" fill="none" stroke="var(--input-highlight)">
                <circle cx="560" cy="330" r="96" opacity="0.4" />
                <path d={rays.join("")} opacity="0.25" />
                <path className="curtain-draw [animation-delay:300ms]" pathLength={1} strokeWidth="1.6" d="M330 500H1060M420 500v420M520 500v420M540 500a170 170 0 1 0 0 340a110 110 0 0 0 0-220a70 70 0 0 0 0 140a40 40 0 0 0 0-80" />
                <path className="curtain-draw [animation-delay:200ms]" pathLength={1} strokeWidth="4" d="M860 120c220-60 420 0 500 110" />
                <ellipse className="curtain-draw [animation-delay:450ms]" pathLength={1} strokeWidth="1.6" cx="800" cy="600" rx="190" ry="120" transform="rotate(-18 800 600)" />
                <circle className="curtain-draw [animation-delay:500ms]" pathLength={1} strokeWidth="1.6" cx="1230" cy="580" r="125" />
            </svg>
            <div className="curtain__line text-(--text-lighter)">
                <p className="curtain-fade [animation-delay:600ms]">lighting the hall</p>
            </div>
            <div className="absolute top-[8%] right-[5%] h-[80%] w-[46%] max-tablet:top-auto max-tablet:right-[6%] max-tablet:bottom-[5%] max-tablet:h-[58%] max-tablet:w-[88%]">
                <div className="curtain-down absolute top-0 left-0 h-[72%] w-[4%] bg-[#070c09] shadow-[inset_3px_0_0_var(--ornament),0_10px_30px_rgb(0_0_0/0.5)] [animation-delay:60ms]"></div>
                <div className="curtain-down curtain__gold absolute top-0 left-[5%] h-[66%] w-[30%] shadow-[0_14px_34px_rgb(0_0_0/0.5)] [animation-delay:120ms]">
                    <div className="curtain__iris absolute bottom-[6%] left-[18%] h-[52%] w-[64%] bg-[#14211a] opacity-85"></div>
                </div>
                <div className="curtain-down curtain__brass absolute top-0 left-[35%] h-[66%] w-[13%] [clip-path:ellipse(100%_50%_at_0_50%)] [animation-delay:180ms]"></div>
                <div className="curtain-right curtain__blued absolute top-[15%] left-[51%] h-[57%] w-[33%] shadow-[0_14px_34px_rgb(0_0_0/0.5)] [animation-delay:220ms]">
                    <div className="curtain__iris curtain__gilt absolute top-[8%] left-[18%] h-[62%] w-[64%]"></div>
                    <svg viewBox="0 0 240 40" className="absolute inset-x-0 bottom-[5%] h-[12%] w-full" fill="var(--text)">
                        <path transform="translate(14 8)" d={lily} />
                        <path transform="translate(58 8)" d={lily} />
                        <path transform="translate(102 8)" d={lily} />
                        <path transform="translate(146 8)" d={lily} />
                        <path transform="translate(190 8)" d={lily} />
                    </svg>
                </div>
                <div className="curtain-up curtain__wine absolute top-[74%] left-0 h-[26%] w-[30%] shadow-[0_14px_34px_rgb(0_0_0/0.5)] [animation-delay:260ms]"></div>
                <div className="curtain-up absolute top-[78%] left-[32%] h-[20%] w-[18%] bg-(--bg-dark) shadow-[inset_0_0_0_1px_var(--border),inset_0_0_0_5px_var(--bg),inset_0_0_0_6px_var(--highlight)] [animation-delay:320ms]">
                    <svg className="absolute inset-2 size-[calc(100%-1rem)] opacity-50">
                        <defs>
                            <pattern id="curtain-lilies" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path transform="translate(8 4)" d={lily} fill="var(--input-highlight)" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#curtain-lilies)" />
                    </svg>
                </div>
                <div className="curtain-pop curtain__brass absolute top-[80%] left-[53%] aspect-square w-[12%] [clip-path:polygon(50%_0,100%_50%,50%_100%,0_50%)] [animation-delay:480ms]"></div>
                <div className="absolute right-[4%] bottom-[2%] flex gap-[6%] max-phone:hidden">
                    <div className="curtain-pop curtain__iris h-10 w-7 bg-(--success-text) [animation-delay:600ms]"></div>
                    <div className="curtain-pop curtain__iris h-10 w-7 bg-(--chart-4) [animation-delay:680ms]"></div>
                    <div className="curtain-pop curtain__iris h-10 w-7 bg-(--input-highlight) [animation-delay:760ms]"></div>
                </div>
            </div>
        </>
    );
};

export default CollageArt;
