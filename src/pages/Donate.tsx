import { Badge, BrushHighlight, Button, PhotoFrame, PullQuote } from "../ds";
import { Notebook, Wave } from "../components/deco";
import { DONATE_URL } from "../data/content";
import { hrefFor } from "../nav";
import { facebookShareUrl, openFacebookShare } from "../share";

export default function Donate() {
  return (
    <div>
      <section className="band" style={{ background: "var(--surface)", overflow: "hidden" }}>
        <Notebook />
        <Wave color="var(--pink-100)" />
        <div className="wrap split" style={{ padding: "72px 24px 96px" }}>
          <div className="stack" style={{ gap: 24 }}>
            <h1 className="h-hero">Help us <BrushHighlight>restart</BrushHighlight></h1>
            <p className="lead" style={{ maxWidth: "52ch" }}>Your gift funds coaching stipends, keeps the supply closet stocked and brings our community together. We're truly grateful.</p>
            <div className="row-wrap">
              <Button variant="donate" href={DONATE_URL}>Give today</Button>
              <Button variant="secondary" to={hrefFor("Supply Closet")}>Give equipment</Button>
              <Button variant="ghost" icon="facebook" href={facebookShareUrl("/donate")} onClick={openFacebookShare("/donate")}>Share on Facebook</Button>
            </div>
          </div>
          <div style={{ position: "relative", width: "100%", maxWidth: 440, justifySelf: "center" }}>
            <div style={{ transform: "rotate(3deg)" }}>
              <PhotoFrame src="assets/photos/wheelchair-sleigh-2021.jpg" alt={"Jessica in her power wheelchair decked out as a red \"Merry Keogh\" sleigh with lights and gifts, next to a friend in a reindeer costume, in a school hallway"} ratio="4/5" frame="var(--peach-200)" />
            </div>
            <div style={{ position: "absolute", left: -12, bottom: 40, transform: "rotate(-6deg)" }}><Badge tone="berry">Love always wins</Badge></div>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--pink-100)" }}>
        <div className="wrap" style={{ maxWidth: 800, padding: "72px 24px" }}>
          <PullQuote cite="Jeremiah 29:11">"For I know the plans I have for you," declares the Lord, "plans to prosper you and not to harm you, plans to give you hope and a future."</PullQuote>
        </div>
      </section>
    </div>
  );
}
