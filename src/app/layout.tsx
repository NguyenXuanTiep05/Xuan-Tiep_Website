import type { Metadata } from "next";
import "./global.css";

import { Geist } from "next/font/google";
import localFont from "next/font/local";

const geist = Geist({
    subsets: ["latin", "latin-ext"],
    display: "swap",
    variable: "--font-geist",
});

const jetbrainsMono = localFont({
    src: [
        { path: "../assets/fonts/JetBrainsMonoNerdFontPropo-Regular.woff2", weight: "400" },
        { path: "../assets/fonts/JetBrainsMonoNerdFontPropo-SemiBold.woff2", weight: "600" },
    ],
    display: "swap",
    variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
    title: "Xuan Tiep Website",
    icons: {
        icon: [
            {
                url: "/dashboardWhite.png",
                media: "(prefers-color-scheme: dark)",
            },
            {
                url: "/dashboardBlack.png",
                media: "(prefers-color-scheme: light)",
            },
        ],
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${geist.variable} ${jetbrainsMono.variable}`}>
            <body>{children}</body>
        </html>
    );
}
