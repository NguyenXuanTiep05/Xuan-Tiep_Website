const Emblem = ({ className = "" }: { className?: string }) => {
    return (
        <span className={`emblem ${className}`} aria-hidden="true">
            <span className="emblem__stem"></span>
            <span className="emblem__head"></span>
        </span>
    );
};

export default Emblem;
