"use client";
import { useRouter } from "next/navigation";
import { apiClient } from "@/api/client";

import { useEffect, useState } from "react";

const SidePanelAnimation = () => {
    const animations = document.querySelectorAll(".animate");
    if (animations.length > 0) {
        animations.forEach((element) => {
            element.classList.add("slide");
        });
    }
};

const LoginForm = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [callbackUrl, setCallbackUrl] = useState(() => {
        if (typeof document === "undefined") return "/"; // SSR guard
        const match = document.cookie.match(/(?:^|; )callbackUrl=([^;]+)/);
        if (!match) {
            return "/dashboard";
        }
        const url = decodeURIComponent(match[1]);
        if (!url.startsWith("/") || url.startsWith("//") || url.startsWith("/\\")) {
            return "/dashboard";
        }
        return url;
    });
    const router = useRouter();

    const [error, setError] = useState<string | null>(null);

    const handleLogin = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);

        try {
            setError("Verifying...");
            await apiClient.post("/auth/login", { username, password });
            document.cookie = "callbackUrl=; max-age=0; path=/";

            SidePanelAnimation();
            setTimeout(() => {
                router.push(callbackUrl);
            }, 900);
        } catch {
            setError("Invalid credentials");
        }
    };

    return (
        <article
            id="login-form"
            className="animate card z-10 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-fit bg-(--bg-dark) text-(--text) max-[492px]:w-11/12"
        >
            <h2 className="card-header">
                <span className="text-(--input-highlight)">{"\u{F0341}"}</span>
                login
            </h2>
            <form onSubmit={handleLogin} className="flex flex-col gap-4 px-5 pt-3 pb-5">
                <div className="mb-3">
                    <h1 className="text-xl font-semibold">
                        <span className="text-(--input-highlight)">{"\u276F"} </span>
                        welcome<span className="max-[492px]:hidden"> back</span>
                    </h1>
                    <p className="mt-1 text-(--text-muted)">
                        Sign in to continue
                    </p>
                </div>
                <label className="flex items-baseline gap-3">
                    <span className="w-20 shrink-0 text-(--text-muted)">username</span>
                    <input
                        name="username"
                        type="text"
                        placeholder="Enter your username"
                        autoComplete="off"
                        className="min-w-0 flex-1 input-primary"
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </label>
                <label className="flex items-baseline gap-3">
                    <span className="w-20 shrink-0 text-(--text-muted)">password</span>
                    <input
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                        autoComplete="off"
                        className="min-w-0 flex-1 input-primary"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </label>
                <div className="mt-3 flex items-center gap-4 max-[492px]:flex-col-reverse max-[492px]:items-stretch">
                    <p className="text-(--warning-text)">{error}</p>
                    <button
                        type="submit"
                        id="login-btn"
                        className="primary-btn btn ml-auto max-[492px]:ml-0"
                    >
                        log in {"\u23CE"}
                    </button>
                </div>
            </form>
        </article>
    );
};

export default LoginForm;
