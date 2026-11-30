"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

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
        <nav className="z-50 flex w-60 shrink-0 flex-col gap-0.5 bg-(--bg-light) px-2 py-3 select-none max-tablet:w-full max-tablet:flex-row max-tablet:items-center max-tablet:py-2 max-phone:flex-wrap max-phone:px-1">
            <Link
                href={!isMainPage ? "/" : "/dashboard"}
                className={`header_link mb-4 max-tablet:mb-0 ${isMainPage ? "max-phone:hidden" : ""}`}
            >
                <Image src="/dashboardWhite.png" alt="" width={20} height={20} className="shrink-0" />
                <h1 className="font-semibold text-(--text) max-tablet-sm:hidden">Xuan Tiep</h1>
            </Link>
            {isMainPage ? (
                <>
                    <p className="label px-2 pb-1 max-tablet:hidden">Pages</p>
                    {tabs.map((tab) => (
                        <Link
                            key={tab.href}
                            href={tab.href}
                            className={pathname === tab.href ? "header_link active" : "header_link"}
                        >
                            {tab.label}
                        </Link>
                    ))}
                    {error && (
                        <p className="mt-auto px-2 pb-2 text-xs text-(--warning-text) max-tablet:hidden">
                            {error}
                        </p>
                    )}
                    <Link
                        href="/help"
                        className={`${pathname === "/help" ? "header_link active" : "header_link"} ${error ? "" : "mt-auto"} max-tablet:mt-0 max-tablet:ml-auto`}
                    >
                        Help
                    </Link>
                    <button
                        onClick={() => LogOut()}
                        className="header_link hover:text-(--warning-text)!"
                    >
                        Log out
                    </button>
                </>
            ) : null}
        </nav>
    );
};

export default Header;
