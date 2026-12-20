"use client";

import { useEffect, useRef } from "react";
import type Vditor from "vditor";
import "vditor/dist/index.css";
import "@/assets/TextEditor.css";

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
    const editorRef = useRef<Vditor | null>(null);
    const readyRef = useRef(false);

    const onChangeRef = useRef(onChange);

    useEffect(() => {
        let cancelled = false;
        let instance: Vditor | null = null;

        const load = async () => {
            const { default: VditorClass } = await import("vditor");
            if (cancelled || !containerRef.current) {
                return;
            }

            instance = new VditorClass(containerRef.current, {
                mode: "ir",
                value,
                placeholder,
                theme: "dark",
                preview: { mode: "editor", theme: { current: "dark" } },
                height: "100%",
                minHeight: 300,
                toolbarConfig: { hide: true },
                toolbar: [],
                cache: { enable: false },
                cdn: "/vditor",
                input: (md) => onChangeRef.current(md),
                keydown: (e) => {
                    if (!e.ctrlKey || e.altKey || e.key.toLowerCase() !== "e") {
                        return;
                    }
                    e.preventDefault();
                    const code = editorRef.current?.getCurrentMode() === "ir" ? "Digit9" : "Digit8";
                    e.target?.dispatchEvent(
                        new KeyboardEvent("keydown", { code, ctrlKey: true, altKey: true, bubbles: true }),
                    );
                },
                after: () => {
                    readyRef.current = true;
                },
            });

            editorRef.current = instance;
        };
        load();

        return () => {
            cancelled = true;
            readyRef.current = false;
            instance?.destroy();
            editorRef.current = null;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        const editor = editorRef.current;
        if (!editor || !readyRef.current) {
            return;
        }
        if (editor.getValue().trimEnd() !== value.trimEnd()) {
            editor.setValue(value);
        }
    }, [value]);

    return (
        <div className="notes-editor">
            <div ref={containerRef} />
        </div>
    );
};

export default TextEditor;
