import { Schibsted_Grotesk, Instrument_Sans, DM_Mono } from "next/font/google";

// Dose theme (Hallmark). Shared by both root layouts, (en) and (de), so the
// font files are generated once. next/font downloads the Google faces at build
// time and serves them from our own origin: no runtime requests to Google.
const display = Schibsted_Grotesk({ subsets: ["latin"], weight: ["700"], variable: "--ff-display", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500"], variable: "--ff-body", display: "swap" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--ff-mono", display: "swap" });

export const fontClasses = `${display.variable} ${body.variable} ${mono.variable}`;
