"use client";

import { useEffect, useRef } from "react";
import type Vditor from "vditor";
import { transitionEnd } from "@/lib/transitions";
import "vditor/dist/index.css";
import "@/assets/TextEditor.css";

let kept: { element: HTMLDivElement; editor: Vditor; ready: boolean; shown: string } | null = null;
let latestValue = "";
let onInput: (markdown: string) => void = () => {};

const syncValue = () => {
    if (!kept || !kept.ready || kept.shown === latestValue) {
        return;
    }
    kept.shown = latestValue;
    kept.editor.setValue(latestValue, true);
};

const TextEditor = ({
    value,
    onChange,
    placeholder,
}: {
    value: string;
    onChange: (markdown: string) => void;
    placeholder?: string;
}) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let cancelled = false;
        onInput = onChange;

        const load = async () => {
            if (kept) {
                containerRef.current!.append(kept.element);
                return;
            }
            await transitionEnd();
            const { default: VditorClass } = await import("vditor");
            if (cancelled) {
                return;
            }

            const element = document.createElement("div");
            containerRef.current!.append(element);
            const editor = new VditorClass(element, {
                mode: "ir",
                value: latestValue,
                placeholder,
                theme: "dark",
                preview: { mode: "editor", theme: { current: "dark" } },
                height: "100%",
                minHeight: 300,
                toolbarConfig: { hide: true },
                toolbar: [],
                cache: { enable: false },
                cdn: "/vditor",
                input: (md) => {
                    kept!.shown = md;
                    onInput(md);
                },
                keydown: (e) => {
                    if (!e.ctrlKey || e.altKey || e.key.toLowerCase() !== "e") {
                        return;
                    }
                    e.preventDefault();
                    const code = editor.getCurrentMode() === "ir" ? "Digit9" : "Digit8";
                    e.target?.dispatchEvent(
                        new KeyboardEvent("keydown", { code, ctrlKey: true, altKey: true, bubbles: true }),
                    );
                },
                after: () => {
                    kept!.ready = true;
                    syncValue();
                },
            });
            kept = { element, editor, ready: false, shown: latestValue };
        };
        load();

        return () => {
            cancelled = true;
            kept?.element.remove();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        latestValue = value;
        syncValue();
    }, [value]);

    return (
        <div className="notes-editor">
            <div ref={containerRef} className="h-full" />
        </div>
    );
};

export default TextEditor;
