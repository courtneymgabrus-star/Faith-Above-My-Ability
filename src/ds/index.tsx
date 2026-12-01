/*
 * React ports of the Faith Above My Ability design-system components used by the site
 * (source: _ds_bundle.js in the Claude Design export). Styles match the originals; the
 * only changes are TypeScript types, lucide-react instead of the Lucide UMD global, and
 * react-router links in the header and footer.
 */
import { useState, type CSSProperties, type MouseEventHandler, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Accessibility, Apple, ArrowRight, ArrowUpRight, BookOpen, ChevronDown, ChevronUp, Clapperboard,
  Facebook, GraduationCap, Heart, Instagram, Mail, MessageCircle, Pencil, PencilLine, Ruler, Send,
  Star, Sun, Users, X, type LucideIcon,
} from "lucide-react";
import { asset, hrefFor } from "../nav";
import { facebookShareUrl, openFacebookShare } from "../share";

/* ---------------- Icon ---------------- */
const ICONS: Record<string, LucideIcon> = {
  accessibility: Accessibility, apple: Apple, "arrow-right": ArrowRight, "arrow-up-right": ArrowUpRight,
  "book-open": BookOpen, "chevron-down": ChevronDown, "chevron-up": ChevronUp, clapperboard: Clapperboard,
  facebook: Facebook, "graduation-cap": GraduationCap, heart: Heart, instagram: Instagram, mail: Mail,
  "message-circle": MessageCircle, pencil: Pencil, "pencil-line": PencilLine, ruler: Ruler, send: Send,
  star: Star, sun: Sun, users: Users, x: X,
};
export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 24, color = "currentColor", strokeWidth = 2, fill = "none", label, style }: {
  name: string; size?: number; color?: string; strokeWidth?: number; fill?: string; label?: string; style?: CSSProperties;
}) {
  const C = ICONS[name];
  if (!C) return null;
  return (
    <C size={size} color={color} strokeWidth={strokeWidth} fill={fill}
      role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}
      style={{ flexShrink: 0, display: "block", ...style }} />
  );
}

/* ---------------- Brand ---------------- */
export function BrushHighlight({ children, color = "var(--pink-400)" }: { children: ReactNode; color?: string }) {
  return (
    <span style={{ position: "relative", display: "inline-block", isolation: "isolate", padding: "0 .12em" }}>
      <span aria-hidden="true" className="fama-deco" style={{
        zIndex: -1, left: "-.18em", right: "-.22em", top: ".18em", bottom: ".02em", background: color,
        borderRadius: "40% 12% 35% 14% / 60% 30% 70% 40%", transform: "rotate(-1.5deg) skewX(-6deg)",
      }} />
      {children}
    </span>
  );
}

export function Eyebrow({ children, color = "var(--pink-700)", style }: { children: ReactNode; color?: string; style?: CSSProperties }) {
  return (
    <span style={{
      display: "block", fontFamily: "var(--font-label)", fontWeight: 300, fontSize: 16, lineHeight: "20px",
      letterSpacing: "0.12em", textTransform: "uppercase", color, ...style,
    }}>{children}</span>
  );
}

export function ScriptAccent({ children, size = 36, onDark }: { children: ReactNode; size?: number; onDark?: boolean }) {
  return (
    <span style={{
      fontFamily: "var(--font-script)", fontWeight: 400, fontSize: Math.max(28, size), lineHeight: 1.15,
      color: onDark ? "var(--pink-200)" : "var(--pink-700)",
    }}>{children}</span>
  );
}

/* ---------------- Core ---------------- */
type BadgeTone = "pink" | "pop" | "teal" | "berry";
const BADGE: Record<BadgeTone, CSSProperties> = {
  pink: { background: "var(--pink-200)", color: "var(--ink)" },
  pop: { background: "var(--pink-500)", color: "var(--ink)" },
  teal: { background: "var(--teal-100)", color: "var(--teal-700)" },
  berry: { background: "var(--berry-900)", color: "var(--pink-200)" },
};
export function Badge({ tone = "pink", children }: { tone?: BadgeTone; children: ReactNode }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 14px", borderRadius: "var(--radius-pill)",
      fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, lineHeight: "20px",
      fontVariantNumeric: "lining-nums", ...BADGE[tone],
    }}>{children}</span>
  );
}

type ButtonVariant = "primary" | "donate" | "secondary" | "ghost" | "light";
export function Button({ variant = "primary", icon, iconRight, href, to, onClick, children }: {
  variant?: ButtonVariant; icon?: string; iconRight?: string;
  /** External link or mailto. */
  href?: string;
  /** Internal route. */
  to?: string;
  onClick?: MouseEventHandler; children: ReactNode;
}) {
  const [h, setH] = useState(false);
  const [p, setP] = useState(false);
  const v: Record<ButtonVariant, CSSProperties> = {
    primary: { background: h ? "var(--berry-900)" : "var(--pink-700)", color: "var(--white)" },
    donate: { background: h ? "var(--berry-900)" : "var(--pink-700)", color: "var(--white)" },
    secondary: { background: h ? "var(--teal-100)" : "transparent", color: "var(--teal-700)", borderColor: "var(--teal-700)" },
    ghost: { background: h ? "var(--pink-100)" : "transparent", color: "var(--pink-700)" },
    light: { background: h ? "var(--pink-100)" : "var(--white)", color: "var(--berry-900)" },
  };
  const style: CSSProperties = {
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "var(--space-2)", minHeight: 48,
    padding: "0 28px", borderRadius: "var(--radius-pill)", fontFamily: "var(--font-display)", fontWeight: 700,
    fontSize: 18, lineHeight: "24px", fontVariantNumeric: "lining-nums", textDecoration: "none", cursor: "pointer",
    border: "2px solid transparent", boxSizing: "border-box",
    transition: "background var(--dur-fast) var(--ease-soft),color var(--dur-fast),transform var(--dur-fast)",
    transform: p ? "scale(0.98)" : "none", ...v[variant],
  };
  const lead = variant === "donate" && !icon ? "heart" : icon;
  const handlers = {
    onClick, onMouseEnter: () => setH(true), onMouseLeave: () => { setH(false); setP(false); },
    onMouseDown: () => setP(true), onMouseUp: () => setP(false), style,
  };
  const content = (
    <>
      {lead && <Icon name={lead} size={20} fill={variant === "donate" ? "currentColor" : "none"} />}
      {children}
      {iconRight && <Icon name={iconRight} size={20} />}
    </>
  );
  if (to) return <Link to={to} {...handlers}>{content}</Link>;
  if (href) return <a href={href} {...handlers}>{content}</a>;
  return <button type="button" {...handlers}>{content}</button>;
}

export function IconButton({ icon, label, href }: { icon: string; label: string; href: string }) {
  const [h, setH] = useState(false);
  return (
    <a href={href} aria-label={label} title={label} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        width: 48, height: 48, borderRadius: "var(--radius-pill)", display: "inline-flex", alignItems: "center",
        justifyContent: "center", boxSizing: "border-box", transition: "background var(--dur-fast)",
        background: h ? "rgba(255,255,255,.18)" : "rgba(255,255,255,.1)", color: "var(--white)",
      }}>
      <Icon name={icon} size={22} />
    </a>
  );
}

export function Tag({ children, selected, onClick }: { children: ReactNode; selected?: boolean; onClick?: () => void }) {
  const [h, setH] = useState(false);
  return (
    <button type="button" aria-pressed={!!selected} onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        display: "inline-flex", alignItems: "center", minHeight: 36, padding: "0 14px", borderRadius: "var(--radius-sm)",
        border: "1px solid " + (selected ? "var(--pink-700)" : "var(--line-strong)"),
        background: selected ? "var(--pink-700)" : h ? "var(--pink-100)" : "var(--surface-raised)",
        color: selected ? "var(--white)" : "var(--ink)", fontFamily: "var(--font-body)", fontSize: 15, cursor: "pointer",
      }}>{children}</button>
  );
}

/* ---------------- Cards ---------------- */
export function Card({ band, children }: { band?: boolean; children: ReactNode }) {
  return (
    <div style={{
      background: "var(--surface-raised)", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-card)",
      overflow: "hidden", display: "flex", flexDirection: "column",
    }}>
      {band && <div aria-hidden="true" style={{ height: 12, background: "var(--pink-200)" }} />}
      <div style={{ padding: "var(--space-6)", display: "flex", flexDirection: "column", gap: "var(--space-4)", flex: 1 }}>{children}</div>
    </div>
  );
}

export function PhotoFrame({ src, alt, ratio = "4/5", frame = "var(--pink-200)" }: {
  src: string; alt: string; ratio?: string; frame?: string;
}) {
  return (
    <figure style={{ margin: 0, position: "relative" }}>
      <div aria-hidden="true" className="fama-deco" style={{
        inset: 0, background: frame, borderRadius: "var(--radius-lg)", transform: "rotate(0deg) translate(14px,14px)",
      }} />
      <img src={asset(src)} alt={alt} style={{
        position: "relative", display: "block", width: "100%", aspectRatio: ratio, objectFit: "cover", borderRadius: "var(--radius-lg)",
      }} />
    </figure>
  );
}

export function ProgramCard({ icon, title, children, linkLabel, href }: {
  icon: string; title: string; children: ReactNode; linkLabel: string; href: string;
}) {
  return (
    <article style={{
      background: "var(--surface-raised)", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-card)",
      overflow: "hidden", display: "flex", flexDirection: "column", height: "100%",
    }}>
      <div aria-hidden="true" style={{ height: 12, background: "var(--pink-200)" }} />
      <div style={{ padding: "var(--space-6)", display: "flex", flexDirection: "column", gap: "var(--space-4)", flex: 1 }}>
        <span style={{ width: 56, height: 56, borderRadius: "50%", background: "var(--pink-100)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--pink-700)" }}>
          <Icon name={icon} size={28} />
        </span>
        <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, lineHeight: "30px", fontWeight: 600, margin: 0, color: "var(--ink)" }}>{title}</h3>
        <p style={{ margin: 0, fontSize: 18, lineHeight: "28px", color: "var(--ink)", flex: 1 }}>{children}</p>
        <a href={href} style={{
          fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color: "var(--pink-700)", display: "inline-flex",
          alignItems: "center", gap: 8, textDecoration: "underline", textUnderlineOffset: 4,
        }}>{linkLabel}<Icon name="arrow-right" size={18} /></a>
      </div>
    </article>
  );
}

/* ---------------- Content ---------------- */
export function PullQuote({ children, cite }: { children: ReactNode; cite?: string }) {
  return (
    <figure style={{ margin: 0, display: "flex", flexDirection: "column", gap: 16, maxWidth: 760 }}>
      <span style={{ color: "var(--pink-500)" }}><Icon name="heart" size={28} fill="currentColor" /></span>
      <blockquote style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 30, lineHeight: "40px", color: "var(--ink)", textWrap: "balance" } as CSSProperties}>{children}</blockquote>
      {cite && (
        <figcaption style={{ fontFamily: "var(--font-label)", fontWeight: 300, letterSpacing: ".12em", textTransform: "uppercase", fontSize: 16, color: "var(--pink-700)" }}>{cite}</figcaption>
      )}
    </figure>
  );
}

export function TimelineItem({ date, children, last }: { date: string; children: ReactNode; last?: boolean }) {
  return (
    <li style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: 16, listStyle: "none" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <span style={{ width: 16, height: 16, borderRadius: "50%", background: "var(--pink-500)", border: "4px solid var(--pink-200)", marginTop: 4 }} />
        {!last && <span style={{ flex: 1, width: 2, background: "var(--pink-200)" }} />}
      </div>
      <div style={{ paddingBottom: last ? 0 : 28 }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, color: "var(--pink-700)", fontVariantNumeric: "lining-nums" }}>{date}</div>
        <div style={{ fontSize: 18, lineHeight: "28px" }}>{children}</div>
      </div>
    </li>
  );
}

/* ---------------- Navigation ---------------- */
function NavLink({ label, style, ...rest }: { label: string; style?: CSSProperties; "aria-current"?: "page" }) {
  const href = hrefFor(label);
  if (href.startsWith("mailto:")) return <a href={href} style={style} {...rest}>{label}</a>;
  return <Link to={href} style={style} {...rest}>{label}</Link>;
}

export function SiteHeader({ current, links }: { current: string; links: string[] }) {
  return (
    <header style={{ background: "var(--surface)", borderBottom: "1px solid var(--line)", position: "sticky", top: 0, zIndex: 20 }}>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="site-header-row" style={{ maxWidth: "var(--content-max)", margin: "0 auto", padding: "12px 24px", display: "flex", alignItems: "center", gap: 24 }}>
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
          <img src={asset("assets/logos/fama-logo.png")} alt="Faith Above My Ability logo: two hands making a pinky promise inside a heart"
            style={{ width: 64, height: 64, borderRadius: 12, mixBlendMode: "multiply" }} />
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, lineHeight: "22px", color: "var(--berry-900)", maxWidth: 120 }}>Faith Above My Ability</span>
        </Link>
        <nav aria-label="Main" className="site-header-nav" style={{ display: "flex", gap: 4, marginLeft: "auto", flexWrap: "wrap" }}>
          {links.map((l) => (
            <NavLink key={l} label={l} aria-current={l === current ? "page" : undefined} style={{
              fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 18, lineHeight: "24px",
              color: l === current ? "var(--pink-700)" : "var(--ink)", textDecoration: l === current ? "underline" : "none",
              textDecorationColor: "var(--pink-500)", textDecorationThickness: 3, textUnderlineOffset: 8, padding: "12px 12px", borderRadius: 8,
            }} />
          ))}
        </nav>
        <Button variant="donate" to={hrefFor("Donate")}>Donate</Button>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const { pathname } = useLocation();
  const col = (h: string, items: string[]) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <h2 style={{ fontFamily: "var(--font-label)", fontWeight: 300, fontSize: 16, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--pink-200)", margin: 0 }}>{h}</h2>
      {items.map((i) => <NavLink key={i} label={i} style={{ color: "var(--white)", fontSize: 18, textDecoration: "none" }} />)}
    </div>
  );
  return (
    <footer style={{ background: "var(--berry-900)", color: "var(--white)" }}>
      <div className="site-footer-grid" style={{ maxWidth: "var(--content-max)", margin: "0 auto", padding: "64px 24px 32px", display: "grid", gridTemplateColumns: "minmax(0,1.4fr) repeat(2,minmax(0,1fr))", gap: 48 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <ScriptAccent onDark size={40}>Love always wins</ScriptAccent>
          <p style={{ margin: 0, fontSize: 18, lineHeight: "28px", maxWidth: 380 }}>
            Faith Above My Ability educates, advocates and creates change around access and equality for people with disabilities.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <IconButton icon="instagram" label="Instagram" href="https://instagram.com/faithabovemyability" />
            {/* TODO: the design has no Facebook URL yet. */}
            <IconButton icon="facebook" label="Facebook" href="#" />
            <IconButton icon="mail" label="Email" href="mailto:faithaboveability@gmail.com" />
          </div>
          <a href={facebookShareUrl(pathname)} onClick={openFacebookShare(pathname)} className="share-pill">
            <Icon name="facebook" size={20} />Share this page on Facebook
          </a>
        </div>
        {col("Explore", ["About", "Programs", "Supply Closet", "From Jess", "Community"])}
        {col("Get involved", ["Donate", "Contact", "Book a training", "Join a community group"])}
      </div>
      <div style={{ maxWidth: "var(--content-max)", margin: "0 auto", padding: "20px 24px 32px", borderTop: "1px solid rgba(247,201,223,.25)", display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap", fontSize: 15, color: "var(--pink-200)" }}>
        <span>© 2026 Faith Above My Ability · Chester County, PA</span>
        <a href="mailto:faithaboveability@gmail.com" style={{ color: "var(--pink-200)" }}>faithaboveability@gmail.com</a>
      </div>
    </footer>
  );
}
