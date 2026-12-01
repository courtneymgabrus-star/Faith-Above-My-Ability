/*
 * Hand-drawn "teachergram" decorations: notebook paper, scalloped edges, washi tape,
 * pen scribbles and doodles. Everything with the `fama-deco` class disappears when a
 * visitor turns on "Simple and high contrast".
 */
import type { CSSProperties, ReactNode } from "react";
import { Icon } from "../ds";

const pen: CSSProperties = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" };

/** Lined notebook paper with a pink margin line. Fills its (relative) parent. */
export const Notebook = () => <div aria-hidden="true" className="fama-deco notebook" />;

/** Scalloped bottom edge in the colour of the next section. */
export const Wave = ({ color }: { color: string }) => (
  <div aria-hidden="true" className="fama-deco wave" style={{ "--wave": color } as CSSProperties} />
);

/** Striped washi-tape strip. */
export const Tape = ({ color = "var(--pink-200)", style }: { color?: string; style?: CSSProperties }) => (
  <span aria-hidden="true" className="fama-deco tape" style={{ "--tape": color, ...style } as CSSProperties} />
);

/** Positioned absolute shape (blob, dot or ring). */
export const Shape = ({ style }: { style: CSSProperties }) => <div aria-hidden="true" className="fama-deco" style={style} />;

/** Faint Lucide doodle tucked behind content. */
export const Doodle = ({ name, size, color, rotate, opacity = 0.55, strokeWidth = 2.5, style }: {
  name: string; size: number; color: string; rotate: number; opacity?: number; strokeWidth?: number; style: CSSProperties;
}) => (
  <div aria-hidden="true" className="fama-deco" style={{ opacity, zIndex: -1, color, transform: `rotate(${rotate}deg)`, ...style }}>
    <Icon name={name} size={size} strokeWidth={strokeWidth} />
  </div>
);

/** Squiggly underline under a section heading (stays visible in simple mode). */
export const Squiggle = ({ color }: { color: string }) => (
  <svg aria-hidden="true" width="170" height="18" viewBox="0 0 170 18" style={{ display: "block", marginTop: 6, overflow: "visible" }}>
    <path d="M2 12 C 14 2, 24 2, 34 10 S 56 18, 68 9 S 92 1, 104 10 S 128 17, 140 8 S 160 3, 168 9" style={{ ...pen, stroke: color, strokeWidth: 4 }} />
  </svg>
);

/** Little scribbled asterisk-star. */
export const Sparkle = ({ size, color, style }: { size: number; color: string; style: CSSProperties }) => (
  <svg aria-hidden="true" className="fama-deco" width={size} height={size} viewBox="0 0 40 40" style={{ overflow: "visible", ...style }}>
    <path d="M20 3 L20 37 M4 12 L36 28 M4 28 L36 12" style={{ ...pen, stroke: color, strokeWidth: 3.5 }} />
  </svg>
);

/** Scribbled swirl. */
export const Swirl = ({ size, color, style }: { size: number; color: string; style: CSSProperties }) => (
  <svg aria-hidden="true" className="fama-deco" width={size} height={size} viewBox="0 0 60 60" style={{ overflow: "visible", ...style }}>
    <path d="M30 30 C 30 24, 40 24, 40 31 C 40 40, 24 42, 21 31 C 18 18, 38 12, 47 24 C 56 37, 44 54, 28 52 C 12 50, 4 36, 10 20" style={{ ...pen, stroke: color, strokeWidth: 3 }} />
  </svg>
);

/** Pen loop drawn around inline content (badges, years). */
export const PenCircle = ({ children, color, strokeWidth = 2, inset, nonScaling = true, style }: {
  children: ReactNode; color: string; strokeWidth?: number; inset: CSSProperties; nonScaling?: boolean; style?: CSSProperties;
}) => (
  <div style={{ position: "relative", ...style }}>
    <svg aria-hidden="true" className="fama-deco" viewBox="0 0 220 60" preserveAspectRatio="none" style={{ overflow: "visible", ...inset }}>
      <path d="M14 34 C 10 10, 206 4, 212 28 C 218 52, 22 58, 8 34 C 2 22, 44 8, 70 10"
        style={{ ...pen, stroke: color, strokeWidth, vectorEffect: nonScaling ? "non-scaling-stroke" : undefined }} />
    </svg>
    {children}
  </div>
);

/** Curly arrow pointing back at the hero buttons. */
export const CurlyArrow = () => (
  <svg aria-hidden="true" width="86" height="56" viewBox="0 0 90 60" style={{ alignSelf: "center", overflow: "visible", transform: "scaleX(-1) rotate(-8deg)" }}>
    <path d="M4 8 C 30 0, 60 10, 58 30 C 56 48, 30 46, 34 30 C 38 16, 70 28, 82 48" style={{ ...pen, stroke: "var(--pink-500)", strokeWidth: 3.5 }} />
    <path d="M70 47 L 83 50 L 85 37" style={{ ...pen, stroke: "var(--pink-500)", strokeWidth: 3.5 }} />
  </svg>
);

/** Heading + optional eyebrow + squiggle, used across Home sections. */
export const SectionTitle = ({ eyebrow, children, squiggle, big }: { eyebrow?: ReactNode; children: ReactNode; squiggle?: string; big?: boolean }) => (
  <div className="stack" style={{ gap: eyebrow ? 8 : 0 }}>
    {eyebrow}
    <h2 className={big ? "h-big" : "h-section"}>{children}</h2>
    {squiggle && <Squiggle color={squiggle} />}
  </div>
);
