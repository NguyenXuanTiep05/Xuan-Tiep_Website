"use client";
import { CSSProperties, useEffect, useEffectEvent, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { apiClient } from "@/api/client";
import Emblem from "@/components/shared/Emblem";
import ErrorMessage from "@/components/shared/ErrorMessage";
import Curtain, { textures } from "@/components/transition/Curtain";
import { isTextField, skipShortcut, tabs } from "@/lib/shortcuts";
import "@/assets/Header.css";

const Header = () => {
    const [error, setError] = useState("");
    const router = useRouter();
    const pathname = usePathname();
    const [curtain, setCurtain] = useState<{ href: string; id: number } | null>(null);
    const [shownPath, setShownPath] = useState(pathname);

    const startCurtain = (href: string) => {
        if (!tabs.some((tab) => tab.href === href) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }
        setCurtain((prev) => ({ href, id: (prev?.id ?? 0) + 1 }));
    };

    const play = (href: string) => {
        if (href !== pathname) {
            startCurtain(href);
        }
    };

    const playFromKey = useEffectEvent(play);

    if (pathname !== shownPath) {
        setShownPath(pathname);
        if (curtain?.href !== pathname) {
            startCurtain(pathname);
        }
    }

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
        const timer = setTimeout(() => {
            for (const url of textures) {
                new Image().src = url;
            }
        }, 4500);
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
                    playFromKey(tab.href);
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
    }, [router, pathname]);

    const underline = <span className="masthead__underline absolute inset-x-3 bottom-0 h-px bg-(--input-highlight)"></span>;

    const tabLink = (tab: { label: string; href: string }, delay: string, className = "") => {
        return (
            <Link
                key={tab.href}
                href={tab.href}
                prefetch
                onClick={() => play(tab.href)}
                className={`${pathname === tab.href ? "masthead__link masthead__link--active" : "masthead__link"} ${className}`}
                style={{ "--delay": delay } as CSSProperties}
            >
                {tab.label}
                {pathname === tab.href && underline}
            </Link>
        );
    };

    return (
        <nav className="masthead relative z-50 grid shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-4 bg-(--bg) px-10 pt-2 pb-3 select-none max-tablet:flex max-tablet:flex-wrap max-tablet:justify-center max-tablet:gap-1 max-tablet:px-4 max-phone:grid max-phone:grid-cols-4 max-phone:gap-x-0 max-phone:px-2">
            <div className="flex items-center max-tablet:contents">
                {tabLink(
                    { label: "Help", href: "/help" },
                    "1.45s",
                    "text-base italic [font-variant-caps:normal] max-phone:row-start-1 max-phone:justify-self-start",
                )}
                <div className="ml-auto flex gap-4 max-tablet:contents">
                    {tabLink(tabs[0], "1.35s")}
                    {tabLink(tabs[1], "1.25s")}
                </div>
            </div>
            <Link href="/" prefetch onClick={() => play("/")} className="masthead__home flex flex-col items-center px-8 max-tablet:px-2 max-phone:col-span-2 max-phone:row-start-1">
                <Emblem className="masthead__emblem size-9" />
                <h1 className="masthead__name font-display text-[17px] text-(--text) max-tablet:hidden">Xuan Tiep</h1>
            </Link>
            <div className="flex items-center max-tablet:contents">
                <div className="flex gap-4 max-tablet:contents">
                    {tabLink(tabs[2], "1.25s")}
                    {tabLink(tabs[3], "1.35s")}
                </div>
                <ErrorMessage text={error} className="ml-auto px-2 text-sm max-tablet:hidden" />
                <button
                    onClick={logOut}
                    className={`masthead__link text-base italic [font-variant-caps:normal] hover:text-(--warning-text)! ${error ? "" : "ml-auto"} max-tablet:ml-0 max-phone:row-start-1 max-phone:justify-self-end`}
                    style={{ "--delay": "1.45s" } as CSSProperties}
                >
                    Log out
                </button>
            </div>
            <span className="masthead__glint pointer-events-none absolute inset-x-0 bottom-0 h-1" aria-hidden="true"></span>
            {curtain && <Curtain key={curtain.id} href={curtain.href} onDone={() => setCurtain(null)} />}
        </nav>
    );
};

export default Header;
