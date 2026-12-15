const Popover = ({
    closing,
    onClosed,
    className = "",
    children,
}: {
    closing: boolean;
    onClosed: () => void;
    className?: string;
    children: React.ReactNode;
}) => {
    return (
        <div
            className={`popover ${closing ? "animate-panel-out" : "animate-panel-in"} ${className}`}
            onAnimationEnd={(e) => {
                if (closing && e.target === e.currentTarget) {
                    onClosed();
                }
            }}
        >
            {children}
        </div>
    );
};

export default Popover;
