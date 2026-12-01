import { Badge, BrushHighlight, Button, Card } from "../ds";
import { Notebook, Wave } from "../components/deco";
import { CLOSET_STEPS, EMAIL, FORMS } from "../data/content";

export default function SupplyCloset() {
  return (
    <div>
      <section className="band" style={{ background: "var(--surface)", overflow: "hidden" }}>
        <Notebook />
        <Wave color="var(--teal-100)" />
        <div className="wrap" style={{ padding: "72px 24px", display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ transform: "rotate(-3deg)", alignSelf: "flex-start" }}><Badge tone="teal">Medical Supply Closet</Badge></div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px,6vw,72px)", lineHeight: 1, letterSpacing: "-.02em", fontWeight: 700, margin: 0, maxWidth: "18ch", textWrap: "balance" } as React.CSSProperties}>
            Having a disability is <BrushHighlight>expensive</BrushHighlight>, so we want to help.
          </h1>
          <p className="lead" style={{ maxWidth: "56ch" }}>Local donors give equipment they no longer need, and we pass it on to people who need it. We ship anywhere in the US.</p>
          <div className="row-wrap">
            <Button href={FORMS.equipment}>Request equipment</Button>
            <Button variant="secondary" href={`mailto:${EMAIL}?subject=Equipment%20donation`}>Give equipment</Button>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--teal-100)" }}>
        <div className="wrap" style={{ padding: "80px 24px", display: "flex", flexDirection: "column", gap: 32 }}>
          <h2 className="h-sub">How it works</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 24 }}>
            {CLOSET_STEPS.map((s) => (
              <Card key={s.n}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 72, lineHeight: 0.9, color: "var(--teal-700)", fontVariantNumeric: "lining-nums" }}>{s.n}</span>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 24, lineHeight: "30px", margin: 0 }}>{s.title}</h3>
                <p className="body">{s.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
