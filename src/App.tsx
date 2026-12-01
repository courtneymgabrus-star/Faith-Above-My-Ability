import { useEffect, useMemo, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { SiteFooter, SiteHeader } from "./ds";
import { A11yWidget, Marquee, SiteCtx, type A11y, type SiteState } from "./components/interactive";
import { NAV_LINKS } from "./data/content";
import { pageForPath } from "./nav";
import Home from "./pages/Home";
import About from "./pages/About";
import Programs from "./pages/Programs";
import SupplyCloset from "./pages/SupplyCloset";
import Community from "./pages/Community";
import Donate from "./pages/Donate";

const A11Y_KEY = "fama-a11y";
const DEFAULT_A11Y: A11y = { size: 1, calm: false, simple: false };

function loadA11y(): A11y {
  try {
    return { ...DEFAULT_A11Y, ...JSON.parse(localStorage.getItem(A11Y_KEY) || "null") };
  } catch {
    return DEFAULT_A11Y;
  }
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export default function App() {
  const { pathname } = useLocation();
  const [likes, setLikes] = useState<Record<number, boolean>>({});
  const [a11y, setA11yState] = useState<A11y>(loadA11y);
  const [paused, setPaused] = useState(() => prefersReducedMotion() || loadA11y().calm);
  const [a11yOpen, setA11yOpen] = useState(false);

  useEffect(() => window.scrollTo(0, 0), [pathname]);

  const site = useMemo<SiteState>(() => ({
    likes,
    toggleLike: (i) => setLikes((l) => ({ ...l, [i]: !l[i] })),
    paused,
    togglePaused: () => setPaused((p) => !p),
    a11y,
    setA11y: (patch) => {
      setA11yState((s) => {
        const next = { ...s, ...patch };
        try { localStorage.setItem(A11Y_KEY, JSON.stringify(next)); } catch { /* storage unavailable */ }
        return next;
      });
      if (patch.calm === true) setPaused(true);
    },
  }), [likes, paused, a11y]);

  const cls = ["app", a11y.calm && "a11y-calm", a11y.simple && "a11y-simple"].filter(Boolean).join(" ");

  return (
    <SiteCtx.Provider value={site}>
      {/* `zoom` scales the whole layout (not just text) for the A+ / A++ settings, as in the design. */}
      <div className={cls} style={{ zoom: a11y.size }}>
        <SiteHeader current={pageForPath(pathname)} links={NAV_LINKS} />
        <Marquee />
        <main id="main" tabIndex={-1}>
          <Routes>
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/supply-closet" element={<SupplyCloset />} />
            <Route path="/community" element={<Community />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <A11yWidget open={a11yOpen} setOpen={setA11yOpen} />
        <SiteFooter />
      </div>
    </SiteCtx.Provider>
  );
}
