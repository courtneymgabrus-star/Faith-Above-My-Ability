import { Badge, BrushHighlight, Button, Eyebrow, PhotoFrame, ProgramCard } from "../ds";
import { Notebook, Wave } from "../components/deco";
import { FeedGrid } from "../components/interactive";
import { CHAT, EMAIL, EVENTS, FORMS, INSTAGRAM } from "../data/content";
import { asset } from "../nav";

export default function Community() {
  return (
    <div>
      <section className="band" style={{ background: "var(--surface)", overflow: "hidden" }}>
        <Notebook />
        <Wave color="var(--pink-100)" />
        <div className="wrap split" style={{ padding: "72px 24px 96px" }}>
          <div className="stack" style={{ gap: 24 }}>
            <div style={{ transform: "rotate(-3deg)", alignSelf: "flex-start" }}><Badge tone="pop">Community &amp; events</Badge></div>
            <h1 className="h-hero">Community is <BrushHighlight>everything</BrushHighlight></h1>
            <p className="lead" style={{ maxWidth: "52ch" }}>Our summer picnic, movie nights and community groups bring families together over shared experiences.</p>
            <div className="row-wrap">
              <Button href={FORMS.group}>Join a community group</Button>
              <Button variant="secondary" href={FORMS.mens}>Men's group sign-up</Button>
            </div>
          </div>
          <div style={{ position: "relative", width: "100%", maxWidth: 540, justifySelf: "center", aspectRatio: "1/0.95" }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: "78%", transform: "rotate(-2deg)" }}>
              <PhotoFrame src="assets/photos/picnic-group-2022.jpg" alt="About 40 people, many using power wheelchairs, gathered at picnic tables under a park pavilion at the 2022 summer picnic" ratio="4/3" />
            </div>
            <div style={{ position: "absolute", right: 0, bottom: 0, width: "44%", transform: "rotate(5deg)" }}>
              <PhotoFrame src="assets/photos/picnic-friends-2022.jpg" alt="Two women in power wheelchairs smiling together under the pavilion at the summer picnic" ratio="4/5" frame="var(--teal-100)" />
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--pink-100)" }}>
        <div className="wrap" style={{ padding: "80px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 24 }}>
          {EVENTS.map((e) => <ProgramCard key={e.title} icon={e.icon} title={e.title} linkLabel={e.link} href={e.href}>{e.text}</ProgramCard>)}
        </div>
      </section>

      <section style={{ background: "var(--surface)" }}>
        <div className="wrap" style={{ padding: "80px 24px", display: "flex", flexDirection: "column", gap: 40 }}>
          <div className="head-row">
            <div className="stack" style={{ gap: 8 }}>
              <Eyebrow>@faithabovemyability</Eyebrow>
              <h2 className="h-section">From the feed</h2>
            </div>
            <Button variant="secondary" icon="instagram" href={INSTAGRAM}>Follow us</Button>
          </div>
          <FeedGrid />
        </div>
      </section>

      <section style={{ background: "var(--peach-200)" }}>
        <div className="wrap" style={{ maxWidth: 1100, padding: "88px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: 56, alignItems: "center" }}>
          <div className="stack" style={{ gap: 20, alignItems: "flex-start" }}>
            <h2 className="h-big">Slide into our DMs</h2>
            <p className="lead" style={{ maxWidth: "44ch" }}>Questions about a program, the supply closet or a training? Message us. We'd love to hear from you.</p>
            <div className="row-wrap">
              <Button icon="instagram" href={INSTAGRAM}>DM on Instagram</Button>
              <Button variant="secondary" icon="mail" href={`mailto:${EMAIL}`}>Email us</Button>
            </div>
          </div>
          <div style={{ background: "var(--white)", border: "2px solid var(--ink)", borderRadius: 32, boxShadow: "8px 8px 0 var(--ink)", maxWidth: 420, width: "100%", justifySelf: "center", overflow: "hidden" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 18px", borderBottom: "1px solid var(--line)" }}>
              <img src={asset("assets/logos/fama-heart-mark.png")} alt="" style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--pink-100)", objectFit: "contain", padding: 3, boxSizing: "border-box" }} />
              <div className="stack">
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, lineHeight: "20px" }}>Jess</span>
                <span style={{ fontSize: 14, lineHeight: "18px", color: "var(--ink-muted)" }}>Faith Above My Ability</span>
              </div>
            </div>
            <div style={{ padding: "20px 16px 24px", display: "flex", flexDirection: "column", gap: 10 }}>
              {CHAT.map((m, i) => m.me ? (
                <p key={i} style={{ alignSelf: "flex-end", maxWidth: "78%", margin: 0, background: "var(--pink-700)", color: "var(--white)", padding: "10px 16px", borderRadius: "20px 20px 6px 20px", fontSize: 17, lineHeight: "24px" }}>{m.text}</p>
              ) : (
                <p key={i} style={{ alignSelf: "flex-start", maxWidth: "82%", margin: 0, background: "var(--pink-100)", color: "var(--ink)", padding: "10px 16px", borderRadius: "20px 20px 20px 6px", fontSize: 17, lineHeight: "24px" }}>{m.text}</p>
              ))}
              <span style={{ alignSelf: "flex-end", fontSize: 13, color: "var(--ink-muted)" }}>Delivered</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
