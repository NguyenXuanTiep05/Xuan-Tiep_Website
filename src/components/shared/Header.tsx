"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

import { usePathname, useRouter } from "next/navigation";
import "@/assets/Header.css";
import { apiClient } from "@/api/client";
import { isTyping, tabs } from "@/lib/shortcuts";

const Header = () => {
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const pathname = usePathname();
    const isMainPage = pathname !== "/";

    const LogOut = async () => {
        try {
            apiClient
                .post("/auth/logout", {})
                .then(() => {
                    router.replace("/login");
                })
                .catch(() => {
                    setError("Logout failed, you are still logged in.");
                });
        } catch {
            setError(`Something went wrong`);
        }
    };

    useEffect(() => {
        if (!isMainPage) {
            return;
        }
        let waitingForKey = false;
        let timer: ReturnType<typeof setTimeout>;

        const handleKey = (e: KeyboardEvent) => {
            const target = e.target as HTMLElement;
            if (e.key === "Escape" && target.tagName === "INPUT") {
                target.blur();
                return;
            }
            if (isTyping(e)) {
                return;
            }
            if (waitingForKey) {
                e.stopImmediatePropagation();
                waitingForKey = false;
                clearTimeout(timer);
                const tab = tabs.find((t) => t.key === e.key);
                if (tab) {
                    router.push(tab.href);
                }
                return;
            }
            if (e.key === "g") {
                e.stopImmediatePropagation();
                waitingForKey = true;
                timer = setTimeout(() => {
                    waitingForKey = false;
                }, 1000);
                return;
            }
            if (e.key === "?") {
                router.push("/help");
            }
        };

        window.addEventListener("keydown", handleKey, true);
        return () => {
            window.removeEventListener("keydown", handleKey, true);
            clearTimeout(timer);
        };
    }, [isMainPage, router]);

    return (
        <nav className="z-50 flex h-8 shrink-0 items-stretch border-b border-(--border) bg-(--bg) select-none">
            <Link
                href={!isMainPage ? "/" : "/dashboard"}
                className={`flex items-center gap-2 px-3 font-semibold text-(--text) hover:bg-(--bg-light) ${isMainPage ? "max-tablet-sm:hidden" : ""}`}
            >
                <span className="text-(--input-highlight)">{"\u276F"}</span>
                <h1>xuan-tiep</h1>
            </Link>
            {isMainPage ? (
                <>
                    <div className="flex flex-1 overflow-x-auto no-scrollbar">
                        {tabs.map((tab) => (
                            <Link
                                key={tab.href}
                                href={tab.href}
                                className={pathname === tab.href ? "header_link active" : "header_link"}
                            >
                                <span className="opacity-60">{tab.key}:</span>
                                {tab.label}
                            </Link>
                        ))}
                    </div>
                    {error && (
                        <p className="flex items-center px-3 text-xs text-(--warning-text) max-tablet:hidden">
                            {error}
                        </p>
                    )}
                    <Link
                        href="/help"
                        className={pathname === "/help" ? "header_link active" : "header_link"}
                    >
                        <span>{"\u{F097B}"}</span>
                        <span className="max-tablet-sm:hidden">help</span>
                    </Link>
                    <button
                        onClick={() => LogOut()}
                        className="header_link border-l border-(--border) hover:text-(--warning-text)!"
                    >
                        <span>{"\u{F0343}"}</span>
                        <span className="max-tablet-sm:hidden">log out</span>
                    </button>
                </>
            ) : null}
        </nav>
    );
};

export default Header;
