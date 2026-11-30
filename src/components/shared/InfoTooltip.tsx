export default function InfoTooltip({ text }: { text: string }) {
    return (
        <span className="relative inline-flex group">
            <span className="flex items-center justify-center w-4 h-4 bg-(--warning-text) text-(--bg-dark) text-[10px] font-bold cursor-help select-none">
                !
            </span>

            <span
                role="tooltip"
                className="pointer-events-none absolute bottom-[calc(100%+8px)] left-0 translate-y-1 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 ease-out z-20"
            >
                <span className="block w-max max-w-60 whitespace-normal normal-case tracking-normal font-sans bg-(--bg-light) text-(--text) text-xs leading-snug px-3 py-2 border border-(--highlight)">
                    {text}
                </span>
            </span>
        </span>
    );
}
