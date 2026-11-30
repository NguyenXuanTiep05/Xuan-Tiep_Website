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
        <nav className="z-50 flex w-(--sidebar-width) shrink-0 flex-col border-r border-(--border) bg-(--bg-dark) max-tablet:w-full max-tablet:flex-row max-tablet:border-r-0 max-tablet:border-t">
            <Link
                href={!isMainPage ? "/" : "/dashboard"}
                className={`flex h-14 shrink-0 items-center gap-2 border-b border-(--border) px-5 font-mono text-sm font-semibold text-(--text) hover:bg-(--bg-light) transition-colors duration-150 max-tablet:h-auto max-tablet:border-b-0 max-tablet:px-4 max-tablet:py-3 ${isMainPage ? "max-tablet:hidden" : ""}`}
            >
                <span className="text-(--input-highlight)">&gt;</span>
                <h1>Xuan Tiep</h1>
            </Link>
            {isMainPage ? (
                <>
                    <div className="flex flex-1 flex-col gap-px py-3 select-none max-tablet:flex-row max-tablet:py-0">
                        {tabs.map((tab) => (
                            <Link
                                key={tab.href}
                                href={tab.href}
                                className={
                                    pathname === tab.href
                                        ? "header_link active"
                                        : "header_link"
                                }
                            >
                                <span className="text-base leading-none">{tab.icon}</span>
                                {tab.label}
                            </Link>
                        ))}
                    </div>
                    {error && (
                        <p className="px-5 pb-2 text-xs text-(--warning-text) max-tablet:hidden">
                            {error}
                        </p>
                    )}
                    <Link
                        href="/help"
                        className={`${pathname === "/help" ? "header_link active" : "header_link"} max-tablet:hidden`}
                    >
                        <span className="text-base leading-none">{"\u{F097B}"}</span>
                        Help
                    </Link>
                    <button
                        onClick={() => LogOut()}
                        className="header_link border-t border-t-(--border) py-3 max-tablet:flex-none max-tablet:border-t-0 max-tablet:border-l max-tablet:border-l-(--border) max-tablet:px-4"
                    >
                        <span className="text-base leading-none">{"\u{F0343}"}</span>
                        Log out
                    </button>
                </>
            ) : null}
        </nav>
    );
};

export default Header;
