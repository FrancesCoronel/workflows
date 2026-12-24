import { Figtree } from "next/font/google";

// Change the typeface here; globals.css and Storybook both pick it up
const sans = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export const fontVariables = sans.variable;
