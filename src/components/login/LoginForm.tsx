"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiClient } from "@/api/client";
import ErrorMessage from "@/components/shared/ErrorMessage";

const slidePanels = () => {
    document.querySelectorAll(".animate").forEach((element) => {
        element.classList.add("slide");
    });
};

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
            return "/dashboard";
        }
        const url = decodeURIComponent(match[1]);
        if (!url.startsWith("/") || url.startsWith("//") || url.startsWith("/\\")) {
            return "/dashboard";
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

            slidePanels();
            setTimeout(() => {
                router.push(callbackUrl);
            }, 900);
        } catch {
            setError("Invalid credentials");
            setSubmitting(false);
        }
    };

    return (
        <article
            id="login-form"
            className="animate z-10 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-fit border border-(--border) bg-(--bg) text-(--text) shadow-2xl max-[492px]:w-11/12"
        >
            <form onSubmit={handleLogin} className="flex flex-col gap-4 p-8 max-[492px]:p-6">
                <span className="flex size-10 items-center justify-center bg-(--text) font-semibold text-(--bg-dark)">
                    XT
                </span>
                <div className="mb-2">
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Welcome<span className="max-[492px]:hidden"> back</span>
                    </h1>
                    <p className="mt-1 text-(--text-muted)">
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
                    className="primary-btn btn mt-2 py-2"
                    disabled={submitting}
                >
                    {submitting ? "Verifying..." : "Continue"}
                </button>
            </form>
        </article>
    );
};

export default LoginForm;
