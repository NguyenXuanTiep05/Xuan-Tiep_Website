const ErrorMessage = ({ text, className = "" }: { text: string; className?: string }) => {
    if (!text) {
        return null;
    }
    return (
        <p role="alert" className={`animate-slide-in text-(--warning-text) ${className}`}>
            <span className="text-(--text-muted)">error: </span>
            {text}
        </p>
    );
};

export default ErrorMessage;
