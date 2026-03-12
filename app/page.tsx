"use client";

import { useState } from "react";

const CA = "3h9Zn16LacexLtyacj7JeaMoiPLQsbSccKr5z7Supump";
const X_COMMUNITY = "https://x.com/i/communities/2032059787932766632";

const TICKER_ITEMS = [
  "JPM +2.4%", "JPONZI LIVE", "ONDO FINANCE POWERED", "DEV FEES → USDC → $JPM",
  "TOKENIZED STOCKS ON-CHAIN", "YIELDS DISTRIBUTED TO HOLDERS", "BUY $JPONZI",
  "JPM +2.4%", "JPONZI LIVE", "ONDO FINANCE POWERED", "DEV FEES → USDC → $JPM",
  "TOKENIZED STOCKS ON-CHAIN", "YIELDS DISTRIBUTED TO HOLDERS", "BUY $JPONZI",
];

const STEPS = [
  {
    number: "01",
    title: "Dev Fees Collected",
    description: "Every swap generates dev fees in $JPONZI tokens. These are automatically harvested from trading activity.",
    icon: "◈",
    color: "#c8a84b",
  },
  {
    number: "02",
    title: "Swapped to USDC",
    description: "Fees are converted to USDC via Jupiter DEX aggregator — stable, liquid, no slippage surprises.",
    icon: "⟳",
    color: "#4b7fc8",
  },
  {
    number: "03",
    title: "Deployed into JPM Stocks",
    description: "USDC is deployed into Ondo Finance's tokenized JPMorgan equities — real Wall Street exposure, on-chain.",
    icon: "◆",
    color: "#00b386",
  },
  {
    number: "04",
    title: "Distributed to Holders",
    description: "Yields and appreciation from JPM positions are distributed proportionally to all $JPONZI holders.",
    icon: "◉",
    color: "#c8a84b",
  },
];

export default function Home() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(CA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <div className="scanline" />

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
        style={{ background: "rgba(5, 15, 30, 0.8)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(200,168,75,0.15)" }}>
        <div className="flex items-center gap-3">
          <span style={{ color: "var(--jpm-gold)", fontSize: "1.4rem", fontFamily: "'ITC Century', serif", fontWeight: "bold", letterSpacing: "0.05em" }}>
            J.PONZI
          </span>
          <span style={{ background: "var(--jpm-blue)", color: "var(--jpm-gold)", fontSize: "0.65rem", padding: "2px 8px", border: "1px solid rgba(200,168,75,0.4)", letterSpacing: "0.15em" }}>
            LIVE
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a href="#how" style={{ color: "rgba(232,224,208,0.7)", fontSize: "0.85rem", letterSpacing: "0.1em" }}
            className="hidden sm:block hover:opacity-100 transition-opacity">
            HOW IT WORKS
          </a>
          <a href={X_COMMUNITY} target="_blank" rel="noopener noreferrer"
            style={{ background: "var(--jpm-blue)", color: "var(--jpm-gold)", border: "1px solid rgba(200,168,75,0.5)", padding: "8px 18px", fontSize: "0.8rem", letterSpacing: "0.12em" }}
            className="hover:opacity-80 transition-opacity">
            COMMUNITY ↗
          </a>
        </div>
      </nav>

      {/* Ticker tape */}
      <div className="ticker-wrap" style={{ marginTop: "64px" }}>
        <div className="ticker-inner">
          {TICKER_ITEMS.map((item, i) => (
            <span key={i} style={{ padding: "0 32px", color: "var(--jpm-gold)", fontSize: "0.75rem", letterSpacing: "0.2em", fontFamily: "'ITC Century', serif" }}>
              {item}
              <span style={{ margin: "0 8px", opacity: 0.4 }}>|</span>
            </span>
          ))}
        </div>
      </div>

      {/* Hero */}
      <section className="money-bg" style={{ minHeight: "calc(100vh - 100px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "80px 24px", textAlign: "center", position: "relative" }}>
        <div style={{ position: "absolute", top: "20%", left: "10%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(10,49,97,0.4) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "20%", right: "10%", width: "300px", height: "300px", background: "radial-gradient(circle, rgba(200,168,75,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: "900px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "32px", padding: "6px 16px", border: "1px solid rgba(200,168,75,0.3)", background: "rgba(10,49,97,0.3)", backdropFilter: "blur(8px)" }}>
            <span className="pulse-dot" style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--jpm-green)", display: "inline-block" }} />
            <span style={{ fontSize: "0.7rem", letterSpacing: "0.25em", color: "rgba(232,224,208,0.8)" }}>
              POWERED BY ONDO FINANCE
            </span>
          </div>

          <h1 style={{ fontFamily: "'ITC Century', serif", fontSize: "clamp(3rem, 9vw, 7rem)", lineHeight: 1, marginBottom: "8px", letterSpacing: "-0.02em" }}>
            <span className="gradient-text">J.PONZI</span>
          </h1>
          <p style={{ fontFamily: "'ITC Century', serif", fontSize: "clamp(1rem, 3vw, 1.6rem)", color: "rgba(232,224,208,0.6)", letterSpacing: "0.3em", marginBottom: "40px" }}>
            JPMORGAN STOCKS, ON-CHAIN
          </p>

          <p style={{ fontSize: "clamp(1rem, 2.5vw, 1.25rem)", color: "rgba(232,224,208,0.75)", maxWidth: "620px", margin: "0 auto 56px", lineHeight: 1.7, letterSpacing: "0.02em" }}>
            Dev fees are converted to USDC, deployed into tokenized JPMorgan equities
            via Ondo Finance, and distributed back to every holder.
          </p>

          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap", marginBottom: "64px" }}>
            <a href="https://pump.fun/coin/3h9Zn16LacexLtyacj7JeaMoiPLQsbSccKr5z7Supump"
              target="_blank" rel="noopener noreferrer"
              style={{ background: "var(--jpm-gold)", color: "var(--jpm-dark)", padding: "14px 36px", fontFamily: "'ITC Century', serif", fontSize: "0.9rem", letterSpacing: "0.15em", fontWeight: "bold", border: "none", cursor: "pointer" }}
              className="hover:opacity-90 transition-opacity">
              BUY $JPONZI
            </a>
            <a href={X_COMMUNITY} target="_blank" rel="noopener noreferrer"
              style={{ background: "transparent", color: "var(--jpm-gold)", padding: "14px 36px", fontFamily: "'ITC Century', serif", fontSize: "0.9rem", letterSpacing: "0.15em", border: "1px solid rgba(200,168,75,0.5)", cursor: "pointer" }}
              className="hover:opacity-80 transition-opacity">
              JOIN COMMUNITY
            </a>
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <button onClick={handleCopy} className="ca-box"
              style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 20px", cursor: "pointer", fontFamily: "monospace", background: "none", border: "none" }}>
              <span style={{ fontSize: "0.65rem", letterSpacing: "0.2em", color: "rgba(200,168,75,0.6)" }}>CA</span>
              <span style={{ fontSize: "clamp(0.55rem, 1.5vw, 0.8rem)", color: "rgba(232,224,208,0.8)", letterSpacing: "0.05em" }}>
                {CA}
              </span>
              <span style={{ fontSize: "0.75rem", color: copied ? "var(--jpm-green)" : "rgba(200,168,75,0.6)", minWidth: "60px" }}>
                {copied ? "COPIED!" : "COPY ⧉"}
              </span>
            </button>
          </div>
        </div>

        <div style={{ position: "absolute", bottom: "32px", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "0.6rem", letterSpacing: "0.25em", color: "rgba(200,168,75,0.4)" }}>SCROLL</span>
          <div style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, rgba(200,168,75,0.4), transparent)" }} />
        </div>
      </section>

      {/* Stats bar */}
      <div style={{ background: "rgba(10,49,97,0.3)", borderTop: "1px solid rgba(200,168,75,0.15)", borderBottom: "1px solid rgba(200,168,75,0.15)", padding: "24px" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "24px", textAlign: "center" }}>
          {[
            { label: "UNDERLYING ASSET", value: "JPMorgan Chase" },
            { label: "YIELD SOURCE", value: "Ondo Finance" },
            { label: "SETTLEMENT", value: "Solana" },
            { label: "TOKEN STANDARD", value: "SPL Token" },
          ].map((stat, i) => (
            <div key={i}>
              <div style={{ fontSize: "0.6rem", letterSpacing: "0.25em", color: "rgba(200,168,75,0.6)", marginBottom: "8px" }}>{stat.label}</div>
              <div style={{ fontFamily: "'ITC Century', serif", fontSize: "1.1rem", color: "var(--jpm-light)" }}>{stat.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <section id="how" className="money-bg" style={{ padding: "120px 24px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: "80px" }}>
            <div style={{ fontSize: "0.65rem", letterSpacing: "0.3em", color: "rgba(200,168,75,0.6)", marginBottom: "16px" }}>
              THE MECHANISM
            </div>
            <h2 style={{ fontFamily: "'ITC Century', serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", lineHeight: 1.1 }}>
              <span className="gradient-text">HOW IT WORKS</span>
            </h2>
            <p style={{ marginTop: "20px", color: "rgba(232,224,208,0.6)", maxWidth: "500px", margin: "20px auto 0", lineHeight: 1.7 }}>
              A fully automated yield machine that turns memecoin activity into real-world equity exposure.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px", marginBottom: "80px" }}>
            {STEPS.map((step, i) => (
              <div key={i} className="step-card" style={{ padding: "32px 24px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: "-16px", right: "12px", fontFamily: "'ITC Century', serif", fontSize: "5rem", color: "rgba(200,168,75,0.06)", lineHeight: 1, pointerEvents: "none", userSelect: "none" }}>
                  {step.number}
                </div>
                <div style={{ fontSize: "2rem", marginBottom: "20px", color: step.color }}>
                  {step.icon}
                </div>
                <div style={{ fontSize: "0.65rem", letterSpacing: "0.2em", color: "rgba(200,168,75,0.5)", marginBottom: "12px" }}>
                  STEP {step.number}
                </div>
                <h3 style={{ fontFamily: "'ITC Century', serif", fontSize: "1.15rem", color: "var(--jpm-light)", marginBottom: "16px", lineHeight: 1.3 }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: "0.875rem", color: "rgba(232,224,208,0.65)", lineHeight: 1.7 }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Flow diagram */}
          <div style={{ background: "rgba(10,49,97,0.2)", border: "1px solid rgba(200,168,75,0.15)", padding: "40px", textAlign: "center" }}>
            <div style={{ fontSize: "0.65rem", letterSpacing: "0.3em", color: "rgba(200,168,75,0.5)", marginBottom: "32px" }}>
              AUTOMATED FLOW
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: "0" }}>
              {[
                { label: "$JPONZI", sub: "Dev Fees" },
                { arrow: "→" },
                { label: "USDC", sub: "via Jupiter" },
                { arrow: "→" },
                { label: "$JPM", sub: "via Ondo" },
                { arrow: "→" },
                { label: "HOLDERS", sub: "Distribution" },
              ].map((item, i) =>
                "arrow" in item ? (
                  <span key={i} style={{ color: "rgba(200,168,75,0.4)", fontSize: "1.5rem", padding: "0 16px" }}>{item.arrow}</span>
                ) : (
                  <div key={i} style={{ textAlign: "center", padding: "16px 24px", background: "rgba(10,49,97,0.4)", border: "1px solid rgba(200,168,75,0.2)", minWidth: "120px" }}>
                    <div style={{ fontFamily: "'ITC Century', serif", fontSize: "1.1rem", color: "var(--jpm-gold)" }}>{item.label}</div>
                    <div style={{ fontSize: "0.6rem", letterSpacing: "0.15em", color: "rgba(232,224,208,0.4)", marginTop: "6px" }}>{item.sub}</div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Ondo Finance section */}
      <section style={{ padding: "80px 24px", background: "rgba(0,0,0,0.3)" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: "0.65rem", letterSpacing: "0.3em", color: "rgba(200,168,75,0.6)", marginBottom: "24px" }}>
            BUILT ON
          </div>
          <h2 style={{ fontFamily: "'ITC Century', serif", fontSize: "clamp(1.5rem, 4vw, 2.5rem)", marginBottom: "24px" }}>
            <span style={{ color: "var(--jpm-gold)" }}>Ondo Finance</span>
          </h2>
          <p style={{ color: "rgba(232,224,208,0.7)", lineHeight: 1.8, fontSize: "1rem", marginBottom: "40px" }}>
            Ondo Finance tokenizes institutional-grade financial products and brings them on-chain.
            Their products provide exposure to real-world assets like US Treasuries
            and equities — including JPMorgan Chase — with on-chain yield distribution.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px" }}>
            {[
              { label: "Real-World Assets", desc: "Tokenized equities & T-bills" },
              { label: "On-Chain Yield", desc: "Automated distribution" },
              { label: "Institutional Grade", desc: "Audited & transparent" },
            ].map((item, i) => (
              <div key={i} style={{ padding: "24px 20px", border: "1px solid rgba(200,168,75,0.15)", background: "rgba(10,49,97,0.15)" }}>
                <div style={{ fontFamily: "'ITC Century', serif", fontSize: "0.95rem", color: "var(--jpm-light)", marginBottom: "10px" }}>{item.label}</div>
                <div style={{ fontSize: "0.78rem", color: "rgba(232,224,208,0.5)" }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community CTA */}
      <section style={{ padding: "120px 24px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(10,49,97,0.4) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: "700px", margin: "0 auto" }}>
          <div style={{ fontSize: "0.65rem", letterSpacing: "0.3em", color: "rgba(200,168,75,0.6)", marginBottom: "24px" }}>
            JOIN THE MOVEMENT
          </div>
          <h2 style={{ fontFamily: "'ITC Century', serif", fontSize: "clamp(2rem, 6vw, 4rem)", lineHeight: 1.1, marginBottom: "32px" }}>
            <span className="gradient-text">BE YOUR OWN</span>
            <br />
            <span style={{ color: "var(--jpm-light)" }}>BANKER</span>
          </h2>
          <p style={{ color: "rgba(232,224,208,0.65)", lineHeight: 1.8, marginBottom: "48px", fontSize: "1rem" }}>
            Jamie Dimon doesn&apos;t want you to know about this.
            Every $JPONZI holder earns from the same JPMorgan machine
            that Wall Street has kept to themselves — until now.
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="https://pump.fun/coin/3h9Zn16LacexLtyacj7JeaMoiPLQsbSccKr5z7Supump"
              target="_blank" rel="noopener noreferrer"
              style={{ background: "var(--jpm-gold)", color: "var(--jpm-dark)", padding: "16px 40px", fontFamily: "'ITC Century', serif", fontSize: "0.95rem", letterSpacing: "0.15em", fontWeight: "bold" }}
              className="hover:opacity-90 transition-opacity">
              BUY ON PUMP.FUN
            </a>
            <a href={X_COMMUNITY} target="_blank" rel="noopener noreferrer"
              style={{ background: "transparent", color: "var(--jpm-light)", padding: "16px 40px", fontFamily: "'ITC Century', serif", fontSize: "0.95rem", letterSpacing: "0.15em", border: "1px solid rgba(232,224,208,0.3)" }}
              className="hover:opacity-80 transition-opacity">
              X COMMUNITY ↗
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: "40px 24px", borderTop: "1px solid rgba(200,168,75,0.1)", textAlign: "center" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ fontFamily: "'ITC Century', serif", fontSize: "1.2rem", color: "var(--jpm-gold)", marginBottom: "16px", letterSpacing: "0.1em" }}>
            J.PONZI
          </div>
          <p style={{ fontSize: "0.7rem", color: "rgba(232,224,208,0.3)", lineHeight: 1.8, maxWidth: "600px", margin: "0 auto 24px" }}>
            $JPONZI is a memecoin on Solana. This is not financial advice. Crypto assets are highly volatile
            and speculative. The token has no intrinsic value and you should only invest what you can afford to lose.
          </p>
          <div style={{ display: "flex", gap: "24px", justifyContent: "center", fontSize: "0.75rem", letterSpacing: "0.15em", color: "rgba(200,168,75,0.5)" }}>
            <a href={X_COMMUNITY} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">X COMMUNITY</a>
            <a href="https://pump.fun/coin/3h9Zn16LacexLtyacj7JeaMoiPLQsbSccKr5z7Supump" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">PUMP.FUN</a>
          </div>
        </div>
      </footer>
    </>
  );
}
