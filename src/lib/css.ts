import type { CSSProperties } from "react";

/** `style` objects that also carry CSS custom properties (`--p`, `--tx`…). */
export type CSSVars = CSSProperties & { [key: `--${string}`]: string | number };
