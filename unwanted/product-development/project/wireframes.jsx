/* AI-Solutions Wireframe Exploration
   Sections render top-to-bottom with variations side-by-side.
*/

const { useState, useEffect, useMemo } = React;

/* ========== PRIMITIVES ========== */

function Frame({ label, variation, children, height, dock = true }) {
  return (
    <div className="frame" style={{ width: "766px" }}>
      <span className="label">{label}</span>
      {variation && <span className="vlabel">{variation}</span>}
      <div className="canvas" style={{ minHeight: height || 320 }}>
        {children}
        {dock && <FloatingDock />}
      </div>
    </div>);

}

function Browser({ url = "ai-solutions.com" }) {
  return (
    <div className="browser">
      <span className="dot" /><span className="dot" /><span className="dot" />
      <span className="url">{url}</span>
    </div>);

}

function Nav({ active = "Home" }) {
  const links = ["Home", "Solutions", "Cases", "Testimonials", "Blog", "Gallery", "Contact"];
  return (
    <div className="navbar">
      <span className="logo">AI<span style={{ color: 'var(--accent)' }}>·</span>Solutions</span>
      <span className="navlinks">
        {links.map((l) =>
        <span key={l} style={{
          fontWeight: l === active ? 700 : 400,
          color: l === active ? 'var(--ink)' : 'var(--ink-soft)',
          borderBottom: l === active ? '2px solid var(--accent)' : 'none',
          paddingBottom: 2
        }}>{l}</span>
        )}
      </span>
      <span className="cta">Book demo</span>
    </div>);

}

function Img({ label, h = 100, style }) {
  return <div className="img-ph" data-label={label} style={{ height: h, ...style }} />;
}

// Floating chatbot bubble + folder/resources affordance — persistent on every page
function FloatingDock({ bottom = 14, right = 14, note }) {
  return (
    <div style={{ position: 'absolute', right, bottom, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end', zIndex: 5 }}>
      {/* Folder / resources */}
      <div title="Resources" style={{
        width: 36, height: 30, border: '2px solid var(--ink)', background: '#fff',
        boxShadow: '2px 2px 0 var(--ink)', position: 'relative'
      }}>
        <div style={{ position: 'absolute', top: -6, left: 4, width: 14, height: 6, border: '2px solid var(--ink)', borderBottom: 'none', background: '#fff' }} />
        <div style={{ position: 'absolute', inset: '6px 4px 4px', display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div style={{ height: 2, background: 'var(--ink-faint)' }} />
          <div style={{ height: 2, background: 'var(--ink-faint)', width: '70%' }} />
          <div style={{ height: 2, background: 'var(--ink-faint)', width: '85%' }} />
        </div>
      </div>
      {/* Chatbot circle */}
      <div title="Chat" style={{
        width: 44, height: 44, borderRadius: '50%', border: '2px solid var(--ink)',
        background: 'var(--accent)', color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '3px 3px 0 var(--ink)', position: 'relative',
        fontFamily: 'Caveat', fontWeight: 700, fontSize: 18
      }}>
        {/* speech bubble glyph */}
        <svg viewBox="0 0 24 24" width="22" height="22" style={{ display: 'block' }}>
          <path d="M4 5 Q4 3 6 3 L18 3 Q20 3 20 5 L20 14 Q20 16 18 16 L11 16 L7 19 L7 16 L6 16 Q4 16 4 14 Z"
          fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="9" cy="9.5" r="1.1" fill="#fff" />
          <circle cx="12" cy="9.5" r="1.1" fill="#fff" />
          <circle cx="15" cy="9.5" r="1.1" fill="#fff" />
        </svg>
        {/* unread dot */}
        <div style={{ position: 'absolute', top: -2, right: -2, width: 12, height: 12, borderRadius: '50%', background: '#fff', border: '2px solid var(--ink)' }} />
      </div>
      {note &&
      <div className="annot" style={{ position: 'absolute', right: 54, bottom: 6, whiteSpace: 'nowrap' }}>{note}</div>
      }
    </div>);

}

function HLine({ w = "70%" }) {return <div className="h-line" style={{ width: w }} />;}
function PLines({ count = 3, lastShort = true }) {
  return (
    <div className="stack" style={{ "--gap": "5px" }}>
      {Array.from({ length: count }).map((_, i) =>
      <div key={i} className="p-line" style={{ width: lastShort && i === count - 1 ? '60%' : '95%' }} />
      )}
    </div>);

}

function Annot({ children, x, y, arrow }) {
  // arrow is e.g. {dx:-30,dy:20}
  return (
    <div className="annot" style={{ left: x, top: y, width: "366px", height: "182px" }}>
      {arrow &&
      <svg width={Math.abs(arrow.dx) + 6} height={Math.abs(arrow.dy) + 6}
      style={{ position: 'absolute', left: arrow.dx < 0 ? arrow.dx - 2 : 0, top: arrow.dy < 0 ? arrow.dy - 2 : 0, pointerEvents: 'none' }}>
          <path d={`M 3 3 Q ${arrow.dx / 2} ${arrow.dy / 2}, ${arrow.dx} ${arrow.dy}`}
        stroke="var(--accent)" strokeWidth="1.5" fill="none"
        markerEnd="url(#arr)" />
          <defs>
            <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="var(--accent)" />
            </marker>
          </defs>
        </svg>
      }
      <span style={{ position: 'relative' }}>{children}</span>
    </div>);

}

/* ========== SECTION SHELL ========== */

function Section({ num, title, tag, intro, cols = 3, children }) {
  return (
    <section className="section" data-screen-label={`${num} ${title}`}>
      <header className="section-head">
        <span className="num">{num}</span>
        <h2>{title}</h2>
        <span className="tag">{tag}</span>
      </header>
      {intro && <p className="section-intro">{intro}</p>}
      <div className={`vrow cols-${cols}`}>{children}</div>
    </section>);

}

/* ========== HOME PAGE VARIATIONS ========== */

function HomeA() {
  return (
    <Frame label="Home" variation="V1 · Classic hero" height={560}>
      <Browser />
      <Nav active="Home" />
      <div style={{ padding: 18 }}>
        <div className="row" style={{ alignItems: 'flex-start', gap: 24 }}>
          <div className="grow stack" style={{ "--gap": "10px" }}>
            <span className="pill">For digital workplaces</span>
            <div style={{ fontFamily: 'Caveat', fontSize: 34, fontWeight: 700, lineHeight: 1.05 }}>
              AI that gives every employee<br />a better workday.
            </div>
            <PLines count={3} />
            <div className="row" style={{ marginTop: 6 }}>
              <span className="btn primary">Book a demo</span>
              <span className="btn ghost">See solutions →</span>
            </div>
            <div className="row" style={{ marginTop: 12, gap: 14, fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--ink-soft)' }}>
              <span>SOC 2</span><span>·</span><span>GDPR</span><span>·</span><span>ISO 27001</span>
            </div>
          </div>
          <Img label="hero illustration" h={180} style={{ width: 240, flex: 'none' }} />
        </div>
        <div className="line" style={{ margin: '18px 0' }} />
        <div style={{ fontFamily: 'Caveat', fontSize: 18, color: 'var(--ink-soft)', marginBottom: 8 }}>Trusted by</div>
        <div className="row" style={{ gap: 18 }}>
          {["LOGO", "LOGO", "LOGO", "LOGO", "LOGO", "LOGO"].map((l, i) =>
          <div key={i} className="box dashed" style={{ flex: 1, textAlign: 'center', fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--ink-faint)', padding: '8px 0' }}>{l}</div>
          )}
        </div>
      </div>
      <Annot x={250} y={120} arrow={{ dx: -40, dy: -20 }}>One bold value prop ↖</Annot>
    </Frame>);

}

function HomeB() {
  return (
    <Frame label="Home" variation="V2 · Split + stats" height={560}>
      <Browser />
      <Nav active="Home" />
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', minHeight: 380 }}>
        <div style={{ padding: 18, borderRight: '2px solid var(--ink)' }}>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--ink-soft)', letterSpacing: '.1em' }}>AI · SOLUTIONS · 2026</div>
          <div style={{ fontFamily: 'Caveat', fontSize: 42, fontWeight: 700, lineHeight: 1, margin: '8px 0 12px' }}>
            Less friction.<br />More flow.
          </div>
          <PLines count={4} />
          <div className="row" style={{ marginTop: 14 }}>
            <span className="btn primary">Get started</span>
            <span className="btn ghost">Watch 2-min demo</span>
          </div>
        </div>
        <div className="stack" style={{ padding: 18, "--gap": "14px", background: '#f7f3ea' }}>
          {[["94%", "fewer support tickets"], ["3.2x", "faster onboarding"], ["12 min", "saved per employee/day"], ["48", "enterprises"]].map(([n, l], i) =>
          <div key={i} style={{ borderBottom: '1px dashed var(--ink-faint)', paddingBottom: 8 }}>
              <div style={{ fontFamily: 'Caveat', fontSize: 30, fontWeight: 700, color: 'var(--accent)' }}>{n}</div>
              <div style={{ fontFamily: 'Kalam', fontSize: 13, color: 'var(--ink-soft)' }}>{l}</div>
            </div>
          )}
        </div>
      </div>
      <div style={{ padding: 18, borderTop: '2px solid var(--ink)' }}>
        <div className="h-line" style={{ width: '30%', height: 10 }} />
        <div className="row" style={{ marginTop: 10, gap: 10 }}>
          {[1, 2, 3].map((i) => <div key={i} className="box" style={{ flex: 1, padding: 10 }}><HLine w="60%" /><div style={{ height: 6 }} /><PLines count={2} /></div>)}
        </div>
      </div>
      <Annot x={20} y={140} arrow={{ dx: 30, dy: -20 }}>Stats earn trust fast</Annot>
    </Frame>);

}

function HomeC() {
  return (
    <Frame label="Home" variation="V3 · Editorial" height={560}>
      <Browser />
      <Nav active="Home" />
      <div style={{ padding: '30px 18px 18px', textAlign: 'center' }}>
        <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--ink-soft)', letterSpacing: '.15em' }}>— ISSUE NO. 7 —</div>
        <div style={{ fontFamily: 'Caveat', fontSize: 54, fontWeight: 700, lineHeight: 0.95, margin: '10px 0' }}>
          The new shape<br />of work
        </div>
        <div style={{ fontFamily: 'Kalam', fontSize: 14, color: 'var(--ink-soft)', maxWidth: '60ch', margin: '0 auto' }}>
          A field report on AI for the digital employee experience — what we ship, who we help, why it matters.
        </div>
        <div className="row" style={{ justifyContent: 'center', marginTop: 14 }}>
          <span className="btn primary">Read the report</span>
          <span className="btn ghost">Talk to us</span>
        </div>
      </div>
      <div style={{ padding: '0 18px 18px' }}>
        <div className="line" />
        <div className="row" style={{ gap: 14, marginTop: 14, alignItems: 'flex-start' }}>
          {["Solutions", "Cases", "Insights"].map((t, i) =>
          <div key={t} style={{ flex: 1 }}>
              <Img label={t.toLowerCase()} h={90} />
              <div style={{ fontFamily: 'Caveat', fontSize: 22, fontWeight: 700, marginTop: 6 }}>{t}</div>
              <PLines count={2} />
              <div style={{ fontFamily: 'Caveat', fontSize: 16, color: 'var(--accent)', marginTop: 4 }}>Read more →</div>
            </div>
          )}
        </div>
      </div>
      <Annot x={300} y={170} arrow={{ dx: 0, dy: -24 }}>Magazine cover energy</Annot>
    </Frame>);

}

/* ========== SOLUTIONS ========== */

function SolutionsA() {
  return (
    <Frame label="Solutions" variation="V1 · Grid by industry" height={520}>
      <Browser url="ai-solutions.com/solutions" />
      <Nav active="Solutions" />
      <div style={{ padding: 18 }}>
        <div style={{ fontFamily: 'Caveat', fontSize: 32, fontWeight: 700 }}>Solutions for every team.</div>
        <PLines count={1} />
        <div className="row" style={{ marginTop: 12, gap: 6, flexWrap: 'wrap' }}>
          {["All", "Finance", "Healthcare", "Retail", "Logistics", "Public sector", "SaaS"].map((t, i) =>
          <span key={t} className={"pill" + (i === 0 ? " accent" : "")}>{t}</span>
          )}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginTop: 16 }}>
          {Array.from({ length: 6 }).map((_, i) =>
          <div key={i} className="box" style={{ padding: 12 }}>
              <Img label="icon" h={60} />
              <div style={{ height: 8 }} />
              <HLine w="80%" />
              <div style={{ height: 6 }} />
              <PLines count={2} />
              <div style={{ fontFamily: 'Caveat', color: 'var(--accent)', marginTop: 8, fontSize: 16 }}>Learn more →</div>
            </div>
          )}
        </div>
      </div>
      <Annot x={20} y={140} arrow={{ dx: 30, dy: 10 }}>Filter chips, sticky on scroll</Annot>
    </Frame>);

}

function SolutionsB() {
  return (
    <Frame label="Solutions" variation="V2 · Tabbed deep-dive" height={520}>
      <Browser url="ai-solutions.com/solutions" />
      <Nav active="Solutions" />
      <div style={{ padding: 18 }}>
        <div style={{ fontFamily: 'Caveat', fontSize: 32, fontWeight: 700 }}>Pick a workflow.</div>
        <div className="row" style={{ marginTop: 12, borderBottom: '2px solid var(--ink)', gap: 0 }}>
          {["Onboarding", "Support", "Knowledge", "Analytics", "Compliance"].map((t, i) =>
          <span key={t} style={{
            padding: '6px 14px',
            fontFamily: 'Caveat', fontSize: 18, fontWeight: i === 1 ? 700 : 400,
            borderBottom: i === 1 ? '4px solid var(--accent)' : 'none',
            marginBottom: -2, color: i === 1 ? 'var(--ink)' : 'var(--ink-soft)'
          }}>{t}</span>
          )}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginTop: 18 }}>
          <div>
            <div style={{ fontFamily: 'Caveat', fontSize: 26, fontWeight: 700 }}>Support, automated.</div>
            <PLines count={4} />
            <div className="stack" style={{ "--gap": "6px", marginTop: 10 }}>
              {["Auto-triage tickets", "Multilingual replies", "Audit-ready logs", "CRM integrations"].map((b) =>
              <div key={b} className="row" style={{ gap: 8 }}>
                  <span style={{ fontFamily: 'Caveat', fontWeight: 700, color: 'var(--accent)' }}>✓</span>
                  <span style={{ fontFamily: 'Kalam', fontSize: 13 }}>{b}</span>
                </div>
              )}
            </div>
            <div className="row" style={{ marginTop: 14 }}><span className="btn primary">Book demo</span></div>
          </div>
          <div>
            <Img label="product screenshot" h={220} />
            <div className="row" style={{ marginTop: 10, gap: 8 }}>
              <Img label="thumb" h={50} style={{ flex: 1 }} />
              <Img label="thumb" h={50} style={{ flex: 1 }} />
              <Img label="thumb" h={50} style={{ flex: 1 }} />
            </div>
          </div>
        </div>
      </div>
      <Annot x={250} y={150} arrow={{ dx: -20, dy: -10 }}>One tab = one full story</Annot>
    </Frame>);

}

function SolutionsC() {
  return (
    <Frame label="Solutions" variation="V3 · Comparison matrix" height={520}>
      <Browser url="ai-solutions.com/solutions" />
      <Nav active="Solutions" />
      <div style={{ padding: 18 }}>
        <div style={{ fontFamily: 'Caveat', fontSize: 32, fontWeight: 700 }}>Find your fit.</div>
        <PLines count={1} />
        <div style={{ marginTop: 14, border: '2px solid var(--ink)', background: '#fff' }}>
          <div className="tablerow head" style={{ gridTemplateColumns: '1.5fr 1fr 1fr 1fr 1fr' }}>
            <span>Capability</span><span>Starter</span><span>Team</span><span>Scale</span><span>Enterprise</span>
          </div>
          {["AI assistant", "Knowledge base", "Workflow automations", "Custom integrations", "SSO + SCIM", "Dedicated support", "On-prem deploy"].map((cap, i) =>
          <div key={i} className="tablerow" style={{ gridTemplateColumns: '1.5fr 1fr 1fr 1fr 1fr' }}>
              <span style={{ fontWeight: 700 }}>{cap}</span>
              <span>{i < 2 ? "✓" : "—"}</span>
              <span>{i < 4 ? "✓" : "—"}</span>
              <span>{i < 6 ? "✓" : "—"}</span>
              <span>✓</span>
            </div>
          )}
        </div>
        <div className="row" style={{ marginTop: 14, gap: 8, justifyContent: 'flex-end' }}>
          <span className="btn ghost sm">Download spec sheet</span>
          <span className="btn primary sm">Talk to sales</span>
        </div>
      </div>
      <Annot x={20} y={170} arrow={{ dx: 20, dy: 0 }}>For procurement-led buyers</Annot>
    </Frame>);

}

/* ========== CASE STUDIES ========== */

function CasesA() {
  return (
    <Frame label="Case Studies" variation="V1 · Card grid" height={460}>
      <Browser url="ai-solutions.com/cases" />
      <Nav active="Cases" />
      <div style={{ padding: 18 }}>
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ fontFamily: 'Caveat', fontSize: 30, fontWeight: 700 }}>Stories from our customers.</div>
          <span style={{ fontFamily: 'Kalam', fontSize: 12, color: 'var(--ink-soft)' }}>24 stories · sort: newest ▾</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14, marginTop: 14 }}>
          {Array.from({ length: 6 }).map((_, i) =>
          <div key={i} className="box" style={{ padding: 0, overflow: 'hidden' }}>
              <Img label={`case ${i + 1}`} h={90} />
              <div style={{ padding: 10 }}>
                <div className="row" style={{ gap: 6 }}>
                  <span className="pill soft" style={{ fontSize: 12 }}>Healthcare</span>
                  <span className="pill" style={{ fontSize: 12 }}>2026</span>
                </div>
                <HLine w="80%" />
                <PLines count={2} />
                <div style={{ fontFamily: 'Caveat', fontSize: 24, fontWeight: 700, color: 'var(--accent)', marginTop: 6 }}>↑ 47%</div>
                <div style={{ fontFamily: 'Kalam', fontSize: 11, color: 'var(--ink-soft)' }}>resolution rate</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Frame>);

}

function CasesB() {
  return (
    <Frame label="Case Studies" variation="V2 · Featured + list" height={460}>
      <Browser url="ai-solutions.com/cases" />
      <Nav active="Cases" />
      <div style={{ padding: 18, display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 18 }}>
        <div className="box accent" style={{ padding: 14 }}>
          <div className="row" style={{ gap: 6, marginBottom: 8 }}>
            <span className="pill">Featured</span>
            <span className="pill soft">Finance</span>
          </div>
          <div style={{ fontFamily: 'Caveat', fontSize: 28, fontWeight: 700, lineHeight: 1.05 }}>How NorthBank cut onboarding from 9 days to 4 hours.</div>
          <Img label="hero photo / video" h={140} style={{ margin: '10px 0' }} />
          <PLines count={3} />
          <div className="row" style={{ marginTop: 10, gap: 18 }}>
            <div><div style={{ fontFamily: 'Caveat', fontSize: 24, fontWeight: 700 }}>−96%</div><div style={{ fontSize: 11, color: 'var(--ink-soft)' }}>time to onboard</div></div>
            <div><div style={{ fontFamily: 'Caveat', fontSize: 24, fontWeight: 700 }}>+38%</div><div style={{ fontSize: 11, color: 'var(--ink-soft)' }}>CSAT</div></div>
            <div><div style={{ fontFamily: 'Caveat', fontSize: 24, fontWeight: 700 }}>$2.1M</div><div style={{ fontSize: 11, color: 'var(--ink-soft)' }}>saved/yr</div></div>
          </div>
        </div>
        <div className="stack" style={{ "--gap": "10px" }}>
          {Array.from({ length: 5 }).map((_, i) =>
          <div key={i} className="row" style={{ gap: 10, padding: 8, borderBottom: '1px dashed var(--ink-faint)' }}>
              <Img label="" h={50} style={{ width: 60, flex: 'none' }} />
              <div style={{ flex: 1 }}>
                <HLine w="80%" />
                <div style={{ height: 4 }} />
                <PLines count={1} />
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--ink-soft)', marginTop: 2 }}>RETAIL · 4 MIN READ</div>
              </div>
            </div>
          )}
        </div>
      </div>
      <Annot x={20} y={130} arrow={{ dx: 30, dy: 0 }}>Lead with the biggest win</Annot>
    </Frame>);

}

function CasesC() {
  return (
    <Frame label="Case Study Detail" variation="V3 · Long-form" height={460}>
      <Browser url="ai-solutions.com/cases/northbank" />
      <Nav active="Cases" />
      <div style={{ padding: 18 }}>
        <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--ink-soft)', letterSpacing: '.1em' }}>FINANCE · 8 MIN READ</div>
        <div style={{ fontFamily: 'Caveat', fontSize: 34, fontWeight: 700, lineHeight: 1.05, margin: '6px 0 8px', maxWidth: '24ch' }}>
          NorthBank rebuilt onboarding around their AI assistant.
        </div>
        <PLines count={1} />
        <div className="row" style={{ marginTop: 14, gap: 14, alignItems: 'flex-start' }}>
          <div style={{ flex: '0 0 130px' }} className="stack">
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--ink-soft)' }}>RESULTS</div>
            <div className="line thin" />
            <div><div style={{ fontFamily: 'Caveat', fontSize: 22, fontWeight: 700, color: 'var(--accent)' }}>−96%</div><div style={{ fontSize: 11 }}>onboarding time</div></div>
            <div><div style={{ fontFamily: 'Caveat', fontSize: 22, fontWeight: 700, color: 'var(--accent)' }}>+38%</div><div style={{ fontSize: 11 }}>CSAT</div></div>
            <div><div style={{ fontFamily: 'Caveat', fontSize: 22, fontWeight: 700, color: 'var(--accent)' }}>$2.1M</div><div style={{ fontSize: 11 }}>annual savings</div></div>
          </div>
          <div className="grow">
            <Img label="hero / before-after slider" h={130} />
            <div style={{ height: 10 }} />
            <HLine w="50%" />
            <PLines count={5} />
            <div className="box fill" style={{ margin: '10px 0', padding: 10 }}>
              <div style={{ fontFamily: 'Caveat', fontSize: 18, fontWeight: 700 }}>"Quote from VP of Ops."</div>
              <div style={{ fontFamily: 'Kalam', fontSize: 11, color: 'var(--ink-soft)', marginTop: 4 }}>— Jane D., NorthBank</div>
            </div>
            <PLines count={3} />
          </div>
        </div>
      </div>
      <Annot x={250} y={130} arrow={{ dx: -30, dy: -10 }}>Sticky results sidebar</Annot>
    </Frame>);

}

/* ========== TESTIMONIALS ========== */

function TestiA() {
  return (
    <Frame label="Testimonials" variation="V1 · Wall of love" height={420}>
      <Browser url="ai-solutions.com/testimonials" />
      <Nav active="Testimonials" />
      <div style={{ padding: 18 }}>
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ fontFamily: 'Caveat', fontSize: 30, fontWeight: 700 }}>What customers say.</div>
          <div className="row" style={{ gap: 6 }}>
            <span className="pill accent">All</span>
            <span className="pill">★★★★★</span>
            <span className="pill">By industry ▾</span>
          </div>
        </div>
        <div style={{ columnCount: 3, columnGap: 14, marginTop: 14 }}>
          {Array.from({ length: 7 }).map((_, i) =>
          <div key={i} className="box" style={{ padding: 10, marginBottom: 14, breakInside: 'avoid' }}>
              <div style={{ fontFamily: 'Caveat', fontSize: 18, color: 'var(--accent)' }}>★★★★★</div>
              <div style={{ fontFamily: 'Kalam', fontSize: 12, lineHeight: 1.4, margin: '6px 0' }}>
                "Quote of varying length goes here. Different cards have different heights to create a masonry feel."
              </div>
              <div className="row" style={{ gap: 8, marginTop: 6 }}>
                <Img label="" h={28} style={{ width: 28, borderRadius: '50%' }} />
                <div>
                  <div style={{ fontFamily: 'Kalam', fontSize: 11, fontWeight: 700 }}>Name Surname</div>
                  <div style={{ fontFamily: 'Kalam', fontSize: 10, color: 'var(--ink-soft)' }}>Title · Company</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Frame>);

}

function TestiB() {
  return (
    <Frame label="Testimonials" variation="V2 · Featured carousel" height={420}>
      <Browser url="ai-solutions.com/testimonials" />
      <Nav active="Testimonials" />
      <div style={{ padding: 18 }}>
        <div style={{ fontFamily: 'Caveat', fontSize: 30, fontWeight: 700, textAlign: 'center' }}>Loved by 200+ teams.</div>
        <div className="row" style={{ gap: 14, marginTop: 14, alignItems: 'stretch' }}>
          <div className="box" style={{ flex: '0 0 50px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Caveat', fontSize: 30 }}>‹</div>
          <div className="box accent" style={{ flex: 1, padding: 20, textAlign: 'center' }}>
            <div style={{ fontFamily: 'Caveat', fontSize: 50, lineHeight: 0.5 }}>"</div>
            <div style={{ fontFamily: 'Kalam', fontSize: 16, lineHeight: 1.4, margin: '8px auto', maxWidth: '40ch' }}>
              Featured quote. Bigger, bolder, with a photo and clear attribution. Auto-advances every 6s.
            </div>
            <div className="row" style={{ justifyContent: 'center', gap: 10, marginTop: 10 }}>
              <Img label="" h={40} style={{ width: 40, borderRadius: '50%' }} />
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontFamily: 'Kalam', fontSize: 13, fontWeight: 700 }}>Name Surname</div>
                <div style={{ fontFamily: 'Kalam', fontSize: 11 }}>Title · Company</div>
              </div>
            </div>
          </div>
          <div className="box" style={{ flex: '0 0 50px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Caveat', fontSize: 30 }}>›</div>
        </div>
        <div className="row" style={{ justifyContent: 'center', gap: 6, marginTop: 10 }}>
          {Array.from({ length: 5 }).map((_, i) => <span key={i} style={{ width: 8, height: 8, border: '1.5px solid var(--ink)', background: i === 1 ? 'var(--ink)' : 'transparent', borderRadius: '50%' }} />)}
        </div>
        <div className="line dashed" style={{ margin: '14px 0' }} />
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <span style={{ fontFamily: 'Caveat', fontSize: 18, fontWeight: 700 }}>Submit your story →</span>
          <span className="btn primary sm">Write a review</span>
        </div>
      </div>
      <Annot x={250} y={250} arrow={{ dx: -20, dy: -30 }}>Wish-list: user-submitted testimonials</Annot>
    </Frame>);

}

/* ========== BLOG ========== */

function BlogList() {
  return (
    <Frame label="Blog · List" variation="V1 · Editorial list" height={460}>
      <Browser url="ai-solutions.com/blog" />
      <Nav active="Blog" />
      <div style={{ padding: 18, display: 'grid', gridTemplateColumns: '1fr 220px', gap: 18 }}>
        <div>
          <div style={{ fontFamily: 'Caveat', fontSize: 30, fontWeight: 700 }}>Field notes.</div>
          <PLines count={1} />
          {Array.from({ length: 4 }).map((_, i) =>
          <div key={i} className="row" style={{ gap: 14, padding: '14px 0', borderBottom: '1px dashed var(--ink-faint)', alignItems: 'flex-start' }}>
              <Img label="" h={70} style={{ width: 120, flex: 'none' }} />
              <div className="grow">
                <div className="row" style={{ gap: 6, marginBottom: 4 }}>
                  <span className="pill" style={{ fontSize: 11 }}>Trends</span>
                  <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--ink-soft)' }}>MAR 12, 2026 · 6 MIN</span>
                </div>
                <div style={{ fontFamily: 'Caveat', fontSize: 22, fontWeight: 700, lineHeight: 1.05 }}>
                  Headline of an article that promises something specific.
                </div>
                <PLines count={2} />
              </div>
            </div>
          )}
        </div>
        <aside>
          <div style={{ fontFamily: 'Caveat', fontSize: 18, fontWeight: 700 }}>Topics</div>
          <div className="stack" style={{ "--gap": "4px", marginTop: 6 }}>
            {["Trends", "Customers", "Engineering", "Behind the scenes", "Events"].map((t) =>
            <div key={t} className="row" style={{ justifyContent: 'space-between', fontFamily: 'Kalam', fontSize: 13 }}>
                <span>{t}</span><span style={{ color: 'var(--ink-faint)' }}>12</span>
              </div>
            )}
          </div>
          <div className="line" style={{ margin: '14px 0' }} />
          <div className="box accent" style={{ padding: 10 }}>
            <div style={{ fontFamily: 'Caveat', fontSize: 18, fontWeight: 700 }}>Get the newsletter</div>
            <PLines count={1} />
            <div className="box" style={{ marginTop: 6, padding: '4px 8px', fontFamily: 'Kalam', fontSize: 11, color: 'var(--ink-soft)' }}>you@work.com</div>
            <div className="btn primary sm" style={{ marginTop: 6, display: 'inline-block' }}>Subscribe</div>
          </div>
        </aside>
      </div>
    </Frame>);

}

function BlogDetail() {
  return (
    <Frame label="Blog · Article" variation="V2 · Reader view" height={460}>
      <Browser url="ai-solutions.com/blog/the-shape-of-work" />
      <Nav active="Blog" />
      <div style={{ padding: '24px 18px', maxWidth: 520, margin: '0 auto' }}>
        <div className="row" style={{ gap: 6 }}>
          <span className="pill">Trends</span>
          <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--ink-soft)' }}>MAR 12 · 6 MIN</span>
        </div>
        <div style={{ fontFamily: 'Caveat', fontSize: 36, fontWeight: 700, lineHeight: 1.0, margin: '10px 0' }}>
          A field report on the shape of work in 2026.
        </div>
        <div className="row" style={{ gap: 8, marginBottom: 10 }}>
          <Img label="" h={26} style={{ width: 26, borderRadius: '50%' }} />
          <div style={{ fontFamily: 'Kalam', fontSize: 12 }}>by Author Name</div>
        </div>
        <Img label="cover image" h={140} />
        <div style={{ height: 10 }} />
        <PLines count={4} />
        <div className="box fill" style={{ margin: '10px 0', padding: 8, borderLeft: '4px solid var(--accent)' }}>
          <div style={{ fontFamily: 'Caveat', fontSize: 16 }}>"Pull-quote highlight from the article body."</div>
        </div>
        <PLines count={3} />
      </div>
      <Annot x={20} y={140} arrow={{ dx: 60, dy: 20 }}>Narrow column · ~70ch</Annot>
    </Frame>);

}

/* ========== GALLERY ========== */

function GalleryA() {
  return (
    <Frame label="Photo Gallery" variation="V1 · Mosaic" height={420}>
      <Browser url="ai-solutions.com/gallery" />
      <Nav active="Gallery" />
      <div style={{ padding: 18 }}>
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ fontFamily: 'Caveat', fontSize: 30, fontWeight: 700 }}>From the road.</div>
          <div className="row" style={{ gap: 6 }}>
            <span className="pill accent">All events</span>
            <span className="pill">2026</span>
            <span className="pill">2025</span>
            <span className="pill">Upcoming</span>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gridTemplateRows: '90px 90px', gap: 8, marginTop: 14 }}>
          <Img label="hero photo" h="100%" style={{ gridRow: 'span 2', height: 'auto' }} />
          <Img label="photo" h="100%" />
          <Img label="photo" h="100%" />
          <Img label="photo" h="100%" />
          <Img label="photo" h="100%" />
        </div>
        <div className="row" style={{ marginTop: 10, gap: 6 }}>
          {Array.from({ length: 6 }).map((_, i) => <Img key={i} label="" h={50} style={{ flex: 1 }} />)}
        </div>
      </div>
    </Frame>);

}

function GalleryB() {
  return (
    <Frame label="Photo Gallery" variation="V2 · Events timeline" height={420}>
      <Browser url="ai-solutions.com/gallery" />
      <Nav active="Gallery" />
      <div style={{ padding: 18 }}>
        <div style={{ fontFamily: 'Caveat', fontSize: 30, fontWeight: 700 }}>Events.</div>
        <div className="stack" style={{ "--gap": "14px", marginTop: 14 }}>
          {[["MAY 2026", "AI Summit · Berlin", "upcoming"], ["MAR 2026", "User day · NYC", "past"], ["FEB 2026", "Webinar series", "past"]].map(([d, t, s], i) =>
          <div key={i} className="row" style={{ gap: 14, alignItems: 'flex-start', borderBottom: '1px dashed var(--ink-faint)', paddingBottom: 14 }}>
              <div style={{ flex: '0 0 90px' }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: 'var(--ink-soft)' }}>{d}</div>
                <div className={"pill" + (s === "upcoming" ? " accent" : "")} style={{ fontSize: 11, marginTop: 4 }}>{s}</div>
              </div>
              <div className="grow">
                <div style={{ fontFamily: 'Caveat', fontSize: 22, fontWeight: 700 }}>{t}</div>
                <div className="row" style={{ gap: 6, marginTop: 6 }}>
                  {Array.from({ length: 5 }).map((_, j) => <Img key={j} label="" h={50} style={{ flex: 1 }} />)}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <Annot x={20} y={130} arrow={{ dx: 30, dy: 0 }}>Mixes past + upcoming</Annot>
    </Frame>);

}

/* ========== CONTACT ========== */

function ContactA() {
  return (
    <Frame label="Contact" variation="V1 · One-page form" height={520}>
      <Browser url="ai-solutions.com/contact" />
      <Nav active="Contact" />
      <div style={{ padding: 18, display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 24 }}>
        <div>
          <div style={{ fontFamily: 'Caveat', fontSize: 30, fontWeight: 700 }}>Tell us what you need.</div>
          <PLines count={3} />
          <div className="line dashed" style={{ margin: '14px 0' }} />
          <div className="stack" style={{ "--gap": "10px" }}>
            <div><div style={{ fontFamily: 'Caveat', fontSize: 18, fontWeight: 700 }}>Email</div><div style={{ fontFamily: 'Kalam', fontSize: 13, color: 'var(--ink-soft)' }}>hello@ai-solutions.com</div></div>
            <div><div style={{ fontFamily: 'Caveat', fontSize: 18, fontWeight: 700 }}>Phone</div><div style={{ fontFamily: 'Kalam', fontSize: 13, color: 'var(--ink-soft)' }}>+44 191 000 000</div></div>
            <div><div style={{ fontFamily: 'Caveat', fontSize: 18, fontWeight: 700 }}>Office</div><div style={{ fontFamily: 'Kalam', fontSize: 13, color: 'var(--ink-soft)' }}>Sunderland, UK</div></div>
          </div>
        </div>
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[["Name", "Jane Doe"], ["Email *", "jane@acme.com"], ["Phone", "+44…"], ["Company", "Acme Inc."], ["Country", "United Kingdom ▾"], ["Job title", "VP Operations"]].map(([l, p], i) =>
            <div key={i}>
                <div style={{ fontFamily: 'Kalam', fontSize: 11, fontWeight: 700, marginBottom: 2 }}>{l}</div>
                <div className="box" style={{ padding: '5px 8px', fontFamily: 'Kalam', fontSize: 12, color: 'var(--ink-soft)' }}>{p}</div>
              </div>
            )}
          </div>
          <div style={{ marginTop: 10 }}>
            <div style={{ fontFamily: 'Kalam', fontSize: 11, fontWeight: 700, marginBottom: 2 }}>Job details *</div>
            <div className="box" style={{ padding: '5px 8px', minHeight: 70, fontFamily: 'Kalam', fontSize: 12, color: 'var(--ink-soft)' }}>What are you trying to solve?</div>
          </div>
          <div className="row" style={{ marginTop: 10, gap: 8 }}>
            <span style={{ width: 14, height: 14, border: '2px solid var(--ink)' }} />
            <span style={{ fontFamily: 'Kalam', fontSize: 11, color: 'var(--ink-soft)' }}>I agree to the privacy policy (GDPR)</span>
          </div>
          <div className="row" style={{ marginTop: 14, justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'Kalam', fontSize: 11, color: 'var(--ink-soft)' }}>* required</span>
            <span className="btn primary">Send inquiry</span>
          </div>
        </div>
      </div>
      <Annot x={250} y={140} arrow={{ dx: -20, dy: -10 }}>All 7 fields, validated client-side</Annot>
    </Frame>);

}

function ContactB() {
  return (
    <Frame label="Contact" variation="V2 · Multi-step" height={520}>
      <Browser url="ai-solutions.com/contact" />
      <Nav active="Contact" />
      <div style={{ padding: 18 }}>
        <div style={{ fontFamily: 'Caveat', fontSize: 30, fontWeight: 700 }}>Let's talk.</div>
        <div className="row" style={{ marginTop: 14, gap: 0, alignItems: 'center' }}>
          {["About you", "About your company", "What you need", "Review"].map((s, i) =>
          <React.Fragment key={s}>
              <div className="row" style={{ gap: 6 }}>
                <span style={{
                width: 24, height: 24, borderRadius: '50%', border: '2px solid var(--ink)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: i <= 1 ? 'var(--accent)' : '#fff', color: i <= 1 ? '#fff' : 'var(--ink)',
                fontFamily: 'Caveat', fontWeight: 700
              }}>{i + 1}</span>
                <span style={{ fontFamily: 'Kalam', fontSize: 12, fontWeight: i === 1 ? 700 : 400, color: i === 1 ? 'var(--ink)' : 'var(--ink-soft)' }}>{s}</span>
              </div>
              {i < 3 && <div style={{ flex: 1, height: 0, borderTop: '2px dashed var(--ink-faint)', margin: '0 8px' }} />}
            </React.Fragment>
          )}
        </div>
        <div className="line" style={{ margin: '18px 0' }} />
        <div style={{ maxWidth: 480, margin: '0 auto' }}>
          <div style={{ fontFamily: 'Caveat', fontSize: 24, fontWeight: 700, textAlign: 'center' }}>About your company</div>
          <PLines count={1} lastShort={false} />
          <div className="stack" style={{ "--gap": "10px", marginTop: 14 }}>
            {["Company name", "Country ▾", "Job title", "Team size ▾"].map((l, i) =>
            <div key={i}>
                <div style={{ fontFamily: 'Kalam', fontSize: 11, fontWeight: 700, marginBottom: 2 }}>{l}</div>
                <div className="box" style={{ padding: '8px 10px', fontFamily: 'Kalam', fontSize: 12, color: 'var(--ink-soft)' }}>—</div>
              </div>
            )}
          </div>
          <div className="row" style={{ justifyContent: 'space-between', marginTop: 18 }}>
            <span className="btn ghost">← Back</span>
            <span className="btn primary">Continue →</span>
          </div>
        </div>
      </div>
      <Annot x={300} y={130} arrow={{ dx: -30, dy: -10 }}>Lower friction, higher complete-rate</Annot>
    </Frame>);

}

function ContactC() {
  return (
    <Frame label="Contact · Success" variation="V3 · Confirmation" height={520}>
      <Browser url="ai-solutions.com/contact/sent" />
      <Nav active="Contact" />
      <div style={{ padding: '40px 18px', textAlign: 'center' }}>
        <div style={{
          width: 60, height: 60, border: '3px solid var(--accent)', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto',
          fontFamily: 'Caveat', fontSize: 38, color: 'var(--accent)', fontWeight: 700
        }}>✓</div>
        <div style={{ fontFamily: 'Caveat', fontSize: 32, fontWeight: 700, marginTop: 14 }}>We got it, Jane.</div>
        <div style={{ fontFamily: 'Kalam', fontSize: 14, color: 'var(--ink-soft)', maxWidth: '40ch', margin: '8px auto' }}>
          A confirmation just landed in your inbox. We'll reply within one business day — or grab a slot below to skip the queue.
        </div>
        <div className="row" style={{ justifyContent: 'center', marginTop: 14 }}>
          <span className="btn primary">Book a demo →</span>
          <span className="btn ghost">Back to home</span>
        </div>
        <div className="line dashed" style={{ margin: '24px auto', maxWidth: 300 }} />
        <div style={{ fontFamily: 'Caveat', fontSize: 18, color: 'var(--ink-soft)' }}>While you wait — read a case study.</div>
        <div className="row" style={{ gap: 10, marginTop: 10, maxWidth: 480, margin: '10px auto 0' }}>
          {[1, 2, 3].map((i) => <div key={i} className="box" style={{ flex: 1, padding: 8 }}><Img label="" h={40} /><HLine w="80%" /><PLines count={1} /></div>)}
        </div>
      </div>
      <Annot x={20} y={120} arrow={{ dx: 80, dy: 0 }}>Auto-email confirmation (wish-list)</Annot>
    </Frame>);

}

/* ========== BOOKING ========== */

function BookingA() {
  return (
    <Frame label="Book a Demo" variation="V1 · Calendar + slots" height={500}>
      <Browser url="ai-solutions.com/book" />
      <Nav active="" />
      <div style={{ padding: 18, display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 20 }}>
        <div>
          <div className="row" style={{ gap: 8 }}>
            <Img label="" h={40} style={{ width: 40, borderRadius: '50%' }} />
            <div>
              <div style={{ fontFamily: 'Caveat', fontSize: 18, fontWeight: 700 }}>Sam Patel</div>
              <div style={{ fontFamily: 'Kalam', fontSize: 11, color: 'var(--ink-soft)' }}>Solutions Engineer</div>
            </div>
          </div>
          <div style={{ fontFamily: 'Caveat', fontSize: 24, fontWeight: 700, marginTop: 10 }}>30-min demo</div>
          <div className="stack" style={{ "--gap": "4px", marginTop: 6, fontFamily: 'Kalam', fontSize: 12, color: 'var(--ink-soft)' }}>
            <div>⏱ 30 min</div><div>🌐 Web call</div><div>🌍 Detects your timezone</div>
          </div>
          <div className="line dashed" style={{ margin: '14px 0' }} />
          <PLines count={3} />
        </div>
        <div>
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontFamily: 'Caveat', fontSize: 20, fontWeight: 700 }}>May 2026</span>
            <span className="row" style={{ gap: 6 }}><span className="btn sm">‹</span><span className="btn sm">›</span></span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 4, fontFamily: 'Kalam', fontSize: 11 }}>
            {["M", "T", "W", "Th", "F", "Sa", "Su"].map((d) => <div key={d} style={{ textAlign: 'center', color: 'var(--ink-soft)', padding: 2 }}>{d}</div>)}
            {Array.from({ length: 35 }).map((_, i) => {
              const d = i - 2;
              const isOpen = d > 0 && d <= 31 && [3, 4, 5, 7, 8, 11, 12, 14, 17, 18, 19, 20, 21, 24, 25].includes(d);
              const isSel = d === 14;
              return (
                <div key={i} style={{
                  textAlign: 'center', padding: '5px 0',
                  border: isOpen ? '1.5px solid var(--ink)' : '1px dashed var(--ink-faint)',
                  background: isSel ? 'var(--accent)' : isOpen ? '#fff' : 'transparent',
                  color: isSel ? '#fff' : isOpen ? 'var(--ink)' : 'var(--ink-faint)',
                  fontWeight: isSel ? 700 : 400
                }}>{d > 0 && d <= 31 ? d : ''}</div>);

            })}
          </div>
          <div style={{ fontFamily: 'Caveat', fontSize: 16, fontWeight: 700, marginTop: 12 }}>Wed, May 14</div>
          <div className="row" style={{ flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
            {["09:00", "09:30", "10:00", "10:30", "11:00", "13:00", "13:30", "14:00", "14:30", "15:00"].map((t, i) =>
            <span key={t} className={"box" + (i === 2 ? " accent" : "")} style={{ padding: '4px 10px', fontFamily: 'Kalam', fontSize: 12, fontWeight: i === 2 ? 700 : 400 }}>{t}</span>
            )}
          </div>
          <div className="row" style={{ justifyContent: 'flex-end', marginTop: 10 }}>
            <span className="btn primary">Confirm 10:00 →</span>
          </div>
        </div>
      </div>
      <Annot x={20} y={170} arrow={{ dx: 30, dy: 10 }}>Wish-list: appointment booking</Annot>
    </Frame>);

}

/* ========== CHATBOT OVERLAY ========== */

function ChatbotA() {
  return (
    <Frame label="AI Chatbot" variation="V1 · Floating panel" height={420} dock={false}>
      <Browser url="ai-solutions.com" />
      <Nav />
      <div style={{ padding: 18, position: 'relative', minHeight: 300, background: '#faf7ee' }}>
        <div style={{ fontFamily: 'Caveat', fontSize: 24, fontWeight: 700, opacity: 0.4 }}>(page content behind…)</div>
        <PLines count={3} />
        <div style={{ height: 10 }} />
        <PLines count={2} />
        {/* Chat panel */}
        <div style={{ position: 'absolute', bottom: 14, right: 14, width: 260, border: '2px solid var(--ink)', background: '#fff', boxShadow: '4px 4px 0 var(--ink)' }}>
          <div className="row" style={{ padding: '8px 10px', borderBottom: '2px solid var(--ink)', background: 'var(--accent)', color: '#fff' }}>
            <span style={{ width: 24, height: 24, border: '2px solid #fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Caveat', fontWeight: 700, fontSize: 14 }}>AI</span>
            <span style={{ fontFamily: 'Caveat', fontSize: 18, fontWeight: 700, marginLeft: 6 }}>Ask Solu</span>
            <span style={{ marginLeft: 'auto', fontFamily: 'Caveat', fontSize: 18 }}>—</span>
          </div>
          <div style={{ padding: 10, minHeight: 160, fontFamily: 'Kalam', fontSize: 12 }}>
            <div className="box fill" style={{ padding: 6, marginBottom: 6, maxWidth: '85%' }}>Hi! I can help you find the right solution or book a demo. What brings you here?</div>
            <div className="row" style={{ flexWrap: 'wrap', gap: 4, marginBottom: 6 }}>
              <span className="pill" style={{ fontSize: 11 }}>I'm shopping</span>
              <span className="pill" style={{ fontSize: 11 }}>Pricing</span>
              <span className="pill" style={{ fontSize: 11 }}>Talk to human</span>
            </div>
            <div className="box accent" style={{ padding: 6, marginLeft: 'auto', maxWidth: '70%' }}>I'm shopping →</div>
            <div className="box fill" style={{ padding: 6, marginTop: 6, maxWidth: '85%' }}>Great. What industry are you in?</div>
          </div>
          <div className="row" style={{ padding: 6, borderTop: '1px dashed var(--ink-faint)', gap: 4 }}>
            <div className="box" style={{ flex: 1, padding: '4px 8px', fontFamily: 'Kalam', fontSize: 11, color: 'var(--ink-faint)' }}>Type a message…</div>
            <span className="btn primary sm">↑</span>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: 14, left: 14, fontFamily: 'Caveat', fontSize: 12, color: 'var(--ink-soft)' }}>(rest of page →)</div>
      </div>
      <Annot x={20} y={160} arrow={{ dx: 30, dy: 30 }}>Captures lead → admin inquiries</Annot>
    </Frame>);

}

function ChatbotB() {
  return (
    <Frame label="AI Chatbot" variation="V2 · Inline · handoff to live" height={420} dock={false}>
      <Browser url="ai-solutions.com" />
      <Nav />
      <div style={{ padding: 18, background: '#faf7ee', minHeight: 300 }}>
        <div style={{ maxWidth: 480, margin: '0 auto', border: '2px solid var(--ink)', background: '#fff', boxShadow: '4px 4px 0 var(--ink)' }}>
          <div className="row" style={{ padding: 10, borderBottom: '2px solid var(--ink)' }}>
            <span style={{ fontFamily: 'Caveat', fontSize: 22, fontWeight: 700 }}>Solu</span>
            <span className="pill accent sm" style={{ marginLeft: 8, fontSize: 10 }}>AI · online</span>
            <span className="pill" style={{ marginLeft: 'auto', fontSize: 10 }}>Talk to human</span>
          </div>
          <div style={{ padding: 14, fontFamily: 'Kalam', fontSize: 13, minHeight: 160 }}>
            <div className="box fill" style={{ padding: 8, marginBottom: 8, maxWidth: '80%' }}>I can answer questions about Solutions, pricing, or get you a 15-min demo. Want me to book one?</div>
            <div className="box accent" style={{ padding: 8, marginBottom: 8, maxWidth: '60%', marginLeft: 'auto' }}>Yes — for healthcare</div>
            <div className="box fill" style={{ padding: 8, marginBottom: 8, maxWidth: '80%' }}>
              Got it. To match the right specialist, can you share:
              <div style={{ fontFamily: 'Kalam', fontSize: 12, marginTop: 4 }}>• name • work email • country</div>
            </div>
            <div className="row" style={{ gap: 6, alignItems: 'center', justifyContent: 'flex-end' }}>
              <span style={{ fontFamily: 'Kalam', fontSize: 11, color: 'var(--ink-soft)' }}>↪ handing off to Sam (typing…)</span>
            </div>
          </div>
          <div className="row" style={{ padding: 8, borderTop: '1px dashed var(--ink-faint)' }}>
            <div className="box" style={{ flex: 1, padding: '5px 10px', fontFamily: 'Kalam', fontSize: 12, color: 'var(--ink-faint)' }}>Type a message…</div>
            <span className="btn primary sm" style={{ marginLeft: 6 }}>Send</span>
          </div>
        </div>
      </div>
      <Annot x={20} y={130} arrow={{ dx: 60, dy: 0 }}>Bot collects fields → escalates to live agent</Annot>
    </Frame>);

}

/* ========== ADMIN LOGIN ========== */

function AdminLogin() {
  return (
    <Frame label="Admin · Login" variation="V1" height={400} dock={false}>
      <Browser url="admin.ai-solutions.com/login" />
      <div style={{ padding: '40px 18px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30 }}>
        <div style={{ borderRight: '2px dashed var(--ink-faint)', paddingRight: 20 }}>
          <div style={{ fontFamily: 'Caveat', fontSize: 28, fontWeight: 700 }}>AI·Solutions Admin</div>
          <PLines count={3} />
          <div className="stack" style={{ "--gap": "6px", marginTop: 14, fontFamily: 'Kalam', fontSize: 12 }}>
            <div>🔒 SSO · email + password</div>
            <div>📱 MFA via authenticator app</div>
            <div>🛡 Activity logged · GDPR</div>
          </div>
        </div>
        <div>
          <div style={{ fontFamily: 'Caveat', fontSize: 22, fontWeight: 700 }}>Sign in</div>
          <div style={{ height: 10 }} />
          <div style={{ fontFamily: 'Kalam', fontSize: 11, fontWeight: 700 }}>Email</div>
          <div className="box" style={{ padding: '6px 10px', fontFamily: 'Kalam', fontSize: 12, color: 'var(--ink-soft)', marginTop: 2 }}>you@ai-solutions.com</div>
          <div style={{ height: 10 }} />
          <div style={{ fontFamily: 'Kalam', fontSize: 11, fontWeight: 700 }}>Password</div>
          <div className="box" style={{ padding: '6px 10px', fontFamily: 'Kalam', fontSize: 12, color: 'var(--ink-soft)', marginTop: 2 }}>•••••••••••</div>
          <div className="row" style={{ marginTop: 8, justifyContent: 'space-between', fontFamily: 'Kalam', fontSize: 11 }}>
            <span><span style={{ display: 'inline-block', width: 12, height: 12, border: '1.5px solid var(--ink)', verticalAlign: 'middle', marginRight: 6 }} />Stay signed in</span>
            <span style={{ color: 'var(--accent)' }}>Forgot?</span>
          </div>
          <div className="btn primary" style={{ marginTop: 14, width: '100%', textAlign: 'center', display: 'block' }}>Continue → MFA</div>
          <div style={{ fontFamily: 'Kalam', fontSize: 10, color: 'var(--ink-soft)', textAlign: 'center', marginTop: 8 }}>or use SSO · Okta · Google</div>
        </div>
      </div>
      <Annot x={250} y={60} arrow={{ dx: -20, dy: 20 }}>Password + MFA</Annot>
    </Frame>);

}

/* ========== ADMIN DASHBOARD ========== */

function AdminDash() {
  return (
    <Frame label="Admin · Dashboard" variation="V1 · Inquiries table" height={520} dock={false}>
      <Browser url="admin.ai-solutions.com/inquiries" />
      <div className="row" style={{ padding: '8px 14px', borderBottom: '2px solid var(--ink)', background: '#f7f3ea', gap: 14, fontFamily: 'Kalam', fontSize: 13 }}>
        <span style={{ fontFamily: 'Caveat', fontSize: 22, fontWeight: 700 }}>AI·Solutions Admin</span>
        <span style={{ color: 'var(--accent)', fontWeight: 700, borderBottom: '2px solid var(--accent)' }}>Inquiries</span>
        <span style={{ color: 'var(--ink-soft)' }}>Analytics</span>
        <span style={{ color: 'var(--ink-soft)' }}>Testimonials</span>
        <span style={{ color: 'var(--ink-soft)' }}>Bookings</span>
        <span style={{ marginLeft: 'auto', color: 'var(--ink-soft)' }}>admin@ai-sol</span>
        <span style={{ width: 24, height: 24, border: '2px solid var(--ink)', borderRadius: '50%' }} />
      </div>
      <div style={{ padding: 14 }}>
        {/* metrics strip */}
        <div className="row" style={{ gap: 10, marginBottom: 14 }}>
          {[["Total", "412"], ["This week", "38"], ["Untouched", "12"], ["High priority", "5"]].map(([l, n], i) =>
          <div key={i} className="box" style={{ flex: 1, padding: '8px 10px' }}>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--ink-soft)', textTransform: 'uppercase' }}>{l}</div>
              <div style={{ fontFamily: 'Caveat', fontSize: 28, fontWeight: 700, color: i === 3 ? 'var(--accent)' : 'var(--ink)' }}>{n}</div>
            </div>
          )}
        </div>
        {/* filter bar */}
        <div className="row" style={{ gap: 6, marginBottom: 10, flexWrap: 'wrap' }}>
          <div className="box" style={{ padding: '4px 10px', fontFamily: 'Kalam', fontSize: 12, flex: '0 0 220px' }}>🔍 Search name, email, company…</div>
          <span className="pill">Country: All ▾</span>
          <span className="pill">Job title: All ▾</span>
          <span className="pill">Tag: All ▾</span>
          <span className="pill">Date: Last 30d ▾</span>
          <span className="pill accent" style={{ marginLeft: 'auto' }}>↓ Export CSV</span>
          <span className="pill">↓ Excel</span>
        </div>
        {/* table */}
        <div style={{ border: '2px solid var(--ink)' }}>
          <div className="tablerow head">
            <span><span style={{ display: 'inline-block', width: 10, height: 10, border: '1.5px solid var(--ink)' }} /></span>
            <span>Name · Company</span><span>Country</span><span>Job title</span><span>Received</span><span>Tag</span>
          </div>
          {[
          ["Jane Doe", "Acme Inc.", "UK", "VP Operations", "2h ago", "new"],
          ["Marco Liu", "Helio Health", "DE", "CTO", "5h ago", "priority"],
          ["Priya R.", "NorthBank", "IN", "Head of Ops", "yesterday", "follow-up"],
          ["Sam K.", "Beam Logistics", "US", "Director", "2d ago", "new"],
          ["Lila O.", "Vento Retail", "FR", "CIO", "3d ago", "priority"],
          ["Tom B.", "Acres Co.", "NL", "Manager", "5d ago", "contacted"],
          ["Ada Z.", "Quanta Bio", "UK", "CEO", "6d ago", "new"],
          ["Eli M.", "Forge SaaS", "CA", "PM", "1w ago", "contacted"]].
          map((r, i) =>
          <div key={i} className="tablerow">
              <span><span style={{ display: 'inline-block', width: 10, height: 10, border: '1.5px solid var(--ink)' }} /></span>
              <span><b>{r[0]}</b><div style={{ color: 'var(--ink-soft)', fontSize: 11 }}>{r[1]}</div></span>
              <span>{r[2]}</span>
              <span>{r[3]}</span>
              <span style={{ color: 'var(--ink-soft)' }}>{r[4]}</span>
              <span><span className={"pill" + (r[5] === "priority" ? " accent" : r[5] === "new" ? " soft" : "")} style={{ fontSize: 10 }}>{r[5]}</span></span>
            </div>
          )}
        </div>
        <div className="row" style={{ justifyContent: 'space-between', marginTop: 8, fontFamily: 'Kalam', fontSize: 11, color: 'var(--ink-soft)' }}>
          <span>1–8 of 412</span>
          <span className="row" style={{ gap: 6 }}><span className="btn sm">‹</span><span className="btn sm">1</span><span className="btn sm">2</span><span className="btn sm">3</span><span className="btn sm">›</span></span>
        </div>
      </div>
      <Annot x={250} y={70} arrow={{ dx: -30, dy: 10 }}>Search · filter · export · tag</Annot>
    </Frame>);

}

function InquiryDetail() {
  return (
    <Frame label="Admin · Inquiry detail" variation="V2 · Side panel" height={520} dock={false}>
      <Browser url="admin.ai-solutions.com/inquiries/4218" />
      <div className="row" style={{ padding: '8px 14px', borderBottom: '2px solid var(--ink)', background: '#f7f3ea', gap: 14, fontFamily: 'Kalam', fontSize: 13 }}>
        <span style={{ fontFamily: 'Caveat', fontSize: 22, fontWeight: 700 }}>AI·Solutions Admin</span>
        <span style={{ color: 'var(--ink-soft)' }}>← Inquiries / #4218</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', minHeight: 380 }}>
        <div style={{ padding: 14, borderRight: '2px solid var(--ink)', background: '#fcfaf3' }}>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontFamily: 'Caveat', fontSize: 26, fontWeight: 700 }}>Marco Liu</div>
              <div style={{ fontFamily: 'Kalam', fontSize: 12, color: 'var(--ink-soft)' }}>CTO · Helio Health · Berlin, DE</div>
            </div>
            <span className="pill accent">priority</span>
          </div>
          <div className="line dashed" style={{ margin: '12px 0' }} />
          <div className="stack" style={{ "--gap": "8px", fontFamily: 'Kalam', fontSize: 12 }}>
            <div><b>Email</b> · marco@helio.health</div>
            <div><b>Phone</b> · +49 30 0000 000</div>
            <div><b>Source</b> · /contact (organic)</div>
            <div><b>Received</b> · Mar 12, 2026 · 14:02</div>
          </div>
          <div className="line dashed" style={{ margin: '12px 0' }} />
          <div style={{ fontFamily: 'Caveat', fontSize: 18, fontWeight: 700 }}>Job details</div>
          <PLines count={5} />
          <div className="line dashed" style={{ margin: '12px 0' }} />
          <div style={{ fontFamily: 'Caveat', fontSize: 18, fontWeight: 700 }}>Tags</div>
          <div className="row" style={{ flexWrap: 'wrap', gap: 4, marginTop: 6 }}>
            <span className="pill accent" style={{ fontSize: 11 }}>healthcare</span>
            <span className="pill soft" style={{ fontSize: 11 }}>demo</span>
            <span className="pill" style={{ fontSize: 11 }}>+ add tag</span>
          </div>
        </div>
        <div style={{ padding: 14 }}>
          <div style={{ fontFamily: 'Caveat', fontSize: 20, fontWeight: 700 }}>Activity</div>
          <div className="stack" style={{ "--gap": "10px", marginTop: 8 }}>
            {[
            ["14:02", "Form submitted via /contact"],
            ["14:02", "Confirmation email sent → marco@helio.health"],
            ["14:05", "Auto-tagged: healthcare · priority"],
            ["14:30", "Assigned to Sam Patel"],
            ["—", "(awaiting first reply)"]].
            map(([t, e], i) =>
            <div key={i} className="row" style={{ gap: 10, alignItems: 'flex-start' }}>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--ink-soft)', flex: '0 0 50px' }}>{t}</span>
                <span style={{ fontFamily: 'Kalam', fontSize: 12 }}>{e}</span>
              </div>
            )}
          </div>
          <div className="line" style={{ margin: '14px 0' }} />
          <div style={{ fontFamily: 'Caveat', fontSize: 18, fontWeight: 700 }}>Reply</div>
          <div className="box" style={{ padding: '8px 10px', minHeight: 70, fontFamily: 'Kalam', fontSize: 12, color: 'var(--ink-faint)', marginTop: 4 }}>Type a reply… (templates available)</div>
          <div className="row" style={{ justifyContent: 'space-between', marginTop: 8 }}>
            <span className="row" style={{ gap: 6 }}>
              <span className="btn ghost sm">Templates ▾</span>
              <span className="btn ghost sm">Schedule call</span>
            </span>
            <span className="btn primary sm">Send reply</span>
          </div>
        </div>
      </div>
      <Annot x={250} y={70} arrow={{ dx: -30, dy: 10 }}>Activity log + inline reply</Annot>
    </Frame>);

}

/* ========== ADMIN ANALYTICS ========== */

function Analytics() {
  // sketch a hand-drawn line chart
  const linePath = "M 10 80 Q 40 60, 70 65 T 130 40 T 200 30 T 280 20";
  const barH = [50, 65, 30, 80, 55, 70, 90, 45, 60, 75, 35, 80];
  return (
    <Frame label="Admin · Analytics" variation="V1 · Overview" height={520} dock={false}>
      <Browser url="admin.ai-solutions.com/analytics" />
      <div className="row" style={{ padding: '8px 14px', borderBottom: '2px solid var(--ink)', background: '#f7f3ea', gap: 14, fontFamily: 'Kalam', fontSize: 13 }}>
        <span style={{ fontFamily: 'Caveat', fontSize: 22, fontWeight: 700 }}>AI·Solutions Admin</span>
        <span style={{ color: 'var(--ink-soft)' }}>Inquiries</span>
        <span style={{ color: 'var(--accent)', fontWeight: 700, borderBottom: '2px solid var(--accent)' }}>Analytics</span>
        <span className="pill" style={{ marginLeft: 'auto' }}>Last 30 days ▾</span>
        <span className="pill">Export ▾</span>
      </div>
      <div style={{ padding: 14 }}>
        <div className="row" style={{ gap: 10, marginBottom: 14 }}>
          {[["Inquiries", "412", "+18%"], ["Demos booked", "57", "+9%"], ["Avg response", "2.3h", "−12m"], ["Top country", "UK", "31%"]].map(([l, n, d], i) =>
          <div key={i} className="box" style={{ flex: 1, padding: 10 }}>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--ink-soft)', textTransform: 'uppercase' }}>{l}</div>
              <div style={{ fontFamily: 'Caveat', fontSize: 26, fontWeight: 700 }}>{n}</div>
              <div style={{ fontFamily: 'Kalam', fontSize: 11, color: d.startsWith('+') || d.startsWith('−') ? 'var(--accent)' : 'var(--ink-soft)' }}>{d}</div>
            </div>
          )}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 14 }}>
          <div className="box" style={{ padding: 12 }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <span style={{ fontFamily: 'Caveat', fontSize: 18, fontWeight: 700 }}>Inquiries over time</span>
              <span className="row" style={{ gap: 4 }}><span className="pill">Day</span><span className="pill accent">Week</span><span className="pill">Month</span></span>
            </div>
            <svg viewBox="0 0 300 110" style={{ width: '100%', height: 120, marginTop: 6 }}>
              <line x1="10" y1="100" x2="290" y2="100" stroke="var(--ink)" strokeWidth="1.5" />
              <line x1="10" y1="10" x2="10" y2="100" stroke="var(--ink)" strokeWidth="1.5" />
              {[20, 40, 60, 80].map((y) => <line key={y} x1="10" y1={y} x2="290" y2={y} stroke="var(--ink-faint)" strokeWidth="0.5" strokeDasharray="2 3" />)}
              <path d={linePath} stroke="var(--accent)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d={linePath + " L 280 100 L 10 100 Z"} fill="var(--accent)" opacity="0.15" />
              {[10, 70, 130, 200, 280].map((x, i) => <circle key={i} cx={x} cy={[80, 65, 40, 30, 20][i]} r="3" fill="var(--accent)" />)}
            </svg>
          </div>
          <div className="box" style={{ padding: 12 }}>
            <div style={{ fontFamily: 'Caveat', fontSize: 18, fontWeight: 700 }}>By country</div>
            <div className="stack" style={{ "--gap": "6px", marginTop: 8 }}>
              {[["United Kingdom", 128, '72%'], ["Germany", 84, '48%'], ["United States", 62, '35%'], ["France", 41, '23%'], ["India", 37, '21%'], ["Other", 60, '34%']].map(([c, n, w], i) =>
              <div key={i}>
                  <div className="row" style={{ justifyContent: 'space-between', fontFamily: 'Kalam', fontSize: 11 }}>
                    <span>{c}</span><span style={{ color: 'var(--ink-soft)' }}>{n}</span>
                  </div>
                  <div style={{ height: 6, background: '#f0ead8', border: '1px solid var(--ink)', marginTop: 2 }}>
                    <div style={{ width: w, height: '100%', background: 'var(--accent)' }} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="box" style={{ padding: 12, marginTop: 14 }}>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'Caveat', fontSize: 18, fontWeight: 700 }}>By job title</span>
            <span style={{ fontFamily: 'Kalam', fontSize: 11, color: 'var(--ink-soft)' }}>top 12</span>
          </div>
          <div className="row" style={{ gap: 4, alignItems: 'flex-end', height: 100, marginTop: 8 }}>
            {barH.map((h, i) =>
            <div key={i} style={{ flex: 1, height: h, background: i === 6 ? 'var(--accent)' : 'var(--ink)', position: 'relative' }}>
                <div style={{ position: 'absolute', bottom: -16, left: '50%', transform: 'translateX(-50%) rotate(-30deg)', transformOrigin: 'top left', fontFamily: 'Kalam', fontSize: 9, color: 'var(--ink-soft)', whiteSpace: 'nowrap' }}>
                  {["VP Ops", "CTO", "CIO", "Director", "Manager", "Head", "PM", "Eng Lead", "CEO", "Analyst", "COO", "Other"][i]}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Annot x={20} y={130} arrow={{ dx: 30, dy: 10 }}>Charts are placeholders — wire to real data</Annot>
    </Frame>);

}

/* ========== APP / LAYOUT ========== */

function App() {
  const [t, setTweak] = useTweaks(window.TWEAK_DEFAULTS);

  // Apply body classes
  useEffect(() => {
    document.body.classList.toggle('no-annot', !t.annotations);
    document.body.classList.toggle('no-accent', !t.accent);
    document.body.classList.toggle('clean', t.clean);
  }, [t]);

  return (
    <>
      <div className="doc">
        <div className="banner">
          <span className="stamp">DRAFT · v1</span>
          <h1>AI-Solutions <em>wireframes</em></h1>
          <p>Sectioned exploration of the AI-Solutions website. Every page has 2–3 directions to compare. Low-fidelity by design — the goal is to map structure and flow, not pick fonts.</p>
          <p>Toggle annotations and styles in the Tweaks panel (bottom-right). Scroll page-by-page; each section's variations sit side-by-side.</p>
          <div className="meta">
            <span><b>Scope:</b> merged spec (functional + selected wish-list)</span>
            <span><b>Pages:</b> 11</span>
            <span><b>Variations:</b> 23</span>
            <span><b>Devices:</b> Desktop</span>
          </div>
        </div>

        <div className="legend">
          <span><span className="swatch" style={{ background: '#fff' }} />UI surface</span>
          <span><span className="swatch" style={{ background: 'repeating-linear-gradient(45deg,#f0ead8 0 4px,#e3dcc7 4px 8px)' }} />Image placeholder</span>
          <span><span className="swatch" style={{ background: 'var(--accent)' }} />Primary action / accent</span>
          <span><span className="swatch" style={{ background: '#ebe5d8' }} />Secondary surface</span>
          <span style={{ color: 'var(--accent)', fontFamily: 'Caveat', fontWeight: 700 }}>↳ orange notes = design rationale</span>
        </div>

        <Section num="01" title="Home" tag="3 directions" cols={3}
        intro="Three takes on the front door — from classic SaaS to a magazine-style editorial feel. Pick the energy first; copy and components come after.">
          <HomeA /><HomeB /><HomeC />
        </Section>

        <Section num="02" title="Solutions" tag="3 directions" cols={3}
        intro="How the catalogue is organised changes who finds what. Grid (browse), tabbed (deep-read), or matrix (compare).">
          <SolutionsA /><SolutionsB /><SolutionsC />
        </Section>

        <Section num="03" title="Case Studies" tag="3 directions · list + detail" cols={3}
        intro="Browse view + a long-form detail layout. Big-numbers card grid vs. a featured hero with a list of supporting stories.">
          <CasesA /><CasesB /><CasesC />
        </Section>

        <Section num="04" title="Testimonials" tag="2 directions" cols={2}
        intro="Quantity (wall of quotes) vs. focus (one big rotating quote). Wish-list: customer testimonial submission form.">
          <TestiA /><TestiB />
        </Section>

        <Section num="05" title="Blog / Articles" tag="List + detail" cols={2}
        intro="Editorial list with sidebar topics and a focused reader view for the detail page.">
          <BlogList /><BlogDetail />
        </Section>

        <Section num="06" title="Photo Gallery" tag="2 directions" cols={2}
        intro="Mosaic for visuals-first browsing or a date-grouped events timeline that mixes past and upcoming.">
          <GalleryA /><GalleryB />
        </Section>

        <Section num="07" title="Contact Us" tag="3 directions · including success state" cols={3}
        intro="All seven fields per spec (name, email, phone, company, country, job title, job details) — shown as one-page, multi-step, and post-submit confirmation.">
          <ContactA /><ContactB /><ContactC />
        </Section>

        <Section num="08" title="Booking" tag="Wish-list · appointment booking" cols={1}
        intro="Calendly-style demo booking. Calendar + slot picker, syncs with reps' calendars, sends confirmation emails.">
          <BookingA />
        </Section>

        <Section num="09" title="AI Chatbot · Live Chat" tag="Wish-list · 2 directions" cols={2}
        intro="Floating widget (always available) vs. inline conversational lead-capture that escalates to a live agent.">
          <div style={{gridColumn:'1 / -1', display:'flex', gap:14, alignItems:'flex-start', padding:'12px 16px', border:'2px dashed var(--accent)', background:'rgba(217,111,58,0.08)', marginBottom:4}}>
            <div style={{
              width:44, height:44, borderRadius:'50%', border:'2px solid var(--ink)',
              background:'var(--accent)', color:'#fff', flex:'0 0 44px',
              display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'3px 3px 0 var(--ink)'
            }}>
              <svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 5 Q4 3 6 3 L18 3 Q20 3 20 5 L20 14 Q20 16 18 16 L11 16 L7 19 L7 16 L6 16 Q4 16 4 14 Z" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round"/><circle cx="9" cy="9.5" r="1.1" fill="#fff"/><circle cx="12" cy="9.5" r="1.1" fill="#fff"/><circle cx="15" cy="9.5" r="1.1" fill="#fff"/></svg>
            </div>
            <div style={{flex:1}}>
              <div style={{fontFamily:'Caveat', fontSize:22, fontWeight:700, color:'var(--accent)'}}>Persistent dock: chatbot + resources folder — on every page</div>
              <div style={{fontFamily:'Kalam', fontSize:13, color:'var(--ink-soft)', marginTop:2}}>
                Bottom-right of every public wireframe (Home, Solutions, Cases, Testimonials, Blog, Gallery, Contact, Booking). The circle opens the panel below; the folder opens quick-access resources (FAQs, docs, recent inquiries).
              </div>
            </div>
          </div>
          <ChatbotA /><ChatbotB />
        </Section>

        <Section num="10" title="Admin · Login" tag="Auth + MFA" cols={1}
        intro="Password + MFA, with SSO option. Activity logged for GDPR.">
          <AdminLogin />
        </Section>

        <Section num="11" title="Admin · Inquiries" tag="Dashboard + detail" cols={1}
        intro="The core admin job: triage inquiries fast. Top-level table with search/filter/export, plus a side-panel detail view with activity log.">
          <AdminDash />
          <div style={{ height: 14 }} />
          <InquiryDetail />
        </Section>

        <Section num="12" title="Admin · Analytics" tag="Wish-list · advanced metrics" cols={1}
        intro="Volume, response time, geography, job titles. Charts are wireframe placeholders — real data wires in later.">
          <Analytics />
        </Section>

        <div className="footnote">
          end of exploration · 23 wireframes across 12 sections<br />
          <span style={{ fontSize: 14, color: 'var(--ink-faint)' }}>next: pick directions per page → mid-fi → visual design</span>
        </div>
      </div>

      <TweaksPanel title="Tweaks">
        <TweakSection label="View" />
        <TweakToggle label="Annotations" value={t.annotations} onChange={(v) => setTweak('annotations', v)} hint="Orange callouts explaining choices" />
        <TweakToggle label="Accent color" value={t.accent} onChange={(v) => setTweak('accent', v)} hint="Off = pure greyscale" />
        <TweakToggle label="Clean line style" value={t.clean} onChange={(v) => setTweak('clean', v)} hint="Drops the sketchy vibe — sans-serif type, no rotation" />
      </TweaksPanel>
    </>);

}

window.TWEAK_DEFAULTS = window.TWEAK_DEFAULTS || { annotations: true, accent: true, clean: false, density: 'comfortable' };
ReactDOM.createRoot(document.getElementById('root')).render(<App />);