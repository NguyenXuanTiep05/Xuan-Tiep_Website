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
            className={`m-auto w-96 border-4 border-double border-(--ornament) bg-(--bg) text-(--text) backdrop:bg-black/70 max-phone:w-[90vw] ${closing ? "animate-slide-out backdrop:animate-fade-out" : "animate-slide-in backdrop:animate-fade-in"}`}
        >
            <div className="p-6 text-center">
                <h2 className="mb-2 font-display text-2xl">Confirm</h2>
                <p className="mb-6 text-lg text-(--text-lighter)">
                    {text} <span className="label">(y / n)</span>
                </p>
                <div className="flex justify-center gap-2">
                    <button className="btn" onClick={() => setClosing(true)}>
                        Cancel
                    </button>
                    <button className="btn warning-btn" onClick={confirm} disabled={closing}>
                        {action}
                    </button>
                </div>
            </div>
        </dialog>
    );
};

export default ConfirmDialog;
