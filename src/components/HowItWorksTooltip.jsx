import { useState, useEffect, useRef } from "react";

export default function HowItWorksTooltip ({ t }) {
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