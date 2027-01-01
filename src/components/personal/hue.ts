import type { CSSProperties } from "react";

// One colour per tile, in turn, as "r g b" for the .glow class.
const HUES = ["76 170 255", "150 120 255", "255 110 180", "255 160 70", "70 210 160", "255 205 80"];
export const hue = (i: number) => ({ "--c": HUES[i % HUES.length] }) as CSSProperties;
