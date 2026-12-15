const ErrorMessage = ({ text, className = "" }: { text: string; className?: string }) => {
    if (!text) {
        return null;
    }
    return (
        <p role="alert" className={`animate-slide-in italic text-(--warning-text) ${className}`}>
            {text}
        </p>
    );
};

export default ErrorMessage;
