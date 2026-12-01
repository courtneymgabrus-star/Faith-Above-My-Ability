import { Badge, BrushHighlight, Button, Card, PhotoFrame } from "../ds";
import { Notebook, Wave } from "../components/deco";
import { EMAIL, FORMS, LAW_STEPS } from "../data/content";
import { hrefFor } from "../nav";

const cardTitle = { fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 28, lineHeight: "34px", margin: 0 } as const;
const onDark = { color: "var(--white)" } as const;

export default function Programs() {
  return (
    <div>
      <section className="band" style={{ background: "var(--surface)", overflow: "hidden" }}>
        <Notebook />
        <Wave color="var(--pink-100)" />
        <div className="wrap" style={{ padding: "72px 24px 56px", display: "flex", flexDirection: "column", gap: 20 }}>
          <h1 className="h-hero">Help that fits <BrushHighlight>your life</BrushHighlight></h1>
          <p className="lead" style={{ maxWidth: "56ch" }}>Resources, coaching, equipment, advocacy and community. Pick what you need, and reach out if you're not sure where to start.</p>
        </div>
      </section>

      <section style={{ background: "var(--pink-100)" }}>
        <div className="wrap" style={{ padding: "72px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))", gap: 24 }}>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", top: -12, right: 20, zIndex: 1, transform: "rotate(5deg)" }}><Badge tone="pop">1:1 help</Badge></div>
            <Card band>
              <h2 style={cardTitle}>Connecting to resources</h2>
              <p className="body">One-on-one help finding services and support. Tell us what you need and we'll help you find it.</p>
              <div><Button variant="secondary" href={`mailto:${EMAIL}`}>Email us</Button></div>
            </Card>
          </div>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", top: -12, right: 20, zIndex: 1, transform: "rotate(-4deg)" }}><Badge tone="teal">Since Jan 2023</Badge></div>
            <Card band>
              <h2 style={cardTitle}>Life Coaching Stipend</h2>
              <p className="body">Stipends to work with certified disability life coaches. We match you with the coach who fits you best.</p>
              <div><Button href={FORMS.stipend}>Apply for a stipend</Button></div>
            </Card>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--berry-900)", color: "var(--white)" }}>
        <div className="wrap" style={{ padding: "96px 24px", display: "flex", flexDirection: "column", gap: 56 }}>
          <div className="split">
            <div className="stack" style={{ gap: 22 }}>
              <div style={{ transform: "rotate(-3deg)", alignSelf: "flex-start" }}><Badge tone="pop">SB 156 → Act 69</Badge></div>
              <h2 className="h-big" style={onDark}>The law she helped pass</h2>
              <p className="lead" style={{ maxWidth: "52ch", ...onDark }}>In Pennsylvania, many workers with disabilities had to choose: earn more, save or get married, or keep the medical assistance that helps them live and work. Jessica decided that wasn't okay.</p>
              <p className="body" style={{ maxWidth: "52ch", ...onDark }}>For her, it meant being able to keep the job she loves while still getting help to shower and dress for work.</p>
              <p className="body" style={{ maxWidth: "52ch", ...onDark }}>We also run an annual disability employment webinar, a mental health panel and disability awareness trainings for organizations.</p>
            </div>
            <div style={{ position: "relative", width: "100%", maxWidth: 500, justifySelf: "center", aspectRatio: "1/1" }}>
              <div style={{ position: "absolute", left: 0, top: 0, width: "62%", transform: "rotate(-4deg)" }}>
                <PhotoFrame src="assets/photos/capitol-sb156-2021.jpg" alt={"Jessica and a friend smiling in the PA Capitol rotunda, holding signs that read \"I want to keep working but without SB156 I can't\" and \"We all lose by excluding disabled people from work and marriage!\""} ratio="1/1" />
              </div>
              <div style={{ position: "absolute", right: 0, bottom: 0, width: "50%", transform: "rotate(5deg)" }}>
                <PhotoFrame src="assets/photos/harrisburg-fountain-2021.jpg" alt="Jessica and a friend flexing their arms in front of the fountain at the PA Capitol on advocacy day" ratio="4/5" frame="var(--peach-200)" />
              </div>
              <div style={{ position: "absolute", left: "4%", bottom: "8%", transform: "rotate(-6deg)", background: "var(--white)", color: "var(--ink)", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 17, lineHeight: "23px", padding: "12px 16px", borderRadius: 16, boxShadow: "var(--shadow-card)", maxWidth: 200 }}>
                “I want to keep working but without SB156 I can't.”
              </div>
            </div>
          </div>

          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 20 }}>
            {LAW_STEPS.map((l) => (
              <li key={l.title} style={{ background: "var(--surface-raised)", color: "var(--ink)", borderRadius: "var(--radius-lg)", padding: 24, boxShadow: "6px 6px 0 var(--pink-500)", display: "flex", flexDirection: "column", gap: 10 }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, lineHeight: "20px", color: "var(--pink-700)", fontVariantNumeric: "lining-nums" }}>{l.when}</span>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, lineHeight: "28px", margin: 0 }}>{l.title}</h3>
                <p style={{ margin: 0, fontSize: 17, lineHeight: "26px" }}>{l.text}</p>
              </li>
            ))}
          </ol>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: 32, alignItems: "center", borderTop: "1px solid rgba(247,201,223,.3)", paddingTop: 40 }}>
            <div className="stack" style={{ gap: 14 }}>
              <h3 style={{ ...cardTitle, ...onDark }}>What Act 69 was passed to do</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <div style={{ transform: "rotate(-2deg)" }}><Badge tone="pink">Earn more</Badge></div>
                <div style={{ transform: "rotate(2deg)" }}><Badge tone="teal">Save money</Badge></div>
                <div style={{ transform: "rotate(-1deg)" }}><Badge tone="pop">Get married</Badge></div>
                <div style={{ transform: "rotate(3deg)" }}><Badge tone="pink">Keep medical assistance</Badge></div>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: 17, lineHeight: "26px", color: "var(--pink-200)", maxWidth: "56ch" }}>
              Where things stand: in January 2022, Jessica wrote that full implementation was on hold during the federal public health emergency. Her post "Legislation, sausage, and 2nd class citizens" tells the story in her words.
            </p>
          </div>
          <div className="row-wrap">
            <Button variant="light" href={FORMS.training}>Book a training</Button>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--teal-100)" }}>
        <div className="wrap" style={{ padding: "72px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 32, flexWrap: "wrap" }}>
          <div className="stack" style={{ gap: 12, maxWidth: 620 }}>
            <h2 className="h-sub">Need equipment?</h2>
            <p className="lead">Donated equipment goes to people who need it, anywhere in the US.</p>
          </div>
          <Button variant="secondary" iconRight="arrow-right" to={hrefFor("Supply Closet")}>Visit the closet</Button>
        </div>
      </section>
    </div>
  );
}
