import LoginView from "@/view/LoginView";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Login",
    description: "Login page for Xuan Tiep website",
};

export default function Page() {
    return <LoginView />;
}
