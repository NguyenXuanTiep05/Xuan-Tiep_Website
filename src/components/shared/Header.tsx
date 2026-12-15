"use client";
import { CSSProperties, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { apiClient } from "@/api/client";
import Emblem from "@/components/shared/Emblem";
import ErrorMessage from "@/components/shared/ErrorMessage";
import { isTextField, skipShortcut, tabs } from "@/lib/shortcuts";
import "@/assets/Header.css";

const Header = () => {
    const [error, setError] = useState("");
    const router = useRouter();
    const pathname = usePathname();

    const logOut = async () => {
        setError("");
        try {
            await apiClient.post("/auth/logout", {});
            document.cookie = "intro=; max-age=0; path=/";
            document.getElementById("root")?.classList.add("outro");
            setTimeout(() => {
                router.replace("/login");
            }, 1900);
        } catch {
            setError("Logout failed, you are still logged in.");
        }
    };

    useEffect(() => {
        document.cookie = "intro=1; path=/";
        document.cookie = "handoff=; max-age=0; path=/";
        const timer = setTimeout(() => {
            document.getElementById("root")?.classList.remove("intro");
        }, 4000);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        let waitingForKey = false;
        let timer: ReturnType<typeof setTimeout>;

        const handleKey = (e: KeyboardEvent) => {
            const target = e.target as HTMLElement;
            if (e.key === "Escape" && isTextField(target)) {
                target.blur();
                return;
            }
            if (skipShortcut(e)) {
                return;
            }
            const key = e.key.toLowerCase();
            if (waitingForKey) {
                e.stopImmediatePropagation();
                waitingForKey = false;
                clearTimeout(timer);
                const tab = tabs.find((t) => t.key === key);
                if (tab) {
                    router.push(tab.href);
                }
                return;
            }
            if (key === "g") {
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
    }, [router]);

    const tabLink = (tab: (typeof tabs)[number], delay: string) => {
        return (
            <Link
                key={tab.href}
                href={tab.href}
                className={pathname === tab.href ? "header_link active" : "header_link"}
                style={{ "--delay": delay } as CSSProperties}
            >
                {tab.label}
            </Link>
        );
    };

    return (
        <nav className="masthead relative z-50 grid shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-4 bg-(--bg) px-10 pt-2 pb-3 select-none max-tablet:flex max-tablet:flex-wrap max-tablet:justify-center max-tablet:gap-1 max-tablet:px-4 max-phone:grid max-phone:grid-cols-4 max-phone:gap-x-0 max-phone:px-2">
            <div className="flex items-center max-tablet:contents">
                <Link
                    href="/help"
                    className={`${pathname === "/help" ? "header_link active" : "header_link"} text-base italic [font-variant-caps:normal] max-phone:row-start-1 max-phone:justify-self-start`}
                    style={{ "--delay": "1.45s" } as CSSProperties}
                >
                    Help
                </Link>
                <div className="ml-auto flex gap-4 max-tablet:contents">
                    {tabLink(tabs[0], "1.35s")}
                    {tabLink(tabs[1], "1.25s")}
                </div>
            </div>
            <Link href="/" className="masthead-home flex flex-col items-center px-8 max-tablet:px-2 max-phone:col-span-2 max-phone:row-start-1">
                <Emblem className="intro-emblem size-9" />
                <h1 className="intro-name font-display text-[17px] text-(--text) max-tablet:hidden">Xuan Tiep</h1>
            </Link>
            <div className="flex items-center max-tablet:contents">
                <div className="flex gap-4 max-tablet:contents">
                    {tabLink(tabs[2], "1.25s")}
                    {tabLink(tabs[3], "1.35s")}
                </div>
                <ErrorMessage text={error} className="ml-auto px-2 text-sm max-tablet:hidden" />
                <button
                    onClick={logOut}
                    className={`header_link text-base italic [font-variant-caps:normal] hover:text-(--warning-text)! ${error ? "" : "ml-auto"} max-tablet:ml-0 max-phone:row-start-1 max-phone:justify-self-end`}
                    style={{ "--delay": "1.45s" } as CSSProperties}
                >
                    Log out
                </button>
            </div>
            <span className="masthead-glint pointer-events-none absolute inset-x-0 bottom-0 h-1" aria-hidden="true"></span>
        </nav>
    );
};

export default Header;
