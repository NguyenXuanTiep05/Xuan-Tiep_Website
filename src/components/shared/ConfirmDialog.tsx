"use client";
import { useEffect, useRef, useState } from "react";
import Frame from "@/components/shared/Frame";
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
            onAnimationEnd={(e) => {
                if (closing && e.target === e.currentTarget) {
                    onClose();
                }
            }}
            className={`m-auto w-96 overflow-visible bg-transparent text-(--text) backdrop:bg-black/60 backdrop:backdrop-blur-[3px] max-phone:w-[90vw] ${closing ? "animate-panel-out backdrop:animate-[fade-out_0.15s_ease-in_forwards]" : "animate-panel-in backdrop:animate-fade-in"}`}
        >
            <Frame className="px-6 pt-10 pb-6 text-center shadow-2xl shadow-black/60">
                <h2 className="plaque">Confirm</h2>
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
            </Frame>
        </dialog>
    );
};

export default ConfirmDialog;
