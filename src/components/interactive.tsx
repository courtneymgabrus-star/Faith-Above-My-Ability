import { createContext, useContext, useEffect, useRef, type CSSProperties } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Icon, Tag } from "../ds";
import { HIGHLIGHTS, PHRASES, POSTS } from "../data/content";
import { asset, hrefFor } from "../nav";
import { facebookShareUrl, openFacebookShare } from "../share";

/* ---------------- Shared site state ---------------- */
export type A11y = { size: number; calm: boolean; simple: boolean };
export type SiteState = {
  likes: Record<number, boolean>;
  toggleLike: (i: number) => void;
  paused: boolean;
  togglePaused: () => void;
  a11y: A11y;
  setA11y: (patch: Partial<A11y>) => void;
};
export const SiteCtx = createContext<SiteState | null>(null);
export const useSite = () => useContext(SiteCtx)!;

/* ---------------- Phrase marquee ---------------- */
export function Marquee() {
  const { paused, togglePaused } = useSite();
  const run = (hidden: boolean) => (
    <div aria-hidden={hidden || undefined} style={{ display: "flex", flex: "none" }}>
      {PHRASES.map((t) => (
        <span key={t} style={{
          display: "inline-flex", alignItems: "center", gap: 28, paddingRight: 28, fontFamily: "var(--font-display)",
          fontWeight: 700, fontSize: 24, lineHeight: "32px", color: "var(--white)", whiteSpace: "nowrap",
        }}>
          {t}<span aria-hidden="true" style={{ color: "var(--pink-200)", fontSize: 20 }}>♥</span>
        </span>
      ))}
    </div>
  );
  return (
    <div style={{ background: "var(--forest-800)", borderTop: "4px double var(--pink-200)", borderBottom: "4px double var(--pink-200)", display: "flex", alignItems: "center", gap: 12, padding: "0 16px 0 0" }}>
      <div style={{ flex: 1, minWidth: 0, overflow: "hidden", padding: "14px 0" }}>
        <div className={"marquee-track" + (paused ? " is-paused" : "")}>{run(false)}{run(true)}</div>
      </div>
      <button type="button" onClick={togglePaused} aria-label={paused ? "Play scrolling phrases" : "Pause scrolling phrases"} style={{
        flex: "none", minWidth: 48, minHeight: 48, borderRadius: "var(--radius-pill)", border: "2px solid var(--pink-200)",
        background: "transparent", color: "var(--white)", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, cursor: "pointer", padding: "0 16px",
      }}>{paused ? "Play" : "Pause"}</button>
    </div>
  );
}

/* ---------------- Instagram-style feed ---------------- */
export function FeedGrid() {
  const { likes, toggleLike } = useSite();
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 24 }}>
      {POSTS.map((post, i) => (
        <article key={post.src} className="ink-card" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px" }}>
            <img src={asset("assets/logos/fama-heart-mark.png")} alt="" style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--pink-100)", objectFit: "contain", padding: 3, boxSizing: "border-box" }} />
            <div className="stack">
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, lineHeight: "20px" }}>faithabovemyability</span>
              <span style={{ fontSize: 14, lineHeight: "18px", color: "var(--ink-muted)" }}>{post.place}</span>
            </div>
          </div>
          <img src={asset(post.src)} alt={post.alt} style={{ display: "block", width: "100%", aspectRatio: "1/1", objectFit: "cover" }} />
          <div style={{ padding: "14px 16px 18px", display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", gap: 14, color: "var(--pink-700)" }}>
              <button type="button" className="like-btn" onClick={() => toggleLike(i)} aria-pressed={!!likes[i]} aria-label="Like this post"
                style={{ background: "none", border: 0, padding: 12, margin: -12, color: "var(--pink-700)", cursor: "pointer", display: "flex" }}>
                <Icon name="heart" fill={likes[i] ? "currentColor" : "none"} />
              </button>
              <Icon name="message-circle" />
              <a href={facebookShareUrl("/")} onClick={openFacebookShare("/")} className="like-btn" aria-label="Share on Facebook"
                style={{ padding: 12, margin: -12, color: "var(--pink-700)", display: "flex" }}>
                <Icon name="send" />
              </a>
            </div>
            <p style={{ margin: 0, fontSize: 17, lineHeight: "25px" }}><strong style={{ fontFamily: "var(--font-display)" }}>faithabovemyability</strong> {post.caption}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ---------------- Story highlights viewer ---------------- */
export function StoryViewer({ index, setIndex }: { index: number; setIndex: (i: number) => void }) {
  const navigate = useNavigate();
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<Element | null>(null);
  const open = index >= 0;
  const last = HIGHLIGHTS.length - 1;

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement;
    closeRef.current?.focus();
    return () => (returnFocus.current as HTMLElement | null)?.focus?.();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(-1);
      if (e.key === "ArrowRight") setIndex(index >= last ? -1 : index + 1);
      if (e.key === "ArrowLeft") setIndex(Math.max(0, index - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, last, setIndex]);

  if (!open) return null;
  const x = HIGHLIGHTS[index];
  const tapZone: CSSProperties = { position: "absolute", top: "20%", bottom: "30%", width: "35%", background: "transparent", border: 0, cursor: "pointer" };
  return (
    <div role="dialog" aria-modal="true" aria-label={"Story: " + x.label} onClick={() => setIndex(-1)}
      style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(94,26,64,.45)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ position: "relative", height: "min(86vh,760px)", aspectRatio: "9/16", maxWidth: "100%", borderRadius: 28, overflow: "hidden", background: "var(--berry-900)", border: "2px solid var(--ink)", boxShadow: "8px 8px 0 var(--ink)" }}>
        <img src={asset(x.src)} alt={x.alt} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, padding: "14px 14px 40px", background: "rgba(94,26,64,.55)", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", gap: 4 }}>
            {HIGHLIGHTS.map((h, j) => <span key={h.label} style={{ flex: 1, height: 4, borderRadius: 2, background: j <= index ? "var(--white)" : "rgba(255,255,255,.35)" }} />)}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img src={asset("assets/logos/fama-heart-mark.png")} alt="" style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--white)", objectFit: "contain", padding: 3, boxSizing: "border-box" }} />
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, color: "var(--white)" }}>{x.label}</span>
            <button ref={closeRef} type="button" onClick={() => setIndex(-1)} aria-label="Close" style={{ marginLeft: "auto", width: 48, height: 48, borderRadius: "50%", border: 0, background: "rgba(255,255,255,.2)", color: "var(--white)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="x" />
            </button>
          </div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: 20, display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
          <p style={{ margin: 0, background: "var(--white)", color: "var(--ink)", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, lineHeight: "27px", padding: "12px 16px", borderRadius: 16, border: "2px solid var(--ink)", transform: "rotate(-1.5deg)" }}>{x.caption}</p>
          <Button variant="light" iconRight="arrow-right" onClick={() => { setIndex(-1); navigate(hrefFor(x.page)); }}>{x.cta}</Button>
        </div>
        <button type="button" onClick={() => setIndex(Math.max(0, index - 1))} aria-label="Previous" style={{ ...tapZone, left: 0 }} />
        <button type="button" onClick={() => setIndex(index >= last ? -1 : index + 1)} aria-label="Next" style={{ ...tapZone, right: 0 }} />
      </div>
    </div>
  );
}

/* ---------------- Accessibility panel ---------------- */
const SIZES: [number, string][] = [[1, "A"], [1.15, "A+"], [1.3, "A++"]];

export function A11yWidget({ open, setOpen }: { open: boolean; setOpen: (o: boolean) => void }) {
  const { a11y, setA11y } = useSite();
  const label: CSSProperties = { fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16 };
  return (
    <div style={{ position: "fixed", left: 16, bottom: 16, zIndex: 90, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 10 }}>
      {open && (
        <div id="a11y-panel" role="group" aria-label="Accessibility settings" className="ink-card"
          style={{ padding: 20, display: "flex", flexDirection: "column", gap: 16, width: "min(320px,calc(100vw - 32px))", boxSizing: "border-box" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, lineHeight: "26px", margin: 0 }}>Make it work for you</h2>
          <div className="stack" style={{ gap: 8 }}>
            <span style={label}>Text size</span>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {SIZES.map(([v, l]) => <Tag key={l} selected={a11y.size === v} onClick={() => setA11y({ size: v })}>{l}</Tag>)}
            </div>
          </div>
          <div className="stack" style={{ gap: 8 }}>
            <span style={label}>Display</span>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <Tag selected={a11y.calm} onClick={() => setA11y({ calm: !a11y.calm })}>Stop motion</Tag>
              <Tag selected={a11y.simple} onClick={() => setA11y({ simple: !a11y.simple })}>Simple and high contrast</Tag>
            </div>
          </div>
          <button type="button" onClick={() => setA11y({ size: 1, calm: false, simple: false })} style={{ alignSelf: "flex-start", background: "none", border: 0, padding: "8px 0", ...label, color: "var(--pink-700)", textDecoration: "underline", cursor: "pointer", minHeight: 44 }}>Reset</button>
        </div>
      )}
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="a11y-panel" style={{
        display: "flex", alignItems: "center", gap: 10, minHeight: 52, padding: "0 20px 0 14px", borderRadius: "var(--radius-pill)",
        border: "2px solid var(--ink)", background: "var(--teal-700)", color: "var(--white)", boxShadow: "4px 4px 0 var(--ink)", ...label, cursor: "pointer",
      }}>
        <Icon name="accessibility" size={24} />
        <span>Accessibility</span>
      </button>
    </div>
  );
}
