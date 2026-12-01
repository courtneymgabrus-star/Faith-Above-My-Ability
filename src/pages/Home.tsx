import { useState } from "react";
import { Link } from "react-router-dom";
import { Badge, BrushHighlight, Button, Eyebrow, Icon, PhotoFrame, ScriptAccent } from "../ds";
import { CurlyArrow, Doodle, Notebook, PenCircle, SectionTitle, Shape, Sparkle, Squiggle, Swirl, Tape, Wave } from "../components/deco";
import { FeedGrid, StoryViewer } from "../components/interactive";
import { FEATURED_REVIEWS, HIGHLIGHTS, INSTAGRAM, PROGRAMS, REVIEWS, STORY } from "../data/content";
import { asset, hrefFor } from "../nav";

const blobA = "58% 42% 55% 45% / 48% 60% 40% 52%";
const blobB = "62% 38% 46% 54% / 60% 44% 56% 40%";
const blobC = "45% 55% 40% 60% / 55% 45% 60% 40%";

export default function Home() {
  const [storyIdx, setStoryIdx] = useState(-1);
  return (
    <div>
      <Hero />
      <Highlights onOpen={setStoryIdx} />
      <Mission />
      <WhatWeDo />
      <HerStory />
      <FromTheFeed />
      <Reviews />
      <DonateBand />
      <AsSeenIn />
      <StoryViewer index={storyIdx} setIndex={setStoryIdx} />
    </div>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section className="band-clip" style={{ background: "var(--surface)" }}>
      <Shape style={{ left: -60, top: -50, width: 220, height: 220, borderRadius: "50%", background: "var(--pink-100)", zIndex: -2 }} />
      <Shape style={{ right: -70, top: "38%", width: 200, height: 200, borderRadius: "50%", background: "var(--pink-200)", opacity: 0.7, zIndex: -2 }} />
      <Shape style={{ left: "24%", top: 30, width: 18, height: 18, borderRadius: "50%", background: "var(--pink-500)", opacity: 0.6, zIndex: -2 }} />
      <Shape style={{ right: "16%", bottom: 40, width: 22, height: 22, borderRadius: "50%", background: "var(--teal-500)", opacity: 0.6, zIndex: -2 }} />
      <Doodle name="pencil" size={64} strokeWidth={2} opacity={0.45} color="var(--pink-400)" rotate={-20} style={{ left: "3%", top: 40 }} />
      <Doodle name="star" size={40} strokeWidth={2} opacity={0.45} color="var(--teal-500)" rotate={12} style={{ left: "40%", top: 24 }} />
      <Doodle name="apple" size={56} strokeWidth={2} opacity={0.45} color="var(--pink-500)" rotate={-8} style={{ left: "1%", top: "46%" }} />
      <Doodle name="heart" size={34} strokeWidth={2} opacity={0.45} color="var(--pink-400)" rotate={14} style={{ left: "30%", top: "46%" }} />
      <Notebook />

      <div className="wrap split" style={{ padding: "72px 24px 112px", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,440px),1fr))" }}>
        <div className="stack" style={{ gap: 28 }}>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <PenCircle color="var(--pink-500)" strokeWidth={2.5} nonScaling={false} style={{ transform: "rotate(-4deg)", padding: "6px 10px" }}
              inset={{ position: "absolute", inset: "-6px -12px", width: "calc(100% + 24px)", height: "calc(100% + 12px)" }}>
              <Badge tone="teal">We're back for 2026!</Badge>
            </PenCircle>
          </div>
          <h1 className="h-hero" style={{ textWrap: "balance" } as React.CSSProperties}>Your strengths deserve <BrushHighlight>support</BrushHighlight>.</h1>
          <p className="lead" style={{ maxWidth: 520 }}>
            We connect people with disabilities to resources, coaching, equipment and community, because <ScriptAccent size={32}>together</ScriptAccent> we can.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 14, maxWidth: 520, background: "var(--surface-raised)", border: "2px solid var(--ink)", borderRadius: 20, boxShadow: "4px 4px 0 var(--pink-500)", padding: "12px 18px 12px 12px", transform: "rotate(-1deg)" }}>
            <img src={asset("assets/photos/jessica-selfie.jpg")} alt="Jessica smiling in green glasses" style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover", flex: "none", border: "3px solid var(--pink-200)" }} />
            <p style={{ margin: 0, fontSize: 17, lineHeight: "25px" }}>
              Founded by <strong style={{ fontFamily: "var(--font-display)" }}>Dr. Jessica Keogh, M.Ed</strong>, a special education teacher who has lived with muscular dystrophy since birth.
            </p>
          </div>
          <div className="row-wrap">
            <Button to={hrefFor("Programs")}>Find support</Button>
            <Button variant="secondary" iconRight="arrow-right" to={hrefFor("About")}>Meet Jessica</Button>
            <CurlyArrow />
          </div>
          <Eyebrow color="var(--ink-muted)">Chester County, PA · Serving the whole US</Eyebrow>
          <a href={INSTAGRAM} style={{ alignSelf: "flex-start", display: "flex", alignItems: "center", gap: 12, padding: 8, background: "var(--surface-raised)", border: "2px solid var(--ink)", borderRadius: "var(--radius-pill)", boxShadow: "4px 4px 0 var(--ink)", textDecoration: "none", color: "var(--ink)" }}>
            <span style={{ width: 44, height: 44, borderRadius: "50%", padding: 3, background: "var(--pink-500)", boxSizing: "border-box", display: "block" }}>
              <img src={asset("assets/logos/fama-heart-mark.png")} alt="" style={{ width: "100%", height: "100%", borderRadius: "50%", background: "var(--white)", objectFit: "contain", padding: 3, boxSizing: "border-box", display: "block" }} />
            </span>
            <span className="stack">
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, lineHeight: "20px" }}>@faithabovemyability</span>
              <span style={{ fontSize: 14, lineHeight: "18px", color: "var(--ink-muted)" }}>Come hang with us on Instagram</span>
            </span>
            <span style={{ marginLeft: 8, background: "var(--pink-700)", color: "var(--white)", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, padding: "10px 18px", borderRadius: "var(--radius-pill)" }}>Follow</span>
          </a>
        </div>

        {/* Taped photo collage */}
        <div style={{ position: "relative", width: "100%", maxWidth: 620, justifySelf: "center", aspectRatio: "1/1.02" }}>
          <Shape style={{ left: "8%", top: "4%", width: "70%", height: "70%", background: "var(--pink-200)", borderRadius: blobA }} />
          <Shape style={{ right: "-6%", bottom: "-4%", width: "46%", height: "46%", background: "var(--teal-100)", borderRadius: blobC }} />
          <div className="taped-photo" style={{ left: 0, top: 0, width: "60%", transform: "rotate(-4deg)" }}>
            <Tape color="var(--teal-100)" style={{ top: -10, left: "36%", transform: "rotate(-6deg)" }} />
            <PhotoFrame src="assets/photos/jessica-headshot-chair.jpg" alt="Jessica Keogh smiling in her power wheelchair, wearing a pink floral top, in a bright closet with shoes on the shelves" ratio="4/5" frame="transparent" />
          </div>
          <div className="taped-photo" style={{ right: 0, top: "16%", width: "46%", transform: "rotate(5deg)" }}>
            <PhotoFrame src="assets/photos/harrisburg-fountain-2021.jpg" alt="Jessica and a friend flexing their arms in front of the fountain at the PA Capitol on advocacy day" ratio="4/5" frame="transparent" />
          </div>
          <div className="taped-photo" style={{ left: "28%", bottom: 0, width: "44%", transform: "rotate(-2deg)", zIndex: 2 }}>
            <Tape color="var(--pink-200)" style={{ top: -10, left: "30%", transform: "rotate(5deg)" }} />
            <PhotoFrame src="assets/photos/picnic-friends-2022.jpg" alt="Two women in power wheelchairs smiling together under the pavilion at the summer picnic" ratio="1/1" frame="transparent" />
          </div>
          <div aria-hidden="true" className="fama-deco" style={{ left: "-4%", bottom: "22%", color: "var(--pink-500)", transform: "rotate(-14deg)" }}>
            <Icon name="heart" size={40} fill="currentColor" />
          </div>
          <img src={asset("assets/logos/fama-heart-sticker.png")} alt="" aria-hidden="true" className="fama-deco"
            style={{ right: "2%", top: "-8%", width: "24%", height: "auto", transform: "rotate(10deg)", zIndex: 3, filter: "drop-shadow(0 6px 12px rgba(40,80,36,.25))" }} />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Story highlights row ---------------- */
function Highlights({ onOpen }: { onOpen: (i: number) => void }) {
  return (
    <section className="band" style={{ background: "var(--white)" }}>
      <Wave color="var(--teal-100)" />
      <div className="wrap" style={{ padding: "28px 24px", display: "flex", alignItems: "center", gap: 28, overflowX: "auto" }}>
        <span style={{ flex: "none", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, lineHeight: "20px", color: "var(--ink-muted)", writingMode: "vertical-rl", transform: "rotate(180deg)" }}>Highlights</span>
        {HIGHLIGHTS.map((hl, i) => (
          <button key={hl.label} type="button" className="hl-btn" onClick={() => onOpen(i)} aria-label={"Open story: " + hl.label}
            style={{ flex: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 10, background: "none", border: 0, padding: 0, cursor: "pointer", color: "var(--ink)" }}>
            <span style={{ width: 96, height: 96, borderRadius: "50%", padding: 4, background: hl.ring, display: "block", boxSizing: "border-box" }}>
              <img src={asset(hl.src)} alt="" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover", border: "3px solid var(--white)", boxSizing: "border-box", display: "block" }} />
            </span>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, lineHeight: "20px" }}>{hl.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Mission sticky note ---------------- */
function Mission() {
  return (
    <section className="band" style={{ background: "var(--teal-100)", overflow: "hidden" }}>
      <Wave color="var(--pink-200)" />
      <Shape style={{ left: -90, top: -70, width: 300, aspectRatio: "1", background: "var(--white)", borderRadius: blobA, opacity: 0.7 }} />
      <Shape style={{ right: -60, bottom: -110, width: 280, aspectRatio: "1", background: "var(--teal-500)", borderRadius: blobB, opacity: 0.35 }} />
      <Shape style={{ right: "12%", top: 40, width: 90, aspectRatio: "1", border: "3px dashed var(--teal-700)", borderRadius: "50%", opacity: 0.4 }} />
      <div className="wrap" style={{ maxWidth: 960, padding: "96px 24px", display: "flex", flexDirection: "column", gap: 20, alignItems: "center", textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, color: "var(--pink-500)" }}>
          <Icon name="heart" size={18} fill="currentColor" />
          <Eyebrow>Our mission</Eyebrow>
          <Icon name="heart" size={18} fill="currentColor" />
        </div>
        <div style={{ position: "relative", background: "var(--peach-200)", padding: "48px 40px 40px", borderRadius: "4px 4px 28px 4px", boxShadow: "0 14px 28px rgba(94,26,64,.16)", transform: "rotate(-1.2deg)", display: "flex", flexDirection: "column", gap: 18, maxWidth: 860 }}>
          <Tape style={{ top: -12, left: "50%", marginLeft: -60, width: 120, height: 26, opacity: 1, transform: "rotate(-3deg)" }} />
          <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(28px,3.6vw,44px)", lineHeight: 1.18, letterSpacing: "-.01em", margin: 0, textWrap: "balance" } as React.CSSProperties}>
            To educate, advocate, and create change surrounding issues of access and equality for people with disabilities while empowering people with disabilities to realize their strengths.
          </p>
          <p className="body" style={{ maxWidth: "56ch" }}>We help people live independent, self-determined lives, and we equip our community to become fierce advocates.</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- What we do (numbered list) ---------------- */
function WhatWeDo() {
  return (
    <section className="band-clip" style={{ background: "var(--pink-200)" }}>
      <Sparkle size={34} color="var(--pink-700)" style={{ left: "46%", top: 36 }} />
      <Swirl size={56} color="var(--teal-700)" style={{ right: -14, bottom: -10 }} />
      <Doodle name="pencil" size={120} color="var(--pink-400)" rotate={14} style={{ right: -34, top: "46%" }} />
      <Doodle name="book-open" size={110} color="var(--teal-500)" rotate={-12} style={{ left: -40, bottom: 30 }} />
      <Wave color="var(--pink-100)" />
      <div className="wrap" style={{ padding: "80px 24px", display: "flex", flexDirection: "column", gap: 40 }}>
        <div className="head-row">
          <SectionTitle squiggle="var(--teal-500)">What we do</SectionTitle>
          <Button variant="ghost" iconRight="arrow-right" to={hrefFor("Programs")}>All programs</Button>
        </div>
        <ol style={{ listStyle: "none", margin: 0, padding: 0, borderTop: "2px solid var(--ink)" }}>
          {PROGRAMS.map((p) => (
            <li key={p.n} style={{ borderBottom: "1px solid var(--line-strong)" }}>
              <Link to={hrefFor(p.page)} className="program-row" style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "8px 28px", padding: "28px 12px", textDecoration: "none", color: "var(--ink)", borderRadius: 8 }}>
                <span style={{ flex: "0 0 48px", position: "relative", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color: "var(--pink-700)", fontVariantNumeric: "lining-nums", textAlign: "center", padding: "4px 0" }}>
                  <svg aria-hidden="true" className="fama-deco" viewBox="0 0 220 60" preserveAspectRatio="none" style={{ left: -2, top: -6, width: "calc(100% + 4px)", height: "calc(100% + 12px)", overflow: "visible" }}>
                    <path d="M30 8 C 60 2, 210 6, 212 30 C 214 56, 40 58, 12 40 C -4 28, 20 6, 60 6" style={{ fill: "none", stroke: "var(--pink-700)", strokeWidth: 2, strokeLinecap: "round", vectorEffect: "non-scaling-stroke" }} />
                  </svg>
                  {p.n}
                </span>
                <span style={{ flex: "1 1 280px", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(24px,3vw,34px)", lineHeight: 1.1 }}>{p.title}</span>
                <span style={{ flex: "1 1 320px", fontSize: 18, lineHeight: "28px" }}>{p.text}</span>
                <span style={{ flex: "none", color: "var(--pink-700)", alignSelf: "center" }}><Icon name="arrow-up-right" size={28} /></span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- How Jess got here (scrapbook cards) ---------------- */
function HerStory() {
  return (
    <section className="band-clip" style={{ background: "var(--pink-100)" }}>
      <Sparkle size={30} color="var(--teal-500)" style={{ right: "22%", top: 44 }} />
      <Doodle name="apple" size={84} color="var(--pink-400)" rotate={-10} style={{ left: -28, top: "55%" }} />
      <Wave color="var(--surface)" />
      <Shape style={{ right: -140, top: -120, width: 420, aspectRatio: "1", background: "var(--pink-200)", borderRadius: blobB }} />
      <Shape style={{ left: "4%", bottom: 30, width: 120, aspectRatio: "1", border: "3px dashed var(--pink-400)", borderRadius: "50%" }} />
      <div className="wrap" style={{ padding: "80px 24px 88px", display: "flex", flexDirection: "column", gap: 40 }}>
        <div className="head-row">
          <SectionTitle eyebrow={<Eyebrow>Her story</Eyebrow>} squiggle="var(--pink-400)">How Jess got here</SectionTitle>
          <Button variant="ghost" iconRight="arrow-right" to={hrefFor("About")}>The full story</Button>
        </div>
        <div tabIndex={0} role="region" aria-label="Jessica's story, scroll sideways for more"
          style={{ display: "grid", gridAutoFlow: "column", gridAutoColumns: "minmax(280px,340px)", gap: 28, overflowX: "auto", scrollSnapType: "x mandatory", padding: "16px 8px 28px", margin: "0 -8px", borderRadius: "var(--radius-lg)" }}>
          {STORY.map((c) => (
            <article key={c.when} className="ink-card" style={{ scrollSnapAlign: "start", padding: "14px 14px 24px", display: "flex", flexDirection: "column", gap: 14, position: "relative", transform: `rotate(${c.tilt}deg)` }}>
              <Tape style={{ top: -10, left: "50%", marginLeft: -44, transform: "rotate(-3deg)" }} />
              <img src={asset(c.src)} alt={c.alt} style={{ display: "block", width: "100%", aspectRatio: "4/3", objectFit: "cover", borderRadius: 16 }} />
              <div style={{ padding: "0 8px", display: "flex", flexDirection: "column", gap: 8 }}>
                <PenCircle color="var(--teal-500)" style={{ alignSelf: "flex-start", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, color: "var(--pink-700)", fontVariantNumeric: "lining-nums", padding: "2px 6px" }}
                  inset={{ position: "absolute", left: -8, top: -4, width: "calc(100% + 16px)", height: "calc(100% + 8px)" }}>
                  {c.when}
                </PenCircle>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 24, lineHeight: "30px", margin: 0 }}>{c.title}</h3>
                <p style={{ fontSize: 18, lineHeight: "27px", margin: 0 }}>{c.text}</p>
                {c.quote && <p className="quote-pink" style={{ fontSize: 18, lineHeight: "26px" }}>“{c.quote}”</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- From the feed ---------------- */
function FromTheFeed() {
  return (
    <section className="band-clip" style={{ background: "var(--surface)" }}>
      <Swirl size={52} color="var(--pink-400)" style={{ left: "38%", top: 40 }} />
      <Doodle name="graduation-cap" size={96} color="var(--teal-500)" rotate={12} style={{ right: -30, top: "50%" }} />
      <Doodle name="ruler" size={72} color="var(--pink-400)" rotate={-16} style={{ left: -24, bottom: "30%" }} />
      <Wave color="var(--teal-100)" />
      <div className="wrap" style={{ padding: "80px 24px", display: "flex", flexDirection: "column", gap: 40 }}>
        <div className="head-row">
          <SectionTitle eyebrow={<Eyebrow>@faithabovemyability</Eyebrow>} squiggle="var(--pink-400)">From the feed</SectionTitle>
          <Button variant="secondary" icon="instagram" href={INSTAGRAM}>Follow us</Button>
        </div>
        <FeedGrid />
      </div>
    </section>
  );
}

/* ---------------- Reviews ---------------- */
const AVATAR_BG = ["var(--pink-200)", "var(--peach-200)", "var(--teal-100)", "var(--pink-100)"];

function Reviews() {
  const [all, setAll] = useState(false);
  const shown = REVIEWS.filter((_, i) => all || FEATURED_REVIEWS.includes(i));
  return (
    <section className="band-clip" style={{ background: "var(--teal-100)", backgroundImage: "radial-gradient(rgba(255,255,255,.8) 3px,transparent 3.5px)", backgroundSize: "30px 30px" }}>
      <Sparkle size={36} color="var(--pink-500)" style={{ left: "52%", top: 56 }} />
      <Sparkle size={24} color="var(--forest-800)" style={{ left: "6%", bottom: 46 }} />
      <Doodle name="pencil-line" size={110} color="var(--pink-400)" rotate={-8} style={{ right: -36, top: "30%" }} />
      <Wave color="var(--pink-100)" />
      <Shape style={{ right: -100, top: -80, width: 320, aspectRatio: "1", background: "var(--white)", opacity: 0.6, borderRadius: blobC }} />
      <div className="wrap" style={{ padding: "88px 24px", display: "flex", flexDirection: "column", gap: 40 }}>
        <div className="head-row">
          <div className="stack" style={{ gap: 14 }}>
            <PenCircle color="var(--pink-700)" strokeWidth={2.5} style={{ transform: "rotate(-3deg)", alignSelf: "flex-start", padding: "6px 10px" }}
              inset={{ position: "absolute", left: -10, top: -4, width: "calc(100% + 20px)", height: "calc(100% + 8px)" }}>
              <Badge tone="berry">100% recommend · 7 reviews</Badge>
            </PenCircle>
            <h2 className="h-big">Don't just take our word for it</h2>
            <Squiggle color="var(--pink-500)" />
          </div>
          <span style={{ fontSize: 16, lineHeight: "24px", color: "var(--ink-muted)" }}>Reviews from our Facebook page</span>
        </div>
        <div style={{ columns: "3 300px", columnGap: 24 }}>
          {shown.map((r, i) => (
            <figure key={r.name} style={{ breakInside: "avoid", margin: "0 0 24px", background: "var(--surface-raised)", border: "2px solid var(--ink)", borderRadius: "var(--radius-lg)", boxShadow: "5px 5px 0 var(--ink)", padding: 22, display: "flex", flexDirection: "column", gap: 14 }}>
              <blockquote style={{ margin: 0, lineHeight: 1.5, fontSize: r.big ? 30 : 18, fontFamily: r.big ? "var(--font-display)" : "var(--font-body)", fontWeight: r.big ? 700 : 400 }}>{r.text}</blockquote>
              <figcaption style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span aria-hidden="true" style={{ width: 40, height: 40, borderRadius: "50%", background: AVATAR_BG[i % 4], display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, color: "var(--ink)", flex: "none" }}>
                  {r.name.split(" ").map((w) => w[0]).join("")}
                </span>
                <span className="stack">
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, lineHeight: "20px" }}>{r.name}</span>
                  <span style={{ fontSize: 14, lineHeight: "18px", color: "var(--ink-muted)" }}>{r.date}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div>
          <Button variant="secondary" iconRight={all ? "chevron-up" : "chevron-down"} onClick={() => setAll(!all)}>{all ? "Show fewer" : "See all 7 reviews"}</Button>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Donate band ---------------- */
function DonateBand() {
  return (
    <section className="band" style={{ background: "var(--pink-100)", backgroundImage: "repeating-linear-gradient(transparent 0 37px,rgba(255,255,255,.9) 37px 39px)", overflow: "hidden" }}>
      <Wave color="var(--surface)" />
      <Shape style={{ right: -80, top: -90, width: 300, aspectRatio: "1", background: "var(--pink-200)", borderRadius: blobA }} />
      <Shape style={{ right: "18%", bottom: 24, width: 70, aspectRatio: "1", border: "3px dashed var(--pink-700)", borderRadius: "50%", opacity: 0.35 }} />
      <div className="wrap" style={{ padding: "80px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 32, flexWrap: "wrap" }}>
        <div className="stack" style={{ gap: 12, maxWidth: 620 }}>
          <div style={{ transform: "rotate(-3deg)", alignSelf: "flex-start" }}><Badge tone="pop">Donate</Badge></div>
          <h2 className="h-section">Help us restart</h2>
          <Squiggle color="var(--teal-500)" />
          <p className="lead">Give money or equipment. Every gift goes to people with disabilities and their families.</p>
        </div>
        <div className="row-wrap">
          <Button variant="donate" to={hrefFor("Donate")}>Donate</Button>
          <Button variant="secondary" to={hrefFor("Supply Closet")}>Give equipment</Button>
        </div>
      </div>
    </section>
  );
}

/* ---------------- As seen in ---------------- */
const PRESS = [
  { name: "Vogue", href: "https://www.vogue.com/article/adaptive-fashion-show-at-nyfw", italic: true, tilt: -2 },
  { name: "The New York Times", href: "https://www.nytimes.com/2022/08/25/style/marriage-equality-disabled-people.html", italic: true, tilt: 1.5 },
  { name: "Return on Generosity", href: "https://bridgebetween.com/episode-52-jessica-keogh-accessible-voices", italic: false, tilt: -1 },
];

function AsSeenIn() {
  return (
    <section style={{ background: "var(--surface)" }}>
      <div className="wrap" style={{ padding: "40px 24px", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
        <Eyebrow color="var(--ink-muted)">As seen in</Eyebrow>
        {PRESS.map((p) => (
          <a key={p.name} href={p.href} style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontStyle: p.italic ? "italic" : "normal", fontSize: 20, color: "var(--ink)", textDecoration: "none", background: "var(--surface-raised)", boxShadow: "var(--shadow-card)", borderRadius: "var(--radius-pill)", padding: "10px 22px", transform: `rotate(${p.tilt}deg)` }}>{p.name}</a>
        ))}
      </div>
    </section>
  );
}
