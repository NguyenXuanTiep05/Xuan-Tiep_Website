"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiClient } from "@/api/client";
import Emblem from "@/components/shared/Emblem";
import ErrorMessage from "@/components/shared/ErrorMessage";

const LoginForm = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [callbackUrl] = useState(() => {
        if (typeof document === "undefined") {
            return "/";
        }
        const match = document.cookie.match(/(?:^|; )callbackUrl=([^;]+)/);
        if (!match) {
            return "/";
        }
        const url = decodeURIComponent(match[1]);
        if (!url.startsWith("/") || url.startsWith("//") || url.startsWith("/\\")) {
            return "/";
        }
        return url;
    });
    const router = useRouter();

    const handleLogin = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setSubmitting(true);
        try {
            await apiClient.post("/auth/login", { username, password });
            document.cookie = "callbackUrl=; max-age=0; path=/";
            document.cookie = "handoff=1; path=/";

            const emblem = document.querySelector(".login-emblem")!;
            const rect = emblem.getBoundingClientRect();
            const x = window.innerWidth / 2 - rect.left - rect.width / 2;
            const y = window.innerHeight / 2 - 6 - rect.top - rect.height / 2;
            const scale = 144 / rect.width;
            const easing = getComputedStyle(document.documentElement).getPropertyValue("--ease-emphasized");
            emblem.animate(
                [{ transform: "none" }, { transform: `translate(${x}px, ${y}px) scale(${scale})` }],
                { duration: 700, delay: 250, easing, fill: "forwards" },
            );
            document.getElementById("login-form")?.classList.add("handoff");
            document.querySelectorAll(".panel-left, .panel-right").forEach((element) => {
                element.classList.add("slide");
            });
            setTimeout(() => {
                router.push(callbackUrl);
            }, 1000);
        } catch {
            setError("Invalid credentials");
            setSubmitting(false);
        }
    };

    return (
        <article
            id="login-form"
            className="z-10 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-fit border-4 border-double border-(--ornament) bg-(--bg) text-(--text) shadow-2xl shadow-black/60 max-[492px]:w-11/12"
        >
            <form onSubmit={handleLogin} className="flex flex-col gap-4 p-8 max-[492px]:p-6">
                <div className="mb-2 flex flex-col items-center text-center">
                    <Emblem className="login-emblem mb-4 size-14" />
                    <h1 className="font-display text-3xl font-medium tracking-tight">
                        Welcome<span className="max-[492px]:hidden"> back</span>
                    </h1>
                    <p className="mt-1 italic text-(--text-muted)">
                        Sign in to continue
                    </p>
                </div>
                <label className="flex flex-col gap-1.5">
                    <span className="label">Username</span>
                    <input
                        name="username"
                        type="text"
                        placeholder="Enter your username"
                        autoComplete="off"
                        className="input-primary"
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </label>
                <label className="flex flex-col gap-1.5">
                    <span className="label">Password</span>
                    <input
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                        autoComplete="off"
                        className="input-primary"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </label>
                <ErrorMessage text={error} />
                <button
                    type="submit"
                    id="login-btn"
                    className={`primary-btn btn mt-2 py-2 ${submitting ? "saving" : ""}`}
                    disabled={submitting}
                >
                    {submitting ? "Verifying..." : "Continue"}
                </button>
            </form>
        </article>
    );
};

export default LoginForm;
