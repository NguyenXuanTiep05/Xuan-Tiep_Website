"use client";
import { useEffect, useRef } from "react";

const ConfirmDialog = ({
    text,
    onConfirm,
    onCancel,
}: {
    text: string;
    onConfirm: () => void;
    onCancel: () => void;
}) => {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        dialogRef.current?.showModal();
    }, []);

    return (
        <dialog
            ref={dialogRef}
            onClose={onCancel}
            className="m-auto w-96 border border-(--border) bg-(--bg) text-(--text) backdrop:bg-black/60 max-phone:w-[90vw]"
        >
            <div className="border-b border-(--border) px-3 py-1.5 text-xs text-(--text-muted)">
                confirm
            </div>
            <div className="p-4">
                <p className="mb-5 text-(--text-lighter)">
                    <span className="mr-2 text-(--success-text)">$</span>
                    {text} <span className="text-(--text-muted)">[y/N]</span>
                    <span className="cursor"></span>
                </p>
                <div className="flex justify-end gap-2">
                    <button className="btn" onClick={onCancel}>
                        [ Cancel ]
                    </button>
                    <button className="btn warning-btn" onClick={onConfirm}>
                        [ Delete ]
                    </button>
                </div>
            </div>
        </dialog>
    );
};

export default ConfirmDialog;
