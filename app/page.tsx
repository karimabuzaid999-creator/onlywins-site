export default function Home() {
  return (
    <main style={mainStyle}>
      {/* NAVBAR */}
      <header style={navBarStyle}>
        <div style={navInnerStyle}>
          {/* LEFT BRAND: LOGO + TEXT */}
          <div style={brandWrapperStyle}>
            <div style={logoCircleStyle}>OW</div>
            <div style={{ display: "flex", flexDirection: "column", lineHeight: "1.1" }}>
              <span style={brandNameStyle}>ONLYWINS</span>
              <span style={brandTagStyle}>Float Above the Pendulum</span>
            </div>
          </div>

          {/* RIGHT SIDE NAV LINKS */}
          <nav style={navLinksStyle}>
            <a style={navLinkStyle} href="/">Home</a>
            <a style={navLinkStyle} href="/signals">Signals</a>
            <a style={navLinkStyle} href="/pricing">Membership</a>
            <a style={navLinkStyle} href="/philosophy">Philosophy</a>
          </nav>

          {/* CTA */}
          <a style={ctaStyle} href="/pricing">
            Start Free Trial
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section style={heroSectionStyle}>
        {/* LEFT TEXT BLOCK */}
        <div style={heroLeftStyle}>
          <div style={pillStyle}>OnlyWins Method</div>

          <h1 style={heroHeadlineStyle}>
            WE DON’T PREDICT.
            <span style={heroHeadlineSubStyle}>WE EXECUTE.</span>
          </h1>

          <p style={heroParaStyle}>
            We trade without emotional noise. We act without excess importance.
            We float above the pendulum. No hype. No desperation. Just disciplined
            entries with controlled drawdown and structured upside.
          </p>

          <div style={heroButtonsRowStyle}>
            <a style={primaryButtonStyle} href="/pricing">
              Start Free Trial
            </a>
            <a style={secondaryButtonStyle} href="/signals">
              View Signals
            </a>
          </div>

          <div style={disclaimerStyle}>
            Educational market analysis. Not financial advice.
          </div>
        </div>

        {/* RIGHT CARD */}
        <div style={cardStyle}>
          <div>
            <div style={cardLabelStyle}>How We Operate</div>
            <div style={cardTitleStyle}>Precision. Detachment. Discipline.</div>
            <div style={cardTextStyle}>
              We specialise in five markets and nothing else. Every setup is
              filtered through risk discipline, not greed. Results are documented,
              emotionless, and repeatable.
            </div>
          </div>

          <div style={cardGridStyle}>
            <div style={miniCardStyle}>
              <div style={miniCardHeadingStyle}>Signals</div>
              <div style={miniCardMainStyle}>2–3 per week</div>
              <div style={miniCardDescStyle}>
                Structured entries with defined stops and targets.
              </div>
            </div>

            <div style={miniCardStyle}>
              <div style={miniCardHeadingStyle}>Indicator</div>
              <div style={miniCardMainStyle}>Buy / Sell model</div>
              <div style={miniCardDescStyle}>
                Our internal bias logic, delivered to you.
              </div>
            </div>

            <div style={miniCardStyle}>
              <div style={miniCardHeadingStyle}>Academy</div>
              <div style={miniCardMainStyle}>Structured training</div>
              <div style={miniCardDescStyle}>
                Detachment, market structure, execution.
              </div>
            </div>

            <div style={miniCardStyle}>
              <div style={miniCardHeadingStyle}>Jarvis AI</div>
              <div style={miniCardMainStyle}>24/7 chart review</div>
              <div style={miniCardDescStyle}>
                Send your chart. Get instant verdict: wait or execute.
              </div>
            </div>
          </div>

          <div style={fineTextStyle}>
            We operate like a desk, not a Discord circus. We don’t chase trades.
            We let high-probability setups come to us.
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={footerStyle}>
        <div style={footerInnerStyle}>
          <div style={footerColStyle}>
            <div style={footerLabelStyle}>OnlyWins</div>
            <div style={footerHeadlineStyle}>Frequency of Profit</div>
            <div style={footerTextStyle}>
              We trade without tension. We act without attachment.
              We align with the path of least resistance and execute with discipline.
            </div>
          </div>

          <div style={footerColStyle}>
            <div style={footerLabelStyle}>Navigation</div>
            <div style={footerNavListStyle}>
              <a style={footerNavItemStyle} href="/">Home</a>
              <a style={footerNavItemStyle} href="/signals">Signals</a>
              <a style={footerNavItemStyle} href="/pricing">Membership</a>
              <a style={footerNavItemStyle} href="/philosophy">Philosophy</a>
            </div>
          </div>

          <div style={footerColStyle}>
            <div style={footerLabelStyle}>Compliance</div>
            <div style={footerTextSmallStyle}>
              OnlyWins provides market analysis and educational material.
              We do not provide financial advice. Trading involves risk.
              Past performance does not guarantee future results.
            </div>
            <div style={footerCopyrightStyle}>
              © {new Date().getFullYear()} OnlyWins. Powered by Jarvis AI.
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

/* ===================== */
/* STYLE DEFINITIONS     */
/* ===================== */

const colors = {
  cream: "#F5F3EC",
  charcoal: "#2A2A2A",
  gold: "#C9AA71",
  midText: "#4E4E4E",
  footerBg: "#2A2A2A",
  footerText: "#F5F3EC",
};

// page wrapper
const mainStyle: React.CSSProperties = {
  backgroundColor: colors.cream,
  color: colors.charcoal,
  fontFamily:
    'system-ui, -apple-system, BlinkMacSystemFont, "Inter", "Roboto", "Helvetica Neue", sans-serif',
  display: "flex",
  flexDirection: "column",
  minHeight: "100vh",
};

// NAV
const navBarStyle: React.CSSProperties = {
  borderBottom: `1px solid #E2DED2`,
  backgroundColor: colors.cream,
};
const navInnerStyle: React.CSSProperties = {
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "0 24px",
  height: "80px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
};
const brandWrapperStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
};
const logoCircleStyle: React.CSSProperties = {
  height: "40px",
  width: "40px",
  borderRadius: "999px",
  border: `1px solid ${colors.gold}`,
  backgroundColor: colors.cream,
  color: colors.charcoal,
  fontSize: "10px",
  fontWeight: 600,
  letterSpacing: "0.08em",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};
const brandNameStyle: React.CSSProperties = {
  fontSize: "13px",
  fontWeight: 600,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: colors.charcoal,
};
const brandTagStyle: React.CSSProperties = {
  fontSize: "10px",
  color: colors.gold,
  letterSpacing: "0.1em",
};
const navLinksStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "18px",
  fontSize: "13px",
  color: colors.charcoal,
};
const navLinkStyle: React.CSSProperties = {
  color: colors.charcoal,
  textDecoration: "none",
};
const ctaStyle: React.CSSProperties = {
  backgroundColor: colors.gold,
  color: "#FFFFFF",
  fontSize: "12px",
  fontWeight: 500,
  textDecoration: "none",
  padding: "8px 16px",
  borderRadius: "12px",
  boxShadow: "0 16px 40px -8px rgba(201,170,113,0.45)",
};

// HERO LAYOUT
const heroSectionStyle: React.CSSProperties = {
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "64px 24px",
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "48px",
};
const heroLeftStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "24px",
};
const pillStyle: React.CSSProperties = {
  display: "inline-block",
  fontSize: "10px",
  textTransform: "uppercase",
  letterSpacing: "0.12em",
  fontWeight: 500,
  color: colors.gold,
  border: "1px solid #E2DED2",
  backgroundColor: colors.cream,
  borderRadius: "999px",
  padding: "6px 10px",
  width: "fit-content",
};
const heroHeadlineStyle: React.CSSProperties = {
  fontSize: "42px",
  fontWeight: 600,
  lineHeight: 1.15,
  color: colors.charcoal,
};
const heroHeadlineSubStyle: React.CSSProperties = {
  display: "block",
  color: colors.midText,
};
const heroParaStyle: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: 1.6,
  color: colors.midText,
  maxWidth: "480px",
};
const heroButtonsRowStyle: React.CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: "16px",
};
const primaryButtonStyle: React.CSSProperties = {
  backgroundColor: colors.gold,
  color: "#FFFFFF",
  textDecoration: "none",
  fontWeight: 500,
  borderRadius: "16px",
  padding: "12px 20px",
  fontSize: "14px",
  boxShadow: "0 20px 60px -5px rgba(201,170,113,0.45)",
};
const secondaryButtonStyle: React.CSSProperties = {
  backgroundColor: colors.cream,
  color: colors.charcoal,
  border: "1px solid #E2DED2",
  borderRadius: "16px",
  textDecoration: "none",
  fontWeight: 500,
  padding: "12px 20px",
  fontSize: "14px",
};
const disclaimerStyle: React.CSSProperties = {
  fontSize: "11px",
  color: colors.gold,
  letterSpacing: "0.08em",
};

// RIGHT MAIN CARD
const cardStyle: React.CSSProperties = {
  backgroundColor: "#FFFFFF",
  border: "1px solid #E2DED2",
  borderRadius: "20px",
  boxShadow: "0 30px 120px -20px rgba(0,0,0,0.2)",
  padding: "32px",
  display: "flex",
  flexDirection: "column",
  gap: "24px",
};
const cardLabelStyle: React.CSSProperties = {
  fontSize: "10px",
  textTransform: "uppercase",
  color: colors.gold,
  letterSpacing: "0.14em",
  fontWeight: 500,
};
const cardTitleStyle: React.CSSProperties = {
  fontSize: "20px",
  fontWeight: 600,
  lineHeight: 1.3,
  color: colors.charcoal,
  marginTop: "4px",
};
const cardTextStyle: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: 1.5,
  color: colors.midText,
  marginTop: "8px",
};

// the 2x2 mini cards inside right card
const cardGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "16px",
};
const miniCardStyle: React.CSSProperties = {
  backgroundColor: colors.cream,
  border: "1px solid #E2DED2",
  borderRadius: "16px",
  padding: "16px",
};
const miniCardHeadingStyle: React.CSSProperties = {
  fontSize: "11px",
  color: colors.gold,
  fontWeight: 500,
  textTransform: "uppercase",
  letterSpacing: "0.08em",
};
const miniCardMainStyle: React.CSSProperties = {
  fontSize: "15px",
  fontWeight: 600,
  color: colors.charcoal,
  marginTop: "4px",
};
const miniCardDescStyle: React.CSSProperties = {
  fontSize: "13px",
  lineHeight: 1.4,
  color: colors.midText,
  marginTop: "4px",
};

const fineTextStyle: React.CSSProperties = {
  fontSize: "11px",
  color: colors.midText,
  lineHeight: 1.5,
};

// FOOTER
const footerStyle: React.CSSProperties = {
  backgroundColor: colors.footerBg,
  color: colors.footerText,
  padding: "48px 24px",
  marginTop: "80px",
};
const footerInnerStyle: React.CSSperties = {
  maxWidth: "1200px",
  margin: "0 auto",
  display: "grid",
  gridTemplateColumns: "1fr 1fr 1fr",
  gap: "32px",
  fontSize: "13px",
  lineHeight: 1.5,
};
const footerColStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "12px",
};
const footerLabelStyle: React.CSSProperties = {
  color: colors.gold,
  fontSize: "10px",
  fontWeight: 500,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
};
const footerHeadlineStyle: React.CSSProperties = {
  color: colors.footerText,
  fontWeight: 600,
  fontSize: "15px",
};
const footerTextStyle: React.CSSProperties = {
  color: "#D4D4D4",
  fontSize: "13px",
  lineHeight: 1.5,
};
const footerNavListStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "4px",
};
const footerNavItemStyle: React.CSSProperties = {
  color: colors.footerText,
  fontSize: "13px",
  textDecoration: "none",
};
const footerTextSmallStyle: React.CSSProperties = {
  color: "#D4D4D4",
  fontSize: "12px",
  lineHeight: 1.5,
};
const footerCopyrightStyle: React.CSSProperties = {
  color: colors.gold,
  fontSize: "11px",
};
