import type { Metadata } from "next";
import "./global.css";

import localFont from "next/font/local";

const jetbrainsMono = localFont({
    src: [
        { path: "../assets/fonts/JetBrainsMonoNerdFontPropo-Regular.woff2", weight: "400" },
        { path: "../assets/fonts/JetBrainsMonoNerdFontPropo-SemiBold.woff2", weight: "600" },
    ],
    display: "swap",
    variable: "--font-jetbrains-mono",
});

const bodoni = localFont({
    src: "../assets/fonts/BodoniModa-Variable.woff2",
    weight: "400 700",
    display: "swap",
    variable: "--font-bodoni",
});

const garamond = localFont({
    src: [
        { path: "../assets/fonts/EBGaramond-Variable.woff2", weight: "400 800", style: "normal" },
        { path: "../assets/fonts/EBGaramond-Italic-Variable.woff2", weight: "400 800", style: "italic" },
    ],
    display: "swap",
    variable: "--font-garamond",
});

export const metadata: Metadata = {
    title: { default: "Xuan Tiep", template: "%s · Xuan Tiep" },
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
        <html lang="en" className={`${jetbrainsMono.variable} ${bodoni.variable} ${garamond.variable}`}>
            <body>{children}</body>
        </html>
    );
}
