import { useState, useEffect, useMemo, useCallback, useRef } from "react";

const fetchHoldings = () =>
  new Promise((res) =>
    setTimeout(
      () =>
        res([
          { coin: "USDC", coinName: "USDC", logo: "https://coin-images.coingecko.com/coins/images/6319/large/usdc.png?1696506694", currentPrice: 85.41, totalHolding: 0.0015339999999994802, averageBuyPrice: 1.5863185433764244, stcg: { balance: 0.0015339999999994802, gain: 0.12858552735441697 }, ltcg: { balance: 0, gain: 0 } },
          { coin: "WETH", coinName: "Polygon PoS Bridged WETH (Polygon POS)", logo: "https://coin-images.coingecko.com/coins/images/2518/large/weth.png?1696503332", currentPrice: 211756, totalHolding: 0.00023999998390319965, averageBuyPrice: 3599.856066001555, stcg: { balance: 0.00023999998390319965, gain: 49.957471193511736 }, ltcg: { balance: 0, gain: 0 } },
          { coin: "SOL", coinName: "SOL (Wormhole)", logo: "https://coin-images.coingecko.com/coins/images/22876/large/SOL_wh_small.png?1696522175", currentPrice: 14758.01, totalHolding: 3.469446951953614e-17, averageBuyPrice: 221.42847548590152, stcg: { balance: 3.469446951953614e-17, gain: 5.043389846205066e-13 }, ltcg: { balance: 0, gain: 0 } },
          { coin: "WPOL", coinName: "Wrapped POL", logo: "https://koinx-statics.s3.ap-south-1.amazonaws.com/currencies/DefaultCoin.svg", currentPrice: 22.08, totalHolding: 2.3172764293128694, averageBuyPrice: 0.5227311370876341, stcg: { balance: 1.3172764293128694, gain: 49.954151016387065 }, ltcg: { balance: 1, gain: 20 } },
          { coin: "MATIC", coinName: "Polygon", logo: "https://coin-images.coingecko.com/coins/images/4713/large/polygon.png?1698233745", currentPrice: 22.22, totalHolding: 2.75145540184285, averageBuyPrice: 0.6880274617804887, stcg: { balance: 2.75145540184285, gain: 59.244262152615974 }, ltcg: { balance: 0, gain: 0 } },
          { coin: "GONE", coinName: "Gone", logo: "https://koinx-statics.s3.ap-south-1.amazonaws.com/currencies/DefaultCoin.svg", currentPrice: 0.0001462, totalHolding: 696324.3075326696, averageBuyPrice: 0.00001637624055112482, stcg: { balance: 696324.3075326696, gain: 90.39943939952589 }, ltcg: { balance: 0, gain: 0 } },
          { coin: "USDT", coinName: "Arbitrum Bridged USDT (Arbitrum)", logo: "https://coin-images.coingecko.com/coins/images/325/large/Tether.png?1696501661", currentPrice: 85.42, totalHolding: 0.0001580000000558357, averageBuyPrice: 1.4988059369185402, stcg: { balance: 0.0001580000000558357, gain: 0.01325954866665267 }, ltcg: { balance: 0, gain: 0 } },
          { coin: "ETH", coinName: "Ethereum", logo: "https://coin-images.coingecko.com/coins/images/279/large/ethereum.png?1696501628", currentPrice: 216182, totalHolding: 0.0004211938732637162, averageBuyPrice: 3909.792264648455, stcg: { balance: 0.0004211938732637162, gain: 89.40775336229291 }, ltcg: { balance: 0, gain: 0 } },
          { coin: "LINK", coinName: "Chainlink", logo: "https://coin-images.coingecko.com/coins/images/877/large/chainlink-new-logo.png?1696502009", currentPrice: 1450.14, totalHolding: 0.000047233224826389, averageBuyPrice: 9.172984515948809, stcg: { balance: 0.000047233224826389, gain: 0.06806151900976895 }, ltcg: { balance: 0, gain: 0 } },
          { coin: "FTM", coinName: "Fantom", logo: "https://koinx-statics.s3.ap-south-1.amazonaws.com/currencies/DefaultCoin.svg", currentPrice: 52.99, totalHolding: 0.04265758808550148, averageBuyPrice: 1.7040326829291739, stcg: { balance: 0.04265758808550148, gain: 2.1877356683780986 }, ltcg: { balance: 0, gain: 0 } },
          { coin: "EZ", coinName: "EasyFi V2", logo: "https://koinx-statics.s3.ap-south-1.amazonaws.com/currencies/DefaultCoin.svg", currentPrice: 0.885074, totalHolding: 0.0005424384664524931, averageBuyPrice: 6.539367177529248, stcg: { balance: 0.0005424384664524931, gain: -0.0030671061200917595 }, ltcg: { balance: 0, gain: 0 } },
          { coin: "WELT", coinName: "Fabwelt", logo: "https://coin-images.coingecko.com/coins/images/20505/large/welt.PNG?1696519911", currentPrice: 0.060863, totalHolding: 1.063542780948968, averageBuyPrice: 0.01520546569793174, stcg: { balance: 1.063542780948968, gain: 0.048558741002894576 }, ltcg: { balance: 0, gain: 0 } },
        ]),
      600
    )
  );

const fetchCapitalGains = () =>
  new Promise((res) =>
    setTimeout(
      () =>
        res({
          capitalGains: {
            stcg: { profits: 70200.88, losses: 1548.53 },
            ltcg: { profits: 5020, losses: 3050 },
          },
        }),
      400
    )
  );

const calcNetGains = (profits, losses) => profits - losses;
const calcRealisedGains = (stcg, ltcg) =>
  calcNetGains(stcg.profits, stcg.losses) + calcNetGains(ltcg.profits, ltcg.losses);

const calcAfterHarvesting = (baseGains, selectedHoldings) => {
  let stcgProfitsDelta = 0, stcgLossesDelta = 0, ltcgProfitsDelta = 0, ltcgLossesDelta = 0;
  selectedHoldings.forEach((h) => {
    if (h.stcg.gain > 0) stcgProfitsDelta += h.stcg.gain;
    else stcgLossesDelta += Math.abs(h.stcg.gain);
    if (h.ltcg.gain > 0) ltcgProfitsDelta += h.ltcg.gain;
    else ltcgLossesDelta += Math.abs(h.ltcg.gain);
  });
  return {
    stcg: { profits: baseGains.stcg.profits + stcgProfitsDelta, losses: baseGains.stcg.losses + stcgLossesDelta },
    ltcg: { profits: baseGains.ltcg.profits + ltcgProfitsDelta, losses: baseGains.ltcg.losses + ltcgLossesDelta },
  };
};

const fmt = (n) =>
  new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Math.abs(n));

const fmtHolding = (n) => {
  if (Math.abs(n) < 1e-6) return n.toExponential(2);
  if (Math.abs(n) > 1000) return n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
  return n.toFixed(4);
};

const SORT_STATES = ["default", "desc", "asc"];

// ─── Theme tokens ─────────────────────────────────────────────────────────────
const themes = {
  dark: {
    bg: "#060f1a",
    headerBg: "#0a1628",
    headerBorder: "#1e3a5f",
    cardBg: "#0f1d2e",
    cardBorder: "#1e3a5f",
    cardText: "#e2e8f0",
    mutedText: "#94a3b8",
    dimText: "#64748b",
    rowHover: "rgba(59,130,246,0.08)",
    rowBorder: "#1e3a5f",
    skeletonA: "#1e2d45",
    skeletonB: "#243552",
    netRowBorder: "#1e3a5f",
    realisedBorder: "#1e3a5f",
    tooltipBg: "#0f1d2e",
    tooltipBorder: "#1e3a5f",
    tooltipText: "#cbd5e1",
    switchTrack: "#1e3a5f",
    switchKnob: "#3b82f6",
    themeIcon: "🌙",
  },
  light: {
    bg: "#f0f4f8",
    headerBg: "#ffffff",
    headerBorder: "#e2e8f0",
    cardBg: "#ffffff",
    cardBorder: "#e2e8f0",
    cardText: "#1e293b",
    mutedText: "#64748b",
    dimText: "#94a3b8",
    rowHover: "rgba(59,130,246,0.06)",
    rowBorder: "#e9eef5",
    skeletonA: "#e2e8f0",
    skeletonB: "#cbd5e1",
    netRowBorder: "#e2e8f0",
    realisedBorder: "#e2e8f0",
    tooltipBg: "#ffffff",
    tooltipBorder: "#cbd5e1",
    tooltipText: "#334155",
    switchTrack: "#e2e8f0",
    switchKnob: "#3b82f6",
    themeIcon: "☀️",
  },
};

// ─── Components ───────────────────────────────────────────────────────────────

const Skeleton = ({ w = "100%", h = 16, r = 4, t }) => (
  <div style={{
    width: w, height: h, borderRadius: r,
    background: `linear-gradient(90deg, ${t.skeletonA} 25%, ${t.skeletonB} 50%, ${t.skeletonA} 75%)`,
    backgroundSize: "200% 100%",
    animation: "shimmer 1.4s infinite",
  }} />
);

const GainValue = ({ value, prefix = "₹", onBlue = false }) => {
  const isNeg = value < 0;
  const color = onBlue
    ? (isNeg ? "#fca5a5" : "#bbf7d0")
    : (isNeg ? "#ef4444" : "#22c55e");
  return (
    <span style={{ color, fontWeight: 600 }}>
      {isNeg ? "- " : "+ "}{prefix}{fmt(value)}
    </span>
  );
};

const InfoIcon = ({ color = "#64748b" }) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{ display: "inline", verticalAlign: "middle", flexShrink: 0 }}>
    <circle cx="8" cy="8" r="7" stroke={color} strokeWidth="1.5" />
    <path d="M8 7v5M8 5v1" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const SortIcon = ({ state }) => {
  if (state === "default") return <span style={{ opacity: 0.35, fontSize: 11, marginLeft: 3 }}>⇅</span>;
  if (state === "desc") return <span style={{ fontSize: 11, marginLeft: 3, color: "#3b82f6" }}>↑</span>;
  return <span style={{ fontSize: 11, marginLeft: 3, color: "#3b82f6" }}>↓</span>;
};

const ThemeSwitch = ({ isDark, onToggle }) => (
  <button
    onClick={onToggle}
    title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    style={{
      background: isDark ? "#1e3a5f" : "#e2e8f0",
      border: "none",
      borderRadius: 20,
      width: 52,
      height: 28,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      padding: "0 4px",
      position: "relative",
      transition: "background 0.25s",
    }}
  >
    <div style={{
      width: 20, height: 20, borderRadius: "50%",
      background: "#3b82f6",
      position: "absolute",
      left: isDark ? 28 : 4,
      transition: "left 0.22s cubic-bezier(.4,0,.2,1)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 11,
    }}>
      {isDark ? "🌙" : "☀️"}
    </div>
  </button>
);

const HowItWorksTooltip = ({ t }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setVisible(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} style={{ position: "relative", display: "inline-block" }}>
      <button
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        onClick={() => setVisible(v => !v)}
        style={{
          background: "transparent", border: "none",
          color: "#3b82f6", cursor: "pointer", fontSize: 13,
          padding: 0, fontWeight: 500, textDecoration: "underline",
          textUnderlineOffset: 2,
        }}
      >
        How it works?
      </button>
      {visible && (
        <div style={{
          position: "absolute", top: "calc(100% + 10px)", left: 0,
          zIndex: 50, width: 320,
          background: t.tooltipBg,
          border: `1px solid ${t.tooltipBorder}`,
          borderRadius: 10,
          boxShadow: "0 8px 32px rgba(0,0,0,0.22)",
          padding: "14px 16px",
          animation: "fadeIn 0.15s ease",
        }}>
          {/* arrow */}
          <div style={{
            position: "absolute", top: -7, left: 16,
            width: 12, height: 12,
            background: t.tooltipBg,
            border: `1px solid ${t.tooltipBorder}`,
            borderRight: "none", borderBottom: "none",
            transform: "rotate(45deg)",
          }} />
          <p style={{ color: t.tooltipText, fontSize: 13, lineHeight: 1.6, margin: "0 0 10px", fontStyle: "italic" }}>
            Tax-loss harvesting is a strategy where you sell assets at a loss to offset your capital gains, thereby reducing your overall tax liability.
          </p>
          <ul style={{ color: t.mutedText, fontSize: 12, lineHeight: 1.75, margin: 0, paddingLeft: 16 }}>
            <li>Select holdings below to simulate selling them</li>
            <li>Losses are offset against your realised gains</li>
            <li>The "After Harvesting" card updates in real-time</li>
            <li>You can then re-buy the same assets to maintain exposure</li>
          </ul>
          <a href="#" style={{ color: "#3b82f6", fontSize: 12, display: "inline-block", marginTop: 8 }}
            onClick={e => e.preventDefault()}>Know More →</a>
        </div>
      )}
    </div>
  );
};

const PreHarvestingCard = ({ capitalGains, loading, t }) => {
  if (loading) return (
    <div className="pre-card" style={{ background: t.cardBg, border: `1px solid ${t.cardBorder}` }}>
      <div style={{ marginBottom: 16 }}><Skeleton w="160px" h={20} t={t} /></div>
      {[1, 2, 3].map(i => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, gap: 12 }}>
          <Skeleton w="100px" t={t} /><Skeleton w="80px" t={t} /><Skeleton w="80px" t={t} />
        </div>
      ))}
      <div style={{ marginTop: 16 }}><Skeleton w="60%" h={28} t={t} /></div>
    </div>
  );
  if (!capitalGains) return null;
  const { stcg, ltcg } = capitalGains;
  const stcgNet = calcNetGains(stcg.profits, stcg.losses);
  const ltcgNet = calcNetGains(ltcg.profits, ltcg.losses);
  const realised = stcgNet + ltcgNet;

  return (
    <div className="pre-card" style={{ background: t.cardBg, border: `1px solid ${t.cardBorder}` }}>
      <h2 style={{ fontSize: 18, fontWeight: 600, color: t.cardText, marginBottom: 20 }}>Pre Harvesting</h2>
      <div className="gains-table">
        <div className="gains-row header-row">
          <span />
          <span style={{ color: t.mutedText, fontSize: 13 }}>Short-term</span>
          <span style={{ color: t.mutedText, fontSize: 13 }}>Long-term</span>
        </div>
        <div className="gains-row">
          <span style={{ color: t.mutedText }}>Profits</span>
          <span style={{ color: t.cardText }}>₹ {fmt(stcg.profits)}</span>
          <span style={{ color: t.cardText }}>₹ {fmt(ltcg.profits)}</span>
        </div>
        <div className="gains-row">
          <span style={{ color: t.mutedText }}>Losses</span>
          <span style={{ color: t.cardText }}>- ₹ {fmt(stcg.losses)}</span>
          <span style={{ color: t.cardText }}>- ₹ {fmt(ltcg.losses)}</span>
        </div>
        <div className="gains-row net-row" style={{ borderTopColor: t.netRowBorder }}>
          <span style={{ color: t.cardText, fontWeight: 600 }}>Net Capital Gains</span>
          <span style={{ fontWeight: 600 }}><GainValue value={stcgNet} /></span>
          <span style={{ fontWeight: 600 }}><GainValue value={ltcgNet} /></span>
        </div>
      </div>
      <div style={{ marginTop: 20, paddingTop: 16, borderTop: `1px solid ${t.realisedBorder}` }}>
        <span style={{ color: t.mutedText, fontSize: 14 }}>Realised Capital Gains: </span>
        <span style={{ color: t.cardText, fontSize: 22, fontWeight: 700, marginLeft: 8 }}>
          {realised < 0 ? "- " : ""}₹{fmt(realised)}
        </span>
      </div>
    </div>
  );
};

const AfterHarvestingCard = ({ afterGains, loading, savings, t }) => {
  if (loading) return (
    <div className="after-card">
      <div style={{ marginBottom: 16 }}><Skeleton w="160px" h={20} t={t} /></div>
      {[1, 2, 3].map(i => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, gap: 12 }}>
          <Skeleton w="100px" t={t} /><Skeleton w="80px" t={t} /><Skeleton w="80px" t={t} />
        </div>
      ))}
    </div>
  );
  if (!afterGains) return null;
  const { stcg, ltcg } = afterGains;
  const stcgNet = calcNetGains(stcg.profits, stcg.losses);
  const ltcgNet = calcNetGains(ltcg.profits, ltcg.losses);
  const effective = stcgNet + ltcgNet;

  return (
    <div className="after-card">
      <h2 style={{ fontSize: 18, fontWeight: 600, color: "#fff", marginBottom: 20 }}>After Harvesting</h2>
      <div className="gains-table">
        <div className="gains-row header-row">
          <span />
          <span style={{ color: "rgba(255,255,255,0.65)", fontSize: 13 }}>Short-term</span>
          <span style={{ color: "rgba(255,255,255,0.65)", fontSize: 13 }}>Long-term</span>
        </div>
        <div className="gains-row">
          <span style={{ color: "rgba(255,255,255,0.75)" }}>Profits</span>
          <span style={{ color: "#fff" }}>₹ {fmt(stcg.profits)}</span>
          <span style={{ color: "#fff" }}>₹ {fmt(ltcg.profits)}</span>
        </div>
        <div className="gains-row">
          <span style={{ color: "rgba(255,255,255,0.75)" }}>Losses</span>
          <span style={{ color: "#fff" }}>- ₹ {fmt(stcg.losses)}</span>
          <span style={{ color: "#fff" }}>- ₹ {fmt(ltcg.losses)}</span>
        </div>
        <div className="gains-row net-row" style={{ borderTopColor: "rgba(255,255,255,0.15)" }}>
          <span style={{ color: "rgba(255,255,255,0.9)", fontWeight: 600 }}>Net Capital Gains</span>
          <span style={{ fontWeight: 600 }}><GainValue value={stcgNet} onBlue /></span>
          <span style={{ fontWeight: 600 }}><GainValue value={ltcgNet} onBlue /></span>
        </div>
      </div>
      <div style={{ marginTop: 16, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.15)" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
          <span style={{ color: "rgba(255,255,255,0.8)", fontSize: 14 }}>Effective Capital Gains:</span>
          <span style={{ color: "#fff", fontSize: 22, fontWeight: 700 }}>
            {effective < 0 ? "- " : ""}₹{fmt(effective)}
          </span>
        </div>
        {savings > 0 && (
          <div style={{ marginTop: 10, background: "rgba(255,255,255,0.15)", borderRadius: 8, padding: "8px 12px", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 16 }}>🎉</span>
            <span style={{ color: "#fff", fontSize: 13 }}>
              You are going to save upto{" "}
              <strong style={{ color: "#fde68a" }}>₹{fmt(savings)}</strong>
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

const DefaultCoinIcon = ({ symbol }) => (
  <div style={{
    width: 32, height: 32, borderRadius: "50%",
    background: "linear-gradient(135deg, #1e3a5f, #2563eb)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 11, fontWeight: 700, color: "#93c5fd", flexShrink: 0,
  }}>
    {(symbol || "?").slice(0, 2).toUpperCase()}
  </div>
);

const CoinLogo = ({ logo, coin }) => {
  const [err, setErr] = useState(false);
  if (err || !logo || logo.includes("DefaultCoin")) return <DefaultCoinIcon symbol={coin} />;
  return (
    <img src={logo} alt={coin} width={32} height={32}
      style={{ borderRadius: "50%", objectFit: "cover", flexShrink: 0 }}
      onError={() => setErr(true)} />
  );
};

const HoldingsTable = ({ holdings, selectedCoins, onToggle, onSelectAll, loading, t,
  stcgSort, ltcgSort, onStcgSort, onLtcgSort }) => {
  const allSelected = holdings.length > 0 && selectedCoins.size === holdings.length;
  const someSelected = selectedCoins.size > 0 && !allSelected;

  const thS = {
    padding: "12px 8px", textAlign: "left",
    color: t.dimText, fontSize: 13, fontWeight: 500, whiteSpace: "nowrap",
  };

  if (loading) return (
    <div style={{ padding: "24px 0" }}>
      {[1, 2, 3, 4].map(i => (
        <div key={i} style={{ display: "flex", gap: 16, padding: "12px 0", borderBottom: `1px solid ${t.rowBorder}`, alignItems: "center" }}>
          <Skeleton w={20} h={20} r={4} t={t} />
          <Skeleton w={32} h={32} r={16} t={t} />
          <Skeleton w="120px" t={t} />
          <div style={{ marginLeft: "auto", display: "flex", gap: 32 }}>
            <Skeleton w="80px" t={t} /><Skeleton w="80px" t={t} /><Skeleton w="80px" t={t} />
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 720 }}>
        <thead>
          <tr style={{ borderBottom: `1px solid ${t.rowBorder}` }}>
            <th style={{ width: 44, padding: "12px 8px" }}>
              <input type="checkbox" checked={allSelected}
                ref={el => { if (el) el.indeterminate = someSelected; }}
                onChange={() => onSelectAll(!allSelected)}
                style={{ cursor: "pointer", accentColor: "#3b82f6", width: 16, height: 16 }} />
            </th>
            <th style={thS}>Asset</th>
            <th style={{ ...thS, textAlign: "right" }}>
              <div>Holdings</div>
              <div style={{ fontSize: 11, color: t.dimText, fontWeight: 400 }}>Current Market Rate</div>
            </th>
            <th style={{ ...thS, textAlign: "right" }}>Total Current Value</th>
            <th
              style={{ ...thS, textAlign: "right", cursor: "pointer", userSelect: "none" }}
              onClick={onStcgSort}
            >
              <span style={{ color: stcgSort !== "default" ? "#3b82f6" : t.dimText }}>Short-term</span>
              <SortIcon state={stcgSort} />
            </th>
            <th
              style={{ ...thS, textAlign: "right", cursor: "pointer", userSelect: "none" }}
              onClick={onLtcgSort}
            >
              <span style={{ color: ltcgSort !== "default" ? "#3b82f6" : t.dimText }}>Long-Term</span>
              <SortIcon state={ltcgSort} />
            </th>
            <th style={{ ...thS, textAlign: "right" }}>Amount to Sell</th>
          </tr>
        </thead>
        <tbody>
          {holdings.map((h, i) => {
            const selected = selectedCoins.has(h.__origIdx);
            const totalValue = h.currentPrice * h.totalHolding;
            return (
              <tr key={i}
                style={{
                  borderBottom: `1px solid ${t.rowBorder}`,
                  background: selected ? t.rowHover : "transparent",
                  transition: "background 0.15s",
                  cursor: "pointer",
                }}
                onClick={() => onToggle(h.__origIdx)}
              >
                <td style={{ padding: "14px 8px", textAlign: "center" }} onClick={e => e.stopPropagation()}>
                  <input type="checkbox" checked={selected}
                    onChange={() => onToggle(h.__origIdx)}
                    style={{ cursor: "pointer", accentColor: "#3b82f6", width: 16, height: 16 }} />
                </td>
                <td style={{ padding: "14px 8px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <CoinLogo logo={h.logo} coin={h.coin} />
                    <div>
                      <div style={{ color: t.cardText, fontWeight: 600, fontSize: 14 }}>
                        {h.coinName.length > 22 ? h.coin : h.coinName}
                      </div>
                      <div style={{ color: t.dimText, fontSize: 12 }}>{h.coin}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "14px 8px", textAlign: "right" }}>
                  <div style={{ color: t.cardText, fontSize: 13 }}>{fmtHolding(h.totalHolding)} {h.coin}</div>
                  <div style={{ color: t.dimText, fontSize: 12 }}>₹ {fmt(h.currentPrice)}/{h.coin}</div>
                </td>
                <td style={{ padding: "14px 8px", textAlign: "right", color: t.cardText, fontSize: 13 }}>
                  ₹ {fmt(totalValue)}
                </td>
                <td style={{ padding: "14px 8px", textAlign: "right" }}>
                  <GainValue value={h.stcg.gain} />
                  <div style={{ color: t.dimText, fontSize: 11, marginTop: 2 }}>
                    {fmtHolding(h.stcg.balance)} {h.coin}
                  </div>
                </td>
                <td style={{ padding: "14px 8px", textAlign: "right" }}>
                  {h.ltcg.gain !== 0 ? (
                    <>
                      <GainValue value={h.ltcg.gain} />
                      <div style={{ color: t.dimText, fontSize: 11, marginTop: 2 }}>
                        {fmtHolding(h.ltcg.balance)} {h.coin}
                      </div>
                    </>
                  ) : (
                    <span style={{ color: t.dimText }}>-</span>
                  )}
                </td>
                <td style={{ padding: "14px 8px", textAlign: "right", color: selected ? "#3b82f6" : t.dimText, fontWeight: selected ? 600 : 400 }}>
                  {selected ? `${fmtHolding(h.totalHolding)} ${h.coin}` : "-"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default function TaxHarvesting() {
  const [holdings, setHoldings] = useState([]);
  const [capitalGains, setCapitalGains] = useState(null);
  const [loadingHoldings, setLoadingHoldings] = useState(true);
  const [loadingGains, setLoadingGains] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCoins, setSelectedCoins] = useState(new Set());
  const [showAll, setShowAll] = useState(false);
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [stcgSort, setStcgSort] = useState("default");
  const [ltcgSort, setLtcgSort] = useState("default");

  const t = isDark ? themes.dark : themes.light;

  useEffect(() => {
    fetchHoldings()
      .then(data => {
        setHoldings(data.map((h, i) => ({ ...h, __origIdx: i })));
        setLoadingHoldings(false);
      })
      .catch(() => { setError("Failed to load holdings"); setLoadingHoldings(false); });
    fetchCapitalGains()
      .then(data => { setCapitalGains(data.capitalGains); setLoadingGains(false); })
      .catch(() => { setError("Failed to load capital gains"); setLoadingGains(false); });
  }, []);

  const handleStcgSort = useCallback(() => {
    setStcgSort(prev => {
      const idx = SORT_STATES.indexOf(prev);
      return SORT_STATES[(idx + 1) % SORT_STATES.length];
    });
    setLtcgSort("default");
  }, []);

  const handleLtcgSort = useCallback(() => {
    setLtcgSort(prev => {
      const idx = SORT_STATES.indexOf(prev);
      return SORT_STATES[(idx + 1) % SORT_STATES.length];
    });
    setStcgSort("default");
  }, []);

  const sortedHoldings = useMemo(() => {
    const copy = [...holdings];
    if (stcgSort === "desc") copy.sort((a, b) => b.stcg.gain - a.stcg.gain);
    else if (stcgSort === "asc") copy.sort((a, b) => a.stcg.gain - b.stcg.gain);
    else if (ltcgSort === "desc") copy.sort((a, b) => b.ltcg.gain - a.ltcg.gain);
    else if (ltcgSort === "asc") copy.sort((a, b) => a.ltcg.gain - b.ltcg.gain);
    return copy;
  }, [holdings, stcgSort, ltcgSort]);

  const displayedHoldings = showAll ? sortedHoldings : sortedHoldings.slice(0, 6);

  const selectedHoldings = useMemo(
    () => [...selectedCoins].map(i => holdings[i]).filter(Boolean),
    [selectedCoins, holdings]
  );

  const afterGains = useMemo(() => {
    if (!capitalGains) return null;
    return calcAfterHarvesting(capitalGains, selectedHoldings);
  }, [capitalGains, selectedHoldings]);

  const preRealised = useMemo(() => {
    if (!capitalGains) return 0;
    return calcRealisedGains(capitalGains.stcg, capitalGains.ltcg);
  }, [capitalGains]);

  const postEffective = useMemo(() => {
    if (!afterGains) return 0;
    return calcNetGains(afterGains.stcg.profits, afterGains.stcg.losses) +
      calcNetGains(afterGains.ltcg.profits, afterGains.ltcg.losses);
  }, [afterGains]);

  const savings = useMemo(() => {
    const s = preRealised - postEffective;
    return s > 0 ? s : 0;
  }, [preRealised, postEffective]);

  const handleToggle = useCallback((idx) => {
    setSelectedCoins(prev => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx); else next.add(idx);
      return next;
    });
  }, []);

  const handleSelectAll = useCallback((selectAll) => {
    if (selectAll) setSelectedCoins(new Set(holdings.map((_, i) => i)));
    else setSelectedCoins(new Set());
  }, [holdings]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        @keyframes fadeIn { from{opacity:0;transform:translateY(-4px)} to{opacity:1;transform:translateY(0)} }
        .pre-card { border-radius: 12px; padding: 24px; flex: 1; min-width: 0; }
        .after-card {
          background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 60%, #1e40af 100%);
          border-radius: 12px; padding: 24px; flex: 1.1; min-width: 0;
        }
        .gains-table { display: flex; flex-direction: column; gap: 10px; }
        .gains-row { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; align-items: center; font-size: 14px; }
        .header-row { font-size: 13px; }
        .net-row { border-top-width: 1px; border-top-style: solid; padding-top: 10px; margin-top: 2px; }
        .holdings-card { border-radius: 12px; padding: 24px; margin-top: 24px; }
        .top-cards { display: flex; gap: 20px; flex-wrap: wrap; }
        @media (max-width: 640px) {
          .top-cards { flex-direction: column; }
          .gains-row { font-size: 12px; }
        }
        .view-all-btn {
          background: transparent; border: none; color: #3b82f6;
          cursor: pointer; font-size: 14px; padding: 8px 0; text-decoration: underline;
        }
        .view-all-btn:hover { color: #60a5fa; }
        th:hover .sort-indicator { opacity: 1 !important; }
      `}</style>

      <div style={{ fontFamily: "'DM Sans', sans-serif", background: t.bg, minHeight: "100vh", padding: "0 0 40px", transition: "background 0.25s" }}>
        {/* Header */}
        <div style={{ background: t.headerBg, borderBottom: `1px solid ${t.headerBorder}`, padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", transition: "background 0.25s" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ background: "#3b82f6", borderRadius: 6, width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "#fff", fontSize: 14, fontWeight: 800 }}>K</span>
            </div>
            <span style={{ color: t.cardText, fontSize: 18, fontWeight: 700, letterSpacing: "-0.3px" }}>KoinX</span>
            <span style={{ color: "#3b82f6", fontSize: 14, fontWeight: 700, marginLeft: 1 }}>®</span>
          </div>
          <ThemeSwitch isDark={isDark} onToggle={() => setIsDark(d => !d)} />
        </div>

        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "28px 20px 0" }}>
          {/* Title Row */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <h1 style={{ color: t.cardText, fontSize: 24, fontWeight: 700, margin: 0 }}>Tax Harvesting</h1>
              <HowItWorksTooltip t={t} />
            </div>

            {/* Disclaimer Banner */}
            <div style={{ background: t.cardBg, border: `1px solid ${t.cardBorder}`, borderRadius: 8, overflow: "hidden", transition: "background 0.25s" }}>
              <button
                style={{
                  width: "100%", padding: "12px 16px",
                  background: "transparent", border: "none",
                  cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between",
                }}
                onClick={() => setDisclaimerOpen(o => !o)}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <InfoIcon color={t.dimText} />
                  <span style={{ color: t.mutedText, fontSize: 13, fontWeight: 500 }}>Important Notes & Disclaimers</span>
                </div>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"
                  style={{ transform: disclaimerOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s", color: t.dimText }}>
                  <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {disclaimerOpen && (
                <div style={{ padding: "12px 16px", borderTop: `1px solid ${t.cardBorder}`, lineHeight: 1.75 }}>
                  <ul style={{ color: t.mutedText, fontSize: 13, margin: 0, paddingLeft: 20 }}>
                    <li>Tax-loss harvesting is currently not allowed under Indian tax regulations. Please consult your tax advisor before making any decisions.</li>
                    <li>Tax harvesting does not apply to derivatives or futures. These are handled separately as business income under tax rules.</li>
                    <li>Price and market value data is fetched from Coingecko, not from individual exchanges. As a result, values may slightly differ from the ones on your exchange.</li>
                    <li>Some countries do not have a short-term / long-term bifurcation. For now, we are calculating everything as long-term.</li>
                    <li>Only realized losses are considered for harvesting. Unrealized losses in held assets are not counted.</li>
                  </ul>
                </div>
              )}
            </div>
          </div>

          {error && (
            <div style={{ background: "#450a0a", border: "1px solid #991b1b", borderRadius: 8, padding: "12px 16px", color: "#fca5a5", marginBottom: 20, fontSize: 14 }}>
              ⚠ {error}
            </div>
          )}

          {/* Top Cards */}
          <div className="top-cards">
            <PreHarvestingCard capitalGains={capitalGains} loading={loadingGains} t={t} />
            <AfterHarvestingCard
              afterGains={afterGains || capitalGains}
              loading={loadingGains}
              savings={savings}
              t={t}
            />
          </div>

          {/* Holdings */}
          <div className="holdings-card" style={{ background: t.cardBg, border: `1px solid ${t.cardBorder}`, transition: "background 0.25s" }}>
            <h2 style={{ color: t.cardText, fontSize: 18, fontWeight: 600, margin: "0 0 16px" }}>Holdings</h2>
            <HoldingsTable
              holdings={displayedHoldings}
              selectedCoins={selectedCoins}
              onToggle={handleToggle}
              onSelectAll={handleSelectAll}
              loading={loadingHoldings}
              t={t}
              stcgSort={stcgSort}
              ltcgSort={ltcgSort}
              onStcgSort={handleStcgSort}
              onLtcgSort={handleLtcgSort}
            />
            {!loadingHoldings && holdings.length > 6 && (
              <div style={{ textAlign: "left", marginTop: 12 }}>
                <button className="view-all-btn" onClick={() => setShowAll(s => !s)}>
                  {showAll ? "Show less" : `View all (${holdings.length})`}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}