import { CSSProperties } from "react";

const motes = Array.from({ length: 18 }, () => ({
    left: Math.round(8 + Math.random() * 84),
    top: Math.round(4 + Math.random() * 76),
    time: Math.round(7 + Math.random() * 6),
    delay: Math.round(-Math.random() * 12),
    drift: Math.round((Math.random() - 0.5) * 6),
}));

const IrisBackdrop = () => {
    return (
        <div className="iris-backdrop" aria-hidden="true">
            <div className="iris-backdrop__vignette"></div>
            <div className="iris-backdrop__sheen"></div>
            <div className="iris-backdrop__iris">
                <div className="iris-backdrop__lamp"></div>
                <div className="iris-backdrop__lamp-focus"></div>
                <div className="iris-backdrop__sway">
                    <div className="iris-backdrop__gather">
                        <div className="iris-backdrop__grow">
                            <div className="iris-backdrop__base"></div>
                            <div className="iris-backdrop__gild iris-backdrop__gild--rise"><span></span></div>
                            <div className="iris-backdrop__gild iris-backdrop__gild--run"><span></span></div>
                        </div>
                    </div>
                </div>
                <div className="iris-backdrop__motes">
                    {motes.map((mote, i) => (
                        <span
                            key={i}
                            style={{ left: `${mote.left}%`, top: `${mote.top}%`, "--t": `${mote.time}s`, "--d": `${mote.delay}s`, "--dx": `${mote.drift}vmin` } as CSSProperties}
                        ></span>
                    ))}
                </div>
                <div className="iris-backdrop__sparks"></div>
            </div>
            <div className="iris-backdrop__veil"></div>
        </div>
    );
};

export default IrisBackdrop;
