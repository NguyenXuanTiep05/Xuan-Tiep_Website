const rings: { rx: number; ry: number; angle: number }[] = [];
for (let i = 0; i < 18; i++) {
    rings.push({ rx: 300, ry: 118, angle: i * 10 });
}
for (let i = 0; i < 12; i++) {
    rings.push({ rx: 170, ry: 64, angle: i * 15 + 7 });
}

const waves: string[] = [];
for (let k = 0; k < 4; k++) {
    let d = "M0 30";
    for (let x = 10; x <= 1440; x += 10) {
        const y = 30 + Math.sin((x + k * 18) / 22) * (10 + k * 3) * Math.cos(x / 260);
        d += `L${x} ${y.toFixed(1)}`;
    }
    waves.push(d);
}

const figures = ["+12 000", "−1 240", "−7 500", "+20 400", "−550", "+3 180", "−860", "−1 920"];

const bands = ["top-[26px]", "bottom-[26px] [animation-delay:90ms]"];

const columns = [
    { place: "left-[8%] border-l text-right [animation-delay:100ms]", tick: "curtain-tick" },
    { place: "right-[8%] border-r [animation-delay:180ms]", tick: "curtain-tick curtain-tick--down" },
];

const LedgerArt = () => {
    return (
        <>
            <div className="curtain__ruby absolute inset-0"></div>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_46%_40%_at_50%_42%,rgb(20_4_7/0.55),transparent_70%),radial-gradient(ellipse_90%_80%_at_50%_50%,transparent_45%,rgb(10_2_4/0.75))]"></div>
            <svg viewBox="-330 -330 660 660" className="curtain-spin-in absolute top-[calc(42%-min(40vmin,330px))] left-[calc(50%-min(40vmin,330px))] size-[min(80vmin,660px)]" fill="none" stroke="var(--input-highlight)">
                {rings.map((ring) => (
                    <ellipse key={`${ring.rx}-${ring.angle}`} rx={ring.rx} ry={ring.ry} transform={`rotate(${ring.angle})`} strokeWidth="0.8" opacity="0.4" />
                ))}
                <circle r="318" strokeWidth="1.2" opacity="0.5" />
                <circle r="306" strokeWidth="0.6" opacity="0.4" />
            </svg>
            {bands.map((place) => (
                <svg key={place} viewBox="0 0 1440 60" preserveAspectRatio="none" className={`curtain-wave absolute inset-x-0 h-[60px] w-full ${place}`} fill="none" stroke="var(--input-highlight)" opacity="0.55">
                    {waves.map((d) => (
                        <path key={d} d={d} />
                    ))}
                </svg>
            ))}
            {columns.map((column) => (
                <div key={column.tick} className={`curtain-wave absolute top-[13%] h-[66%] w-[150px] overflow-hidden border-(--input-highlight)/45 [mask:linear-gradient(transparent,#000_18%,#000_82%,transparent)] max-tablet:hidden ${column.place}`}>
                    <div className={column.tick}>
                        {[...figures, ...figures].map((figure, i) => (
                            <p key={i} className={`num border-b border-(--input-highlight)/15 px-4 py-2 text-xl ${figure.startsWith("+") ? "text-(--success-text)" : "text-[#e3a39a]"}`}>
                                {figure}
                            </p>
                        ))}
                    </div>
                </div>
            ))}
            <div className="curtain__line">
                <div className="curtain-fade flex items-center gap-3 [animation-delay:550ms]">
                    <span className="h-px w-[90px] bg-linear-to-r from-transparent to-(--input-highlight)"></span>
                    <span className="size-[7px] rotate-45 bg-(--glint)"></span>
                    <span className="h-px w-[90px] bg-linear-to-r from-(--input-highlight) to-transparent"></span>
                </div>
                <p className="curtain-fade [animation-delay:650ms]">balancing the ledger</p>
            </div>
            <div className="curtain-stamp absolute top-[58%] left-[68%] size-[120px] [animation-delay:520ms] max-tablet:top-[66%] max-tablet:left-[70%] max-phone:size-20">
                <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_38%_34%,#b8323f,#7a1a24_55%,#3d0a10)] shadow-[0_10px_24px_rgb(0_0_0/0.55),inset_0_0_0_7px_rgb(61_10_16/0.6),inset_0_0_0_9px_rgb(201_164_92/0.35)]"></div>
                <div className="curtain__iris curtain__gilt absolute inset-x-[28%] inset-y-[18%]"></div>
            </div>
        </>
    );
};

export default LedgerArt;
