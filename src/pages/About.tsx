import { useState, type CSSProperties } from "react";
import { Badge, BrushHighlight, PhotoFrame, TimelineItem } from "../ds";
import { Notebook, Shape, Wave } from "../components/deco";
import { MD_FAQ, TIMELINE } from "../data/content";
import { asset } from "../nav";

export default function About() {
  const [mdOpen, setMdOpen] = useState(0);
  return (
    <div>
      <section className="band" style={{ background: "var(--surface)", overflow: "hidden" }}>
        <Notebook />
        <Wave color="var(--pink-100)" />
        <div className="wrap split" style={{ padding: "72px 24px 96px" }}>
          <div className="stack" style={{ gap: 24 }}>
            <div style={{ transform: "rotate(-3deg)", alignSelf: "flex-start" }}><Badge tone="teal">Ms. Wheelchair PA 2021</Badge></div>
            <h1 className="h-hero">Meet <BrushHighlight>Jessica</BrushHighlight></h1>
            <p className="lead" style={{ maxWidth: "56ch" }}>Dr. Jessica Keogh, M.Ed has had an undiagnosed variant of muscular dystrophy since birth. Doctors and two rounds of genetic testing never found an answer, so she decided:</p>
            <p className="quote-pink" style={{ fontSize: "clamp(26px,3vw,34px)", lineHeight: 1.2, maxWidth: "22ch" }}>“I'm basically a unicorn, and unicorns are amazing!”</p>
          </div>
          <div style={{ position: "relative", width: "100%", maxWidth: 500, justifySelf: "center", aspectRatio: "1/1" }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: "64%", transform: "rotate(-3deg)" }}>
              <PhotoFrame src="assets/photos/jessica-selfie.jpg" alt="Close-up selfie of Jessica smiling big in green glasses, sitting in her car" ratio="1/1" />
            </div>
            <div style={{ position: "absolute", right: 0, bottom: 0, width: "54%", transform: "rotate(4deg)" }}>
              <PhotoFrame src="assets/photos/ms-wheelchair-pa-ambassador-2021.jpg" alt="Jessica smiling at home in a navy floral dress and her Ms. Wheelchair Pennsylvania 2021 Ambassador sash" ratio="1/1" frame="var(--peach-200)" />
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--pink-100)" }}>
        <div className="wrap" style={{ padding: "80px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,360px),1fr))", gap: 56, alignItems: "start" }}>
          <div className="stack" style={{ gap: 20 }}>
            <h2 className="h-sub">The mission</h2>
            <p className="body" style={{ maxWidth: "60ch" }}>Faith Above My Ability's mission is to educate, advocate, and create change surrounding issues of access and equality for people with disabilities while empowering people with disabilities to realize their strengths.</p>
            <p className="body" style={{ maxWidth: "60ch" }}>She walks some and uses a power wheelchair to save her energy for what matters. She's a special education teacher, and post-secondary transition is her specialty. Her life verse is Jeremiah 29:11.</p>
            <p className="quote-pink" style={{ fontSize: 26, lineHeight: 1.25 }}>“My faith is truly above my ability!”</p>
          </div>
          <div className="stack" style={{ gap: 20 }}>
            <h2 className="h-sub">The timeline</h2>
            <ul style={{ margin: 0, padding: 0 }}>
              {TIMELINE.map(([date, text], i) => <TimelineItem key={date} date={date} last={i === TIMELINE.length - 1}>{text}</TimelineItem>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="band" style={{ background: "var(--teal-100)", overflow: "hidden" }}>
        <Shape style={{ left: -120, top: 120, width: 320, aspectRatio: "1", background: "var(--white)", opacity: 0.7, borderRadius: "58% 42% 55% 45% / 48% 60% 40% 52%" }} />
        <div className="wrap split" style={{ padding: "96px 24px", alignItems: "start" }}>
          <div className="stack" style={{ gap: 22 }}>
            <div style={{ transform: "rotate(-3deg)", alignSelf: "flex-start" }}><Badge tone="teal">Muscular dystrophy</Badge></div>
            <h2 className="h-big">Let's talk about <BrushHighlight>MD</BrushHighlight></h2>
            <p className="lead" style={{ maxWidth: "52ch" }}>Muscular dystrophy (MD) is a group of genetic conditions that weaken muscles over time. There are many types, and MD can look really different from one person to the next.</p>
            <div style={{ background: "var(--surface-raised)", border: "2px solid var(--ink)", boxShadow: "6px 6px 0 var(--pink-500)", borderRadius: "var(--radius-lg)", padding: 24, display: "flex", flexDirection: "column", gap: 12, maxWidth: 520 }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 24, lineHeight: "30px", margin: 0 }}>Jess's MD is one of a kind</h3>
              <p className="body">Jessica has had an undiagnosed, unknown variant of muscular dystrophy since birth. Doctors and two rounds of genetic testing never found an answer. So she named it herself:</p>
              <p className="quote-pink" style={{ fontSize: 24, lineHeight: "30px" }}>“I'm basically a unicorn, and unicorns are amazing!”</p>
            </div>
          </div>
          <div className="stack" style={{ gap: 14 }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 28, lineHeight: "34px", margin: "0 0 6px" }}>Questions people ask</h3>
            {MD_FAQ.map(([q, a], i) => {
              const open = mdOpen === i;
              const id = `md-faq-${i}`;
              return (
                <div key={q} style={{ background: "var(--surface-raised)", border: "2px solid var(--ink)", borderRadius: 20, boxShadow: "4px 4px 0 var(--ink)", overflow: "hidden" }}>
                  <button type="button" className="faq-btn" onClick={() => setMdOpen(open ? -1 : i)} aria-expanded={open} aria-controls={id} style={faqBtn(open)}>
                    <span>{q}</span>
                    <span aria-hidden="true" style={{ flex: "none", width: 36, height: 36, borderRadius: "50%", background: "var(--pink-700)", color: "var(--white)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, lineHeight: 1 }}>{open ? "−" : "+"}</span>
                  </button>
                  {open && <p id={id} style={{ margin: 0, padding: "4px 20px 20px", fontSize: 18, lineHeight: "28px" }}>{a}</p>}
                </div>
              );
            })}
            <p style={{ margin: "12px 0 0", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 26, lineHeight: "32px" }}>“My disability isn't the problem.”</p>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--surface)" }}>
        <div className="wrap" style={{ maxWidth: 800, padding: "80px 24px", display: "flex", flexDirection: "column", gap: 20, alignItems: "flex-start" }}>
          <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(28px,3.5vw,40px)", lineHeight: 1.15, margin: 0 }}>“I can do pretty much everything you can, but differently.”</p>
          <p className="body">Thank you for being here. We're so grateful for every person who has shown up for this community, and we can't wait for what's next.</p>
          <p className="body">xoxo,</p>
          <img src={asset("assets/logos/jessica-keogh-brush-signature.png")} alt="Dr. Jessica Keogh, M.Ed, written in script over a pink brush stroke" style={{ width: "100%", maxWidth: 420, height: "auto", display: "block" }} />
        </div>
      </section>
    </div>
  );
}

const faqBtn = (open: boolean): CSSProperties => ({
  width: "100%", minHeight: 64, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "16px 20px",
  background: open ? "var(--pink-100)" : "var(--surface-raised)", border: 0, cursor: "pointer", textAlign: "left",
  fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, lineHeight: "26px", color: "var(--ink)",
});
