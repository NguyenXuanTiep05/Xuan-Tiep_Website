"use client";
import { useEffect, useRef, useState } from "react";
import { skipShortcut } from "@/lib/shortcuts";

const ConfirmDialog = ({
    text,
    action,
    onConfirm,
    onClose,
}: {
    text: string;
    action: string;
    onConfirm: () => void;
    onClose: () => void;
}) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [closing, setClosing] = useState(false);

    useEffect(() => {
        dialogRef.current?.showModal();
    }, []);

    const confirm = () => {
        onConfirm();
        setClosing(true);
    };

    return (
        <dialog
            ref={dialogRef}
            onCancel={(e) => {
                e.preventDefault();
                setClosing(true);
            }}
            onClose={onClose}
            onKeyDown={(e) => {
                if (closing || skipShortcut(e.nativeEvent)) {
                    return;
                }
                const key = e.key.toLowerCase();
                if (key === "y") {
                    confirm();
                }
                if (key === "n") {
                    setClosing(true);
                }
            }}
            onAnimationEnd={() => {
                if (closing) {
                    onClose();
                }
            }}
            className={`m-auto w-96 border border-(--border) bg-(--bg) text-(--text) backdrop:bg-black/60 max-phone:w-[90vw] ${closing ? "animate-slide-out backdrop:animate-fade-out" : "animate-slide-in backdrop:animate-fade-in"}`}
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
                    <button className="btn" onClick={() => setClosing(true)}>
                        [ Cancel ]
                    </button>
                    <button className="btn warning-btn" onClick={confirm} disabled={closing}>
                        [ {action} ]
                    </button>
                </div>
            </div>
        </dialog>
    );
};

export default ConfirmDialog;
