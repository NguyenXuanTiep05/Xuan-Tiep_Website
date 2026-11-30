"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { apiClient } from "@/api/client";
import ErrorMessage from "@/components/shared/ErrorMessage";
import { isTextField, skipShortcut, tabs } from "@/lib/shortcuts";
import "@/assets/Header.css";

const Header = () => {
    const [error, setError] = useState("");
    const router = useRouter();
    const pathname = usePathname();
    const isMainPage = pathname !== "/";

    const logOut = async () => {
        setError("");
        try {
            await apiClient.post("/auth/logout", {});
            router.replace("/login");
        } catch {
            setError("Logout failed, you are still logged in.");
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
    }, [isMainPage, router]);

    if (!isMainPage) {
        return (
            <nav className="absolute top-0 z-50 flex h-15 w-full items-center border-b border-(--border) bg-(--bg-dark) px-14 max-tablet:px-4">
                <Link
                    href="/"
                    className="translate-x-2 text-2xl font-semibold text-(--text) transition-transform duration-100 hover:-translate-y-0.5"
                >
                    <h1>Xuan Tiep</h1>
                </Link>
            </nav>
        );
    }

    return (
        <nav className="z-50 flex w-60 shrink-0 flex-col gap-0.5 border-r border-(--border) bg-(--bg) px-2 py-3 select-none max-tablet:w-full max-tablet:border-r-0 max-tablet:border-b max-tablet:flex-row max-tablet:items-center max-tablet:py-2 max-phone:flex-wrap max-phone:px-1">
            <Link href="/dashboard" className="header_link mb-4 max-tablet:mb-0 max-phone:hidden">
                <Image src="/dashboardWhite.png" alt="" width={20} height={20} className="shrink-0" />
                <h1 className="font-semibold lowercase text-(--text) max-tablet-sm:hidden">xuan tiep</h1>
            </Link>
            <p className="label px-2 pb-1 max-tablet:hidden">pages</p>
            {tabs.map((tab) => (
                <Link
                    key={tab.href}
                    href={tab.href}
                    className={pathname === tab.href ? "header_link active" : "header_link"}
                >
                    {tab.label}
                </Link>
            ))}
            <ErrorMessage text={error} className="mt-auto px-2 pb-2 text-xs max-tablet:hidden" />
            <Link
                href="/help"
                className={`${pathname === "/help" ? "header_link active" : "header_link"} ${error ? "" : "mt-auto"} max-tablet:mt-0 max-tablet:ml-auto`}
            >
                help
            </Link>
            <button onClick={logOut} className="header_link hover:text-(--warning-text)!">
                log out
            </button>
        </nav>
    );
};

export default Header;
