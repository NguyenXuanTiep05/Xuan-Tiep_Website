"use client";

import { CSSProperties, useEffect, useEffectEvent, useState } from "react";
import { flushSync } from "react-dom";
import "@/assets/Clock.css";
import Escapement from "@/components/shared/Escapement";
import MoonPhase from "@/components/shared/MoonPhase";
import { round } from "@/lib/format";
import { skipShortcut } from "@/lib/shortcuts";

const numerals = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];

const layers = [
    { fill: "url(#clock-brass-dark)", stroke: "var(--input-highlight)" },
    { fill: "url(#clock-brass)", stroke: "var(--glint)" },
];

const embers = [
    { dash: "7 93", offset: 0, duration: 4.3, delay: -1.2 },
    { dash: "5 95", offset: -18, duration: 5.9, delay: -3.4 },
    { dash: "9 91", offset: -35, duration: 3.7, delay: -0.4 },
    { dash: "4 96", offset: -52, duration: 6.7, delay: -5.1 },
    { dash: "6 94", offset: -68, duration: 4.9, delay: -2.2 },
    { dash: "8 92", offset: -84, duration: 5.3, delay: -4 },
];

const shadows = [
    { id: "clock-shadow", dx: 0.9, dy: 1.7, blur: 2, opacity: 1 },
    { id: "clock-press", dx: 0.2, dy: 0.35, blur: 0.12, opacity: 0.7 },
];

const hourHand =
    "M49.3 56 L50.7 56 L50.45 35 L51.9 31.5 L50.35 28 L50.2 26.5 L50 23.5 L49.8 26.5 L49.65 28 L48.1 31.5 L49.55 35 Z M50 33.6 L50.85 31.5 L50 29.4 L49.15 31.5 Z";

const minuteHand =
    "M49.35 58 L50.65 58 L50.4 22 L51.3 19.5 L50.25 17 L50.12 10 L50 6.5 L49.88 10 L49.75 17 L48.7 19.5 L49.6 22 Z M50 21.1 L50.5 19.5 L50 17.9 L49.5 19.5 Z";

const gears = [
    { teeth: 64, size: 0.4167, spokes: 6, x: 37.17, y: 66.42, phase: 309.69, speed: -0.05625, layer: 0 },
    { teeth: 30, size: 0.35, spokes: 0, x: 37.17, y: 66.42, phase: 0, speed: -0.05625, layer: 1 },
    { teeth: 60, size: 0.2652, spokes: 6, x: 58.72, y: 49.24, phase: 177.5, speed: -0.6, layer: 0 },
    { teeth: 32, size: 0.45, spokes: 4, x: 50, y: 50, phase: 0, speed: 1 / 120, layer: 0 },
    { teeth: 30, size: 0.45, spokes: 5, x: 52.33, y: 58.69, phase: 250, speed: -1 / 30, layer: 0 },
    { teeth: 36, size: 0.4167, spokes: 4, x: 50, y: 50, phase: 0, speed: 0.1, layer: 1 },
    { teeth: 12, size: 0.7, spokes: 4, x: 50, y: 50, phase: 0, speed: 6, layer: 0 },
    { teeth: 10, size: 0.45, spokes: 3, x: 50, y: 50, phase: 0, speed: 0.1, layer: 1 },
    { teeth: 8, size: 0.45, spokes: 0, x: 52.33, y: 58.69, phase: 262.5, speed: -1 / 30, layer: 1 },
    { teeth: 6, size: 0.2652, spokes: 0, x: 50, y: 50, phase: 0, speed: 6, layer: 1 },
    { teeth: 6, size: 0.4167, spokes: 0, x: 58.72, y: 49.24, phase: 175, speed: -0.6, layer: 1 },
    { teeth: 8, size: 0.7, spokes: 3, x: 53.29, y: 43.82, phase: 137.5, speed: -9, layer: 1 },
];

const tear =
    "M58 20.1 L58.8 19.9 L59.7 20.5 L60.7 20.7 L61.7 21 L62.6 21.3 L63.5 21.5 L64.1 22.4 L64.9 22.9 L65.5 23.7 L65.9 24.6 L66.3 25.4 L66.5 26.3 L66.9 27.3 L66.5 28.3 L66.7 29.3 L66 30.2 L66 31.1 L65.4 31.9 L64.8 32.7 L64.1 33.4 L63.6 34.2 L63.6 35.1 L63.4 36.1 L63.4 37.1 L64.2 37.7 L64.9 38.4 L65.2 39.4 L66 39.9 L67 40.3 L67.1 41.2 L67.5 42 L67.7 42.9 L67.8 43.8 L68.4 44.5 L68.9 45.3 L69.5 46.1 L69.3 47 L69.3 47.8 L69.3 48.8 L69.4 49.8 L69.2 50.8 L68.6 51.7 L68.4 52.7 L67.5 53.3 L67 54 L66.2 54.5 L65.6 55.2 L64.9 55.7 L63.9 55.9 L63.1 56.3 L62.4 56.9 L61.6 57.3 L60.8 57.5 L59.9 57.5 L59.2 57.9 L58.4 58.3 L57.5 58.2 L56.6 58.2 L55.7 58.1 L55 58.9 L54.2 59.5 L53.3 59.9 L52.6 60.3 L51.6 60.3 L50.7 60.8 L49.8 61.3 L49.4 62 L48.8 62.6 L48.4 63.4 L47.8 64.1 L47.5 65 L46.7 65.6 L46.1 66.3 L45.3 66.9 L45 67.7 L44.6 68.5 L43.8 69 L43.4 69.9 L42.5 70.3 L41.8 70.9 L41.4 71.6 L40.7 72.1 L40 72.4 L39.2 72.8 L38.3 73.1 L37.5 73.6 L36.5 73.6 L35.6 73.3 L34.7 73.3 L33.9 72.7 L33.2 72.4 L32.3 72.5 L31.5 72 L30.8 71.5 L29.8 71.2 L29.3 70.4 L28.3 70 L27.9 69.2 L27.6 68.5 L27.4 67.6 L27.4 66.7 L27.1 65.8 L27.5 64.8 L27.2 63.8 L27.2 62.9 L27.6 62.1 L28.2 61.4 L28.8 60.7 L29.1 59.7 L30 59.2 L30.5 58.2 L31.4 57.7 L32 57 L32.6 56.2 L33.6 55.9 L34.6 55.8 L35.7 55.7 L36.4 55.1 L37.1 54.4 L37.9 53.8 L38 52.8 L37.7 51.7 L38.5 50.9 L38.9 49.9 L38.4 48.8 L38.6 47.9 L39 47 L39.4 46.1 L39.6 45.2 L40.3 44.5 L40.6 43.5 L41.2 42.8 L41.6 41.9 L42.5 41.5 L43.1 40.9 L43.8 40.3 L44.5 39.8 L45.3 39.5 L46.1 39.1 L46.6 38.3 L47.2 37.7 L48 37.1 L48.7 36.6 L49.6 36.1 L50.1 35.1 L51 34.6 L51.5 33.8 L52.1 33 L52.5 32.3 L52.8 31.5 L53.1 30.7 L53.3 29.8 L53.5 28.9 L53.8 28.1 L54 27.3 L53.8 26.4 L54.2 25.5 L54.6 24.6 L54.6 23.6 L55.1 22.9 L55.1 22 L55.5 21.5 L56.1 20.7 L57 20.6Z M46.5 31.5 L46.1 31.8 L45.6 32.2 L45.2 32.6 L44.7 32.9 L44 32.6 L43.4 32.3 L43.4 31.5 L44 31 L44.3 30.6 L44.8 30.7 L45.1 30.6 L45.7 30.5 L46.4 30.8Z M34.8 46.5 L34.8 46.9 L34.7 47.1 L34.6 47.5 L34.2 47.2 L33.6 47.4 L33.4 46.9 L33.6 46.6 L33.8 46.3 L33.9 45.8 L34.1 45.7 L34.4 45.8 L34.5 46.2 L35 46.2Z M69.7 61.5 L69.7 62.1 L69.4 62.7 L68.8 62.7 L68.3 62.4 L67.9 62.1 L67.3 62.1 L66.9 61.5 L67.4 61 L67.7 60.7 L68.3 60.6 L68.9 60.3 L69.3 60.5 L69.2 60.9Z";

const roughTear =
    "M58.4 20.2 L58.6 20.2 L58.9 20 L59.2 19.9 L59.4 19.9 L59.2 20 L59.3 20.1 L59.6 20.2 L59.8 20.3 L60.1 20.5 L60.4 20.6 L60.7 20.6 L61 20.9 L61.4 20.7 L61.6 20.9 L61.5 21.2 L61.8 21.2 L62.3 20.9 L62.4 21.1 L62.3 21.5 L62.6 21.5 L63.1 21.5 L63.3 21.4 L63.5 21.5 L63.9 21.5 L64.2 21.6 L64.5 21.8 L64.8 22.2 L64.7 22.6 L64.8 22.8 L65 23 L65.2 23.1 L65.2 23.2 L65.2 23.3 L65.3 23.6 L65.4 23.9 L65.5 24 L65.6 24.2 L65.7 24.6 L65.8 24.8 L65.8 24.9 L65.9 25.1 L66 25.2 L66.1 25.4 L66.1 25.6 L66.1 25.8 L66.2 26 L66.2 26.1 L66.3 26.3 L66.6 27 L66.7 27.1 L66.7 27.3 L66.4 27.6 L66.3 27.8 L66.2 27.9 L66.2 28.1 L66.3 28.3 L66.8 28.7 L66.7 29 L66.7 29.2 L66.7 29.4 L66.6 29.5 L66.4 29.8 L66.1 30.2 L66 30.3 L66 30.5 L66 30.7 L65.9 31 L65.9 31.2 L65.8 31.4 L65.6 31.5 L65.4 31.8 L65.4 32.1 L65.4 32.4 L65.4 32.6 L65.1 32.8 L65 33 L65 32.9 L64.9 32.8 L64.7 32.8 L64.3 33 L63.9 33.5 L63.7 33.8 L63.6 34.1 L63.5 34.3 L63.5 34.4 L63.5 34.5 L63.5 34.6 L63.6 34.8 L63.6 35.1 L63.5 35.9 L63.7 36.1 L63.1 36.4 L63.1 36.6 L63.3 36.9 L63.4 37.1 L63.4 37.2 L63.6 37.3 L64 37.4 L64.2 37.7 L64.3 37.8 L64.3 37.9 L64.4 38.1 L64.6 38.4 L64.5 38.7 L64.4 38.8 L64.5 39 L64.6 39.3 L64.9 39.6 L65.4 39.6 L65.7 39.5 L66 39.5 L66.2 39.5 L66.6 39.6 L66.9 39.9 L67.1 40 L67.2 40.5 L67.3 40.9 L67.4 41 L67.2 41 L67 41.3 L66.9 41.6 L67 41.8 L67 41.9 L67.1 42.1 L67.2 42.2 L67.5 42.5 L67.6 42.6 L67.7 42.9 L67.7 43.2 L67.7 43.4 L67.8 43.6 L67.8 43.8 L67.6 43.8 L67.8 44 L68.2 44.1 L68.4 44.2 L68.4 44.5 L68.7 44.9 L68.9 45.5 L69.1 45.8 L69.2 45.9 L69.4 45.9 L69.7 45.9 L69.9 46.1 L69.8 46.3 L69.9 46.6 L69.6 47 L69.5 47.3 L69.4 47.4 L69.4 47.5 L69.3 47.6 L69.3 47.7 L69.2 47.9 L69.1 48.1 L69.1 48.4 L69.2 48.6 L69.5 49.2 L69.3 49.6 L69.3 50 L69.2 50.3 L69.2 50.4 L69.2 50.6 L69.2 50.7 L69 51 L68.8 51.4 L68.7 51.5 L68.6 51.7 L68.8 52.2 L68.4 52.8 L68.3 53 L68.2 53.1 L68 53.1 L67.8 53.1 L67.7 53.2 L67.5 53.4 L67.4 53.5 L67.1 53.7 L66.8 54.1 L66.7 54.2 L66.5 54.3 L66.3 54.4 L66.2 54.5 L66 54.7 L65.8 54.9 L65.7 55 L65.5 55.1 L65.4 55.4 L65.3 55.7 L64.7 55.9 L64.5 55.7 L64.2 55.7 L64 55.7 L63.8 55.8 L63.5 55.9 L63.3 56 L63.1 56.1 L63 56.2 L62.8 56.4 L62.6 56.5 L62.5 56.6 L62.3 56.9 L62 57.2 L61.9 57.2 L61.8 57.1 L61.5 57.3 L61.4 57.4 L61.2 57.5 L61 57.6 L60.8 57.5 L60.1 57.6 L59.9 57.6 L59.7 57.5 L59.6 57.6 L59.4 57.6 L59.3 57.7 L59 57.8 L59 58.1 L58.8 58.2 L58.4 58.3 L58.1 58.2 L57.8 58.1 L57.6 58.1 L57.5 58 L57.3 58.1 L57.2 58.1 L56.9 58.3 L56.8 58.3 L56.6 58.2 L56.5 58.3 L56.4 58.4 L56.1 58.4 L55.1 58 L55 58.2 L54.8 58.5 L54.8 58.7 L54.6 59 L54.6 59.2 L54.4 59.3 L54.3 59.3 L54.1 59.4 L54 59.5 L53.6 59.7 L53.1 60 L52.9 60.1 L52.7 60.1 L52.4 60.3 L52.1 60.3 L52.2 60.1 L52 60.1 L51.8 60.1 L51.7 60.2 L51.6 60.4 L50.9 60.7 L50.7 60.8 L50.5 60.9 L50.1 61.1 L49.8 61.2 L49.7 61.3 L49.6 61.5 L49.6 61.8 L49.6 62 L49.3 62.2 L49.2 62.4 L48.6 62.7 L48.4 63.1 L48.3 63.5 L48.2 63.7 L48.1 63.9 L48 63.9 L47.9 64 L47.7 64 L47.7 64.2 L47.8 64.6 L47.8 64.7 L47.7 64.9 L47.7 65 L47.5 65 L47.4 65.1 L47.2 65.2 L46.9 65.5 L46.7 65.7 L46.4 65.9 L46.3 66.1 L46.1 66.2 L45.9 66.2 L45.8 66.3 L45.6 66.5 L45.5 66.7 L45.4 67.1 L45.3 67.3 L45.3 67.5 L45.2 67.9 L45.1 68.1 L44.9 68.2 L44.8 68.6 L44.6 68.7 L44.2 68.9 L43.8 68.9 L43.6 69.1 L43.7 69.4 L43.6 69.5 L43.4 69.6 L43.3 69.7 L43.1 69.7 L42.9 69.8 L42.8 69.9 L42.6 70.1 L42.4 70.2 L42.2 70.4 L42 70.6 L41.8 70.7 L41.7 70.8 L41.5 71.4 L41.4 71.6 L41.1 71.6 L40.9 71.7 L40.8 71.6 L40.4 71.7 L40.2 71.8 L40 72 L39.9 72.3 L39.7 72.6 L39.5 72.6 L39.3 72.7 L39 73.1 L38.8 73.3 L38.6 73.4 L38.4 73.3 L38.1 73.3 L37.8 73.3 L37.7 73.5 L37.5 73.6 L37.2 73.6 L37 73.6 L36.4 73.5 L36.2 73.5 L36.1 73.4 L35.9 73.3 L35.7 73.2 L35.3 73 L35.2 73 L35.1 73.1 L35 73.1 L34.7 73.1 L34.6 72.8 L34.2 72.7 L33.9 72.7 L33.6 72.5 L33.2 72.3 L33.1 72.1 L32.9 72 L32.8 72 L32.7 72.1 L32.4 72.1 L32.2 72.1 L32.2 72 L32.1 71.8 L31.8 71.8 L31.5 71.8 L31 71.8 L30.5 71.8 L30.3 71.8 L30.2 71.7 L30.2 71.4 L30 71.3 L29.7 71.4 L29.6 71.2 L29.5 70.8 L29.6 70.6 L29.4 70.5 L29.3 70.3 L29.3 70 L28.9 69.9 L28.6 69.8 L28.5 69.7 L28.4 69.5 L28.4 69.3 L28.2 69.1 L27.8 68.7 L27.7 68.6 L27.7 68.4 L27.7 68.3 L27.6 68.1 L27.5 68 L27.3 67.7 L27.5 67.3 L27.5 67.1 L27.6 67 L27.6 66.9 L27.5 66.7 L27.3 66.4 L27.1 66.2 L27 65.9 L27.2 65.4 L27.2 65.1 L27.2 64.8 L27.5 64.5 L27.4 64.4 L27.3 64.2 L27.3 63.9 L27.2 63.8 L27.2 63.7 L27.2 63.5 L27.3 63.4 L27.3 63.1 L27.4 62.7 L27.4 62.6 L27.6 62.3 L27.7 62.1 L27.9 61.9 L28 61.7 L28.1 61.5 L28.2 61.4 L28.4 61.4 L28.5 61.2 L28.5 60.6 L28.5 60.4 L28.7 59.9 L28.9 59.8 L29 59.7 L29.1 59.6 L29.4 59.6 L29.6 59.5 L29.7 59.3 L30 59.2 L30.1 59 L30.5 58.8 L30.8 58.7 L30.9 58.5 L31 58.4 L31.2 58.2 L31.4 57.9 L31.5 57.8 L31.6 57.5 L31.6 57.3 L31.7 57.2 L31.8 56.8 L31.9 56.6 L32.3 56.5 L32.4 56.4 L32.6 56.2 L32.9 56.2 L33 56.2 L33.2 56.1 L33.4 56.1 L33.9 55.8 L34 55.7 L34.1 55.7 L34.4 55.7 L34.6 55.6 L34.8 55.5 L35.4 55.7 L35.7 55.7 L36 55.7 L36.3 55.5 L36.5 55.2 L36.6 55.1 L36.8 55.1 L37.1 54.9 L37.2 54.7 L37.5 54.6 L37.7 54.5 L37.8 54.3 L37.9 54.2 L38 54 L37.9 53.6 L37.7 53.1 L37.7 52.8 L37.7 52.6 L37.4 52.3 L37.5 52.1 L37.6 52 L37.7 51.9 L37.7 51.7 L37.8 51.7 L37.9 51.5 L38.1 51.3 L38.3 51.1 L38.6 50.9 L38.8 50.7 L39.1 50.5 L39.2 50.3 L39.2 50.1 L38.9 49.8 L38.7 49.4 L38.6 49.2 L38.4 48.8 L38.3 48.5 L38.4 48.2 L38.4 48.1 L38.5 47.9 L38.5 47.8 L38.7 47.6 L38.8 47.4 L38.9 47.3 L39.1 47.1 L39.4 46.9 L39.5 46.8 L39.5 46.7 L39.6 46.4 L39.6 46.3 L39.6 46 L39.6 45.4 L39.8 45 L39.8 44.8 L40 44.7 L40.2 44.5 L40.2 44.3 L40.3 44.1 L40.6 43.8 L40.6 43.6 L40.7 43.5 L41 43.2 L41.2 43.1 L41.5 42.9 L41.7 42.7 L41.8 42.6 L41.8 42.4 L41.9 42.2 L41.9 42 L42 41.8 L42.4 41.4 L42.6 41.2 L42.7 41.1 L42.8 41.1 L43.1 41.1 L43.3 41 L43.4 40.8 L43.7 40.7 L43.8 40.3 L44.1 39.8 L44.3 39.6 L44.6 39.4 L44.9 39.4 L45 39.4 L45.3 39.4 L45.5 39.4 L45.7 39.4 L46 39.4 L46.4 39.2 L46.6 39 L46.8 38.5 L46.9 38.3 L46.9 38.1 L47.1 38.1 L47.2 38 L47.2 37.7 L47.2 37.2 L47.4 37.2 L47.8 37.1 L47.9 37.1 L48.1 37.2 L48.3 37.1 L48.6 36.8 L48.7 36.6 L48.8 36.4 L49 36.2 L49.2 36.1 L50.1 36 L50.3 35.8 L50.3 35.3 L50.2 34.9 L50.3 34.7 L50.6 34.6 L50.8 34.5 L50.9 34.5 L51 34.3 L51.2 34 L51.3 33.8 L51.4 33.7 L51.6 33.6 L51.6 33.5 L51.8 33.3 L52 33.2 L52.2 32.9 L52.4 32.7 L52.4 32.4 L52.4 32.2 L52.5 32 L52.7 31.7 L52.9 31.4 L53.1 31.2 L53.2 30.8 L53.2 30.6 L53.2 30.4 L53.1 30.2 L53.1 30 L53.1 29.6 L53.2 29.4 L53.2 29.2 L53.1 29.1 L53.5 28.8 L53.6 28.6 L53.8 28 L53.8 27.7 L53.8 27.5 L53.8 27.2 L53.9 26.8 L53.9 26.5 L54 26.4 L54 26.3 L54.1 26.1 L54.1 25.9 L54.2 25.7 L54.3 25.5 L54.4 25.3 L54.4 25.1 L54.5 24.8 L54.8 24.2 L54.9 23.9 L54.9 23.6 L54.8 23.4 L54.8 23.3 L54.7 23.2 L54.8 23 L55.1 22.7 L55.1 22.6 L55.1 22.4 L55.1 22.2 L55.2 22 L55.3 21.9 L55.4 21.7 L55.5 21.5 L55.7 21.3 L55.8 21.1 L56.1 20.8 L56.3 20.7 L56.6 20.9 L56.8 20.9 L56.9 20.9 L57.1 20.8 L57.5 20.7 L57.8 20.5 L58.1 20.3Z M46.2 31.5 L46.1 31.7 L46 31.8 L45.8 31.9 L45.7 32 L45.5 32 L45.3 32.2 L45.1 32.3 L44.9 32.5 L44.7 32.7 L44.4 32.8 L44.2 32.7 L43.9 32.5 L43.8 32.4 L43.6 32.4 L43.3 32.4 L43.4 32.1 L43.5 31.9 L43.4 31.6 L43.7 31.1 L43.9 31 L44.4 30.9 L44.5 30.8 L44.9 30.7 L45.1 30.7 L45.1 30.9 L45.3 31 L45.5 31 L45.7 31 L45.9 31.1 L46 31 L46 31.1 L46.1 31.4Z M34.9 46.6 L34.9 46.7 L34.9 46.9 L34.8 47 L34.9 47.2 L34.9 47.3 L34.5 47.1 L34.4 46.9 L34.1 47 L33.9 47.3 L33.7 47.3 L33.6 47.2 L33.4 46.7 L33.5 46.3 L33.6 46.2 L33.7 46.1 L33.8 45.9 L33.9 45.9 L34.2 45.9 L34.2 46 L34.3 46.2 L34.5 46.2 L35.1 46.4Z M69.9 61.3 L69.8 62 L69.8 62.2 L69.5 62.4 L69.4 62.5 L69.3 62.6 L69 62.5 L68.7 62.3 L68.5 62.1 L68.3 62.1 L68.2 62 L68 61.9 L67.8 61.9 L67.6 62 L67.4 61.7 L67.1 61.6 L67 61.5 L67.1 61.4 L67.1 61.3 L67.2 61.1 L67.4 61 L67.5 61 L67.7 60.9 L68 60.9 L68.2 60.7 L68.4 60.6 L68.9 60.4 L69.1 60.4 L69.4 60.5 L69.3 60.7 L69.3 60.9 L69.5 61 L69.6 61.1Z";

const drawGear = (gear: (typeof gears)[number], index: number) => {
    const step = (2 * Math.PI) / gear.teeth;
    const radius = (gear.teeth * gear.size) / 2;
    const root = radius - 0.65 * gear.size;
    const tip = radius + 0.55 * gear.size;
    const hole = round(root - 1.4 * gear.size);
    const layer = layers[gear.layer];
    const point = (distance: number, angle: number) => {
        return `${round(distance * Math.cos(angle))} ${round(distance * Math.sin(angle))}`;
    };
    let outline = "";
    for (let i = 0; i < gear.teeth; i++) {
        const angle = i * step;
        outline += `${i === 0 ? "M" : "L"} ${point(root, angle - 0.25 * step)} `;
        outline += `L ${point(tip, angle - 0.15 * step)} L ${point(tip, angle + 0.15 * step)} `;
        outline += `L ${point(root, angle + 0.25 * step)} `;
    }
    outline += `Z M ${hole} 0 A ${hole} ${hole} 0 1 0 ${-hole} 0 A ${hole} ${hole} 0 1 0 ${hole} 0 Z`;
    return (
        <g key={index} transform={`translate(${gear.x} ${gear.y}) rotate(${gear.phase})`}>
            <g
                className="clock-wheel"
                fill={layer.fill}
                stroke={layer.stroke}
                strokeWidth={0.3}
                style={{
                    transform: `rotate(calc(var(--tick) * ${gear.speed}deg))`,
                }}
            >
                {Array.from({ length: gear.spokes }, (_, i) => (
                    <line
                        key={i}
                        x1={0}
                        y1={0}
                        x2={hole + 0.3}
                        y2={0}
                        stroke={layer.fill}
                        strokeWidth={radius / 8}
                        transform={`rotate(${(i * 360) / gear.spokes})`}
                    />
                ))}
                <path d={outline} fillRule="evenodd" />
                <circle r={radius / 5 + 0.6} />
                <circle r={0.6} fill="url(#clock-ruby)" stroke="none" />
                <circle r={0.17} fill="var(--velvet-dark)" stroke="none" />
            </g>
        </g>
    );
};

const back = (
    <>
        <defs>
            <mask id="clock-window" maskUnits="userSpaceOnUse" x={0} y={0} width={100} height={100}>
                <rect width={100} height={100} fill="white" />
                <path d={tear} fill="black" filter="url(#clock-rough)" />
            </mask>
            <mask id="clock-hole" maskUnits="userSpaceOnUse" x={0} y={0} width={100} height={100}>
                <path d={tear} fill="white" filter="url(#clock-rough)" />
            </mask>
            <filter id="clock-rough" filterUnits="userSpaceOnUse" x={0} y={0} width={100} height={100}>
                <feTurbulence type="fractalNoise" baseFrequency={0.5} numOctaves={3} seed={4} />
                <feDisplacementMap in="SourceGraphic" scale={1.8} xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <filter id="clock-burn" filterUnits="userSpaceOnUse" x={0} y={0} width={100} height={100}>
                <feGaussianBlur stdDeviation={1.2} />
            </filter>
            <filter id="clock-scorch" filterUnits="userSpaceOnUse" x={0} y={0} width={100} height={100}>
                <feTurbulence type="fractalNoise" baseFrequency={0.09} numOctaves={3} seed={11} result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale={7} xChannelSelector="R" yChannelSelector="G" result="spread" />
                <feGaussianBlur in="spread" stdDeviation={1.8} result="soft" />
                <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 3.2 0 -1.1" result="patches" />
                <feComposite in="soft" in2="patches" operator="in" />
            </filter>
            {shadows.map((shadow) => (
                <filter key={shadow.id} id={shadow.id} filterUnits="userSpaceOnUse" x={0} y={0} width={100} height={100}>
                    <feOffset in="SourceAlpha" dx={shadow.dx} dy={shadow.dy} />
                    <feGaussianBlur stdDeviation={shadow.blur} />
                    <feComponentTransfer>
                        <feFuncA type="linear" slope={shadow.opacity} />
                    </feComponentTransfer>
                </filter>
            ))}
            <clipPath id="clock-face">
                <circle cx={50} cy={50} r={48.6} />
            </clipPath>
            <clipPath id="clock-hand-shade" clipPathUnits="userSpaceOnUse">
                <rect x={50} width={50} height={100} />
            </clipPath>
            <radialGradient id="clock-dial" cx={0.42} cy={0.38} r={0.65}>
                <stop offset={0} stopColor="var(--bg-hover)" />
                <stop offset={0.55} stopColor="var(--bg-light)" />
                <stop offset={1} stopColor="var(--bg)" />
            </radialGradient>
            <radialGradient id="clock-cavity" cx={0.5} cy={0.5} r={0.5}>
                <stop offset={0.2} stopColor="black" stopOpacity={0} />
                <stop offset={1} stopColor="black" stopOpacity={0.8} />
            </radialGradient>
            <radialGradient id="clock-plate" cx={0.45} cy={0.42} r={0.6}>
                <stop offset={0} stopColor="var(--highlight)" />
                <stop offset={0.6} stopColor="var(--bg-light)" />
                <stop offset={1} stopColor="var(--bg-dark)" />
            </radialGradient>
            <linearGradient id="clock-brass" gradientUnits="userSpaceOnUse" x1={-8} y1={-8} x2={8} y2={8}>
                <stop offset={0} stopColor="var(--glint)" />
                <stop offset={0.5} stopColor="var(--ornament)" />
                <stop offset={1} stopColor="var(--input-highlight)" />
            </linearGradient>
            <linearGradient id="clock-brass-dark" gradientUnits="userSpaceOnUse" x1={-8} y1={-8} x2={8} y2={8}>
                <stop offset={0} stopColor="var(--input-highlight)" />
                <stop offset={0.5} stopColor="var(--highlight)" />
                <stop offset={1} stopColor="var(--ornament)" />
            </linearGradient>
            <linearGradient id="clock-steel" gradientUnits="userSpaceOnUse" x1={-8} y1={-8} x2={8} y2={8}>
                <stop offset={0} stopColor="var(--steel)" />
                <stop offset={0.55} stopColor="var(--steel-dark)" />
                <stop offset={1} stopColor="var(--steel)" />
            </linearGradient>
            <linearGradient id="clock-gilt" x1={0} y1={0} x2={0} y2={1}>
                <stop offset={0} stopColor="var(--glint)" />
                <stop offset={1} stopColor="var(--ornament)" />
            </linearGradient>
            <radialGradient id="clock-coals" cx={0.5} cy={0.5} r={0.5}>
                <stop offset={0} stopColor="var(--ember)" stopOpacity={0.25} />
                <stop offset={0.6} stopColor="var(--ember)" stopOpacity={0.08} />
                <stop offset={1} stopColor="var(--ember)" stopOpacity={0} />
            </radialGradient>
            <radialGradient id="clock-ruby" cx={0.35} cy={0.35} r={0.8}>
                <stop offset={0} stopColor="var(--warning-text)" />
                <stop offset={0.6} stopColor="var(--ruby)" />
                <stop offset={1} stopColor="var(--velvet-dark)" />
            </radialGradient>
        </defs>
        <circle cx={50} cy={50} r={49} fill="var(--bg-dark)" stroke="var(--input-highlight)" strokeWidth={0.8} />
        <circle cx={50} cy={50} r={44} fill="url(#clock-plate)" />
    </>
);

const gearTrain = (
    <>
        {gears.map(drawGear)}
        <g transform="translate(53.29 43.82) rotate(28) scale(0.55) translate(0 -13)">
            <Escapement />
        </g>
    </>
);

const dial = (
    <>
        <use href="#clock-sheet" filter="url(#clock-shadow)" />
        <g id="clock-sheet">
            <g mask="url(#clock-window)">
                <circle cx={50} cy={50} r={48.6} fill="url(#clock-dial)" />
                <circle cx={50} cy={50} r={45.8} fill="none" stroke="var(--bg)" strokeWidth={5.6} opacity={0.6} />
                <g clipPath="url(#clock-face)">
                    <circle
                        cx={50.6}
                        cy={51}
                        r={48.6}
                        fill="none"
                        stroke="black"
                        strokeWidth={3}
                        opacity={0.55}
                        filter="url(#clock-burn)"
                    />
                </g>
                {[43, 48.2].map((radius) => (
                    <g key={radius} fill="none" strokeWidth={0.3}>
                        <circle cx={50} cy={50.25} r={radius} stroke="var(--highlight)" />
                        <circle cx={50} cy={50} r={radius} stroke="var(--bg-dark)" />
                    </g>
                ))}
                <path d={tear} fill="none" stroke="var(--scorch)" strokeWidth={16} opacity={0.85} filter="url(#clock-scorch)" />
                <path d={tear} fill="none" stroke="var(--scorch)" strokeWidth={5} opacity={0.9} filter="url(#clock-burn)" />
                <path d={tear} fill="none" stroke="var(--char)" strokeWidth={4.6} opacity={0.6} filter="url(#clock-rough)" />
                <path d={tear} fill="none" stroke="var(--char)" strokeWidth={2.6} filter="url(#clock-rough)" />
                <path d={tear} fill="none" stroke="var(--ember)" strokeWidth={0.4} opacity={0.7} filter="url(#clock-rough)" />
            </g>
        </g>
        <g mask="url(#clock-hole)">
            <path
                d={tear}
                fill="none"
                stroke="var(--char)"
                strokeWidth={3}
                opacity={0.9}
                transform="translate(0.7 1.1)"
                filter="url(#clock-rough)"
            />
            <path
                d={tear}
                fill="none"
                stroke="var(--ember)"
                strokeWidth={0.35}
                opacity={0.55}
                transform="translate(1.6 2.4)"
                filter="url(#clock-rough)"
            />
        </g>
        <circle cx={50} cy={50} r={47} fill="none" stroke="var(--ornament)" strokeWidth={0.4} />
        <use href="#clock-numerals" filter="url(#clock-press)" />
        <g id="clock-numerals">
            {Array.from({ length: 60 }, (_, i) => {
                const isHour = i % 5 === 0;
                return (
                    <line
                        key={i}
                        x1={50}
                        y1={5}
                        x2={50}
                        y2={isHour ? 9 : 7}
                        stroke={isHour ? "var(--input-highlight)" : "var(--text-muted)"}
                        strokeWidth={isHour ? 1 : 0.4}
                        transform={`rotate(${i * 6} 50 50)`}
                    />
                );
            })}
            <g
                className="font-display"
                fill="var(--text)"
                fontSize={10.5}
                fontWeight={600}
                letterSpacing={-0.4}
                textAnchor="middle"
                dominantBaseline="central"
            >
                {numerals.map((numeral, i) => (
                    <text key={numeral} transform={`rotate(${i * 30} 50 50) translate(50 15) scale(0.42 1)`}>
                        {numeral}
                    </text>
                ))}
            </g>
        </g>
    </>
);

const forward = (prev: number, next: number) => {
    const delta = (((next - prev) % 43200) + 43200) % 43200;
    return prev + delta;
};

const Clock = ({
    containerClassName = "",
    svgClassName = "",
    dTimeClassName = "",
    clockSize = "80%",
    showFocus = true,
}: {
    containerClassName?: string;
    svgClassName?: string;
    dTimeClassName?: string;
    clockSize?: string;
    showFocus?: boolean;
}) => {
    const [focus, setFocus] = useState(false);
    const [timeVisible, setTimeVisible] = useState(true);
    const [isLoaded, setIsLoaded] = useState(false);
    const [time, setTime] = useState(new Date());
    const [ticks, setTicks] = useState(0);
    const [start, setStart] = useState(0);
    const [focusStart, setFocusStart] = useState(0);

    const focusMode = (next: boolean) => {
        const update = () => {
            flushSync(() => {
                setFocus(next);
                setTimeVisible(!next);
                setFocusStart(time.getTime());
            });
        };
        if (!("startViewTransition" in document)) {
            update();
            return;
        }
        document.startViewTransition(update);
    };

    const handleKey = useEffectEvent((e: KeyboardEvent) => {
        if (skipShortcut(e)) {
            return;
        }
        if (e.key.toLowerCase() === "f") {
            focusMode(!focus);
        }
        if (e.key === "Escape" && focus) {
            focusMode(false);
        }
    });

    useEffect(() => {
        if (!showFocus) {
            return;
        }
        window.addEventListener("keydown", handleKey);
        return () => {
            window.removeEventListener("keydown", handleKey);
        };
    }, [showFocus]);

    const seconds = Math.floor((time.getTime() - focusStart) / 1000);
    const hours = Math.floor(seconds / 3600);
    const minutesAndSeconds = `${String(Math.floor((seconds % 3600) / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
    const focusTime = hours > 0 ? `${hours}:${minutesAndSeconds}` : minutesAndSeconds;

    useEffect(() => {
        if (!focus) {
            return;
        }
        const title = document.title;
        return () => {
            document.title = title;
        };
    }, [focus]);

    useEffect(() => {
        if (focus) {
            document.title = `${focusTime} · Focus`;
        }
    }, [focus, focusTime]);

    useEffect(() => {
        let timeoutId: ReturnType<typeof setTimeout>;

        const tick = () => {
            const date = new Date();
            setTime(date);
            const next = (date.getHours() % 12) * 3600 + date.getMinutes() * 60 + date.getSeconds();
            setTicks((prev) => forward(prev, next));
            setStart((prev) => (prev === 0 ? next : prev));
            setIsLoaded(true);
            timeoutId = setTimeout(tick, 1000 - date.getMilliseconds());
        };

        tick();
        return () => clearTimeout(timeoutId);
    }, []);

    const handStyle = (deg: number): CSSProperties => ({
        transform: `rotate(${deg}deg)`,
        transition: "transform 275ms var(--ease-recoil)",
    });

    const beat = ticks % 2 === 0 ? 1 : -1;

    return (
        <div
            className={`relative flex flex-col justify-center items-center select-none ${containerClassName} ${focus ? "focused" : ""}`}
            style={{ viewTransitionName: "clock" }}
        >
            <div
                className={`clock-stack ${svgClassName}`}
                style={{ "--clock-size": clockSize } as CSSProperties}
                role="img"
                onDoubleClick={() => setTimeVisible((prev) => !prev)}
            >
                <svg viewBox="0 0 100 100">{back}</svg>
                {isLoaded && (
                    <>
                        <svg
                            viewBox="0 0 100 100"
                            className="clock-gears"
                            style={{ "--tick": ticks, "--beat": beat, "--swing": beat === 1 ? "swing-right" : "swing-left" } as CSSProperties}
                        >
                            {gearTrain}
                        </svg>
                        <svg viewBox="0 0 100 100">
                            <circle cx={50} cy={50} r={44} fill="url(#clock-cavity)" />
                        </svg>
                    </>
                )}
                <svg viewBox="0 0 100 100" className="clock-coals">
                    <ellipse cx={48} cy={50} rx={24} ry={30} fill="url(#clock-coals)" />
                </svg>
                <svg viewBox="0 0 100 100">
                    {dial}
                    {isLoaded && <MoonPhase date={time} />}
                </svg>
                <svg viewBox="0 0 100 100" className="clock-embers">
                    <path
                        className="clock-creep"
                        d={roughTear}
                        fill="none"
                        stroke="var(--glint)"
                        strokeWidth={0.9}
                        strokeDasharray="3 22 1.5 30"
                        strokeLinecap="round"
                    />
                    <g stroke="var(--ember)" fill="none">
                        <path d={roughTear} strokeWidth={0.8} opacity={0.3} />
                        {embers.map((ember) => (
                            <path
                                key={ember.offset}
                                className="clock-ember"
                                d={roughTear}
                                pathLength={100}
                                strokeWidth={1}
                                strokeDasharray={ember.dash}
                                strokeDashoffset={ember.offset}
                                strokeLinecap="round"
                                style={{ animationDuration: `${ember.duration}s`, animationDelay: `${ember.delay}s` }}
                            />
                        ))}
                    </g>
                </svg>
                {isLoaded && (
                    <>
                        <div className="clock-lift-hour">
                            <svg viewBox="0 0 100 100" className="clock-hand" style={handStyle(ticks / 120)}>
                                <path d={hourHand} fill="var(--text)" stroke="var(--bg-dark)" strokeWidth={0.3} fillRule="evenodd" />
                                <path
                                    d={hourHand}
                                    fill="var(--text-muted)"
                                    opacity={0.55}
                                    fillRule="evenodd"
                                    clipPath="url(#clock-hand-shade)"
                                />
                                <path d="M50 33.1 L50.6 31.5 L50 29.9 L49.4 31.5 Z" fill="url(#clock-gilt)" />
                            </svg>
                        </div>
                        <div className="clock-lift-minute">
                            <svg
                                viewBox="0 0 100 100"
                                className="clock-hand"
                                style={handStyle((ticks - Math.floor(start / 3600) * 3600) / 10)}
                            >
                                <path d={minuteHand} fill="var(--text)" stroke="var(--bg-dark)" strokeWidth={0.3} fillRule="evenodd" />
                                <path
                                    d={minuteHand}
                                    fill="var(--text-muted)"
                                    opacity={0.55}
                                    fillRule="evenodd"
                                    clipPath="url(#clock-hand-shade)"
                                />
                                <circle cx={50} cy={50} r={2.4} fill="var(--text)" stroke="var(--bg-dark)" strokeWidth={0.3} />
                            </svg>
                        </div>
                        <div className="clock-lift-second">
                            <svg
                                viewBox="0 0 100 100"
                                className="clock-hand"
                                fill="none"
                                stroke="var(--warning-text)"
                                style={handStyle((ticks - Math.floor(start / 60) * 60) * 6)}
                            >
                                <path d="M50 8 L50 56.2 M50 59.8 L50 63" strokeWidth={0.4} />
                                <circle cx={50} cy={58} r={1.8} strokeWidth={0.5} />
                            </svg>
                        </div>
                    </>
                )}
                <svg viewBox="0 0 100 100">
                    <circle cx={50} cy={50} r={1.8} fill="var(--input-highlight)" />
                </svg>
            </div>
            {timeVisible && (
                <div
                    className={`text-center w-full min-h-[1lh] mt-4 select-none ${dTimeClassName}`}
                >
                    {isLoaded && time.toLocaleTimeString()}
                </div>
            )}
            {focus && (
                <div className="mt-4 flex flex-col items-center gap-1">
                    <span className="label text-base">Focused for</span>
                    <span className="num text-4xl text-(--text-lighter)">{focusTime}</span>
                </div>
            )}
            {showFocus && (
                <button
                    className={`btn btn-sm bg-transparent text-(--text-muted) ${focus ? "absolute top-3 right-3" : "mt-2"}`}
                    onClick={() => focusMode(!focus)}
                    title={focus ? "Leave focus mode" : "Focus mode"}
                >
                    <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="square"
                        aria-hidden="true"
                    >
                        {focus ? (
                            <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
                        ) : (
                            <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
                        )}
                    </svg>
                </button>
            )}
        </div>
    );
};

export default Clock;
