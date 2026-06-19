import { useState, useEffect } from "react";

const MAX_CAPACITY = 100;

function CapacityRing({ current, max }) {
  const pct = Math.min(current / max, 1);
  const r = 80;
  const circ = 2 * Math.PI * r;
  const dash = pct * circ;
  const color = pct >= 1 ? "#ef4444" : pct >= 0.8 ? "#f59e0b" : "#22c55e";
  const bgColor = pct >= 1 ? "rgba(239,68,68,0.08)" : pct >= 0.8 ? "rgba(245,158,11,0.08)" : "rgba(34,197,94,0.08)";

  return (
    <div className="relative flex items-center justify-center" style={{ width: 220, height: 220 }}>
      <svg width="220" height="220" style={{ position: "absolute", top: 0, left: 0 }}>
        {/* background ring */}
        <circle cx="110" cy="110" r={r} fill={bgColor} stroke="#1f2937" strokeWidth="14" />
        {/* progress ring */}
        <circle
          cx="110" cy="110" r={r}
          fill="none"
          stroke={color}
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
          strokeDashoffset={circ * 0.25}
          style={{ transition: "stroke-dasharray 0.3s ease, stroke 0.3s ease" }}
        />
      </svg>
      <div className="flex flex-col items-center z-10">
        <span style={{ fontSize: 56, fontWeight: 800, color, lineHeight: 1, fontVariantNumeric: "tabular-nums", letterSpacing: "-2px", transition: "color 0.3s ease" }}>
          {current}
        </span>
        <span style={{ fontSize: 13, color: "#6b7280", letterSpacing: "0.15em", textTransform: "uppercase", marginTop: 2 }}>
          of {max}
        </span>
      </div>
    </div>
  );
}

function StatusBadge({ current, max }) {
  const pct = current / max;
  if (current >= max) return (
    <div style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.4)", borderRadius: 999, padding: "6px 18px", color: "#ef4444", fontWeight: 700, fontSize: 13, letterSpacing: "0.12em" }}>
      ⛔ AT CAPACITY
    </div>
  );
  if (pct >= 0.8) return (
    <div style={{ background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.35)", borderRadius: 999, padding: "6px 18px", color: "#f59e0b", fontWeight: 700, fontSize: 13, letterSpacing: "0.12em" }}>
      ⚠️ NEAR LIMIT
    </div>
  );
  return (
    <div style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)", borderRadius: 999, padding: "6px 18px", color: "#22c55e", fontWeight: 700, fontSize: 13, letterSpacing: "0.12em" }}>
      ✓ OPEN
    </div>
  );
}

function ActionBtn({ label, sub, onClick, color, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        flex: 1,
        minHeight: 120,
        background: disabled ? "#111827" : color === "green" ? "rgba(34,197,94,0.12)" : "rgba(239,68,68,0.12)",
        border: `2px solid ${disabled ? "#1f2937" : color === "green" ? "rgba(34,197,94,0.45)" : "rgba(239,68,68,0.45)"}`,
        borderRadius: 20,
        cursor: disabled ? "not-allowed" : "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        transition: "all 0.15s ease",
        opacity: disabled ? 0.35 : 1,
        WebkitTapHighlightColor: "transparent",
      }}
      onPointerDown={e => { if (!disabled) e.currentTarget.style.transform = "scale(0.96)"; }}
      onPointerUp={e => { e.currentTarget.style.transform = "scale(1)"; }}
      onPointerLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
    >
      <span style={{ fontSize: 36 }}>{color === "green" ? "＋" : "－"}</span>
      <span style={{ color: color === "green" ? "#22c55e" : "#ef4444", fontWeight: 800, fontSize: 18, letterSpacing: "0.05em" }}>{label}</span>
      <span style={{ color: "#4b5563", fontSize: 12 }}>{sub}</span>
    </button>
  );
}

export default function BarCounter() {
  const [count, setCount] = useState(0);
  const [capacity, setCapacity] = useState(MAX_CAPACITY);
  const [log, setLog] = useState([]);
  const [editingCap, setEditingCap] = useState(false);
  const [tempCap, setTempCap] = useState(String(MAX_CAPACITY));
  const [showLog, setShowLog] = useState(false);

  const addEntry = () => {
    if (count >= capacity) return;
    const next = count + 1;
    setCount(next);
    setLog(l => [{ type: "in", count: next, time: new Date().toLocaleTimeString() }, ...l.slice(0, 49)]);
  };

  const addExit = () => {
    if (count <= 0) return;
    const next = count - 1;
    setCount(next);
    setLog(l => [{ type: "out", count: next, time: new Date().toLocaleTimeString() }, ...l.slice(0, 49)]);
  };

  const resetCount = () => {
    if (!window.confirm("Reset count to 0?")) return;
    setCount(0);
    setLog(l => [{ type: "reset", count: 0, time: new Date().toLocaleTimeString() }, ...l.slice(0, 49)]);
  };

  const saveCapacity = () => {
    const val = parseInt(tempCap, 10);
    if (!isNaN(val) && val > 0) setCapacity(val);
    setEditingCap(false);
  };

  const available = Math.max(capacity - count, 0);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#09090b",
      color: "#f9fafb",
      fontFamily: "'Inter', 'SF Pro Display', system-ui, sans-serif",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "24px 16px 40px",
      maxWidth: 440,
      margin: "0 auto",
    }}>
      {/* Header */}
      <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
        <div>
          <div style={{ fontSize: 11, color: "#4b5563", letterSpacing: "0.18em", textTransform: "uppercase" }}>Bar Fino</div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.5px" }}>Door Counter</div>
        </div>
        <button
          onClick={() => setShowLog(s => !s)}
          style={{ background: "#18181b", border: "1px solid #27272a", borderRadius: 10, padding: "8px 14px", color: "#9ca3af", fontSize: 13, cursor: "pointer" }}
        >
          {showLog ? "Counter" : "Log"}
        </button>
      </div>

      {!showLog ? (
        <>
          {/* Ring + Status */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, marginBottom: 32 }}>
            <CapacityRing current={count} max={capacity} />
            <StatusBadge current={count} max={capacity} />
          </div>

          {/* Stats row */}
          <div style={{ display: "flex", gap: 12, width: "100%", marginBottom: 28 }}>
            {[
              { label: "Inside", value: count, color: "#f9fafb" },
              { label: "Available", value: available, color: available === 0 ? "#ef4444" : available <= capacity * 0.2 ? "#f59e0b" : "#22c55e" },
            ].map(s => (
              <div key={s.label} style={{ flex: 1, background: "#18181b", border: "1px solid #27272a", borderRadius: 16, padding: "16px 0", textAlign: "center" }}>
                <div style={{ fontSize: 30, fontWeight: 800, color: s.color, fontVariantNumeric: "tabular-nums" }}>{s.value}</div>
                <div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Entry / Exit buttons */}
          <div style={{ display: "flex", gap: 14, width: "100%", marginBottom: 20 }}>
            <ActionBtn label="ENTRY" sub="tap to admit" onClick={addEntry} color="green" disabled={count >= capacity} />
            <ActionBtn label="EXIT" sub="tap on leave" onClick={addExit} color="red" disabled={count <= 0} />
          </div>

          {/* Capacity setting + Reset */}
          <div style={{ display: "flex", gap: 10, width: "100%", alignItems: "center" }}>
            {editingCap ? (
              <div style={{ display: "flex", gap: 8, flex: 1 }}>
                <input
                  type="number"
                  value={tempCap}
                  onChange={e => setTempCap(e.target.value)}
                  style={{ flex: 1, background: "#18181b", border: "1px solid #3b82f6", borderRadius: 10, color: "#f9fafb", fontSize: 16, padding: "10px 14px", outline: "none" }}
                  autoFocus
                  onKeyDown={e => e.key === "Enter" && saveCapacity()}
                />
                <button onClick={saveCapacity} style={{ background: "#3b82f6", border: "none", borderRadius: 10, color: "#fff", fontWeight: 700, padding: "10px 18px", cursor: "pointer", fontSize: 14 }}>Save</button>
              </div>
            ) : (
              <button
                onClick={() => { setTempCap(String(capacity)); setEditingCap(true); }}
                style={{ flex: 1, background: "#18181b", border: "1px solid #27272a", borderRadius: 10, color: "#6b7280", fontSize: 13, padding: "10px 0", cursor: "pointer" }}
              >
                Capacity: {capacity} — tap to change
              </button>
            )}
            <button
              onClick={resetCount}
              style={{ background: "#18181b", border: "1px solid #27272a", borderRadius: 10, color: "#6b7280", fontSize: 13, padding: "10px 16px", cursor: "pointer" }}
            >
              Reset
            </button>
          </div>
        </>
      ) : (
        /* Activity Log */
        <div style={{ width: "100%", flex: 1 }}>
          <div style={{ fontSize: 14, color: "#6b7280", marginBottom: 14 }}>Activity — last {log.length} events</div>
          {log.length === 0 && (
            <div style={{ color: "#374151", textAlign: "center", marginTop: 60, fontSize: 14 }}>No events yet.</div>
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {log.map((item, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 12,
                background: "#18181b", border: "1px solid #27272a", borderRadius: 12, padding: "12px 16px"
              }}>
                <span style={{ fontSize: 18 }}>{item.type === "in" ? "🟢" : item.type === "out" ? "🔴" : "⚪"}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: item.type === "in" ? "#22c55e" : item.type === "out" ? "#ef4444" : "#6b7280" }}>
                    {item.type === "in" ? "Entry" : item.type === "out" ? "Exit" : "Reset"}
                  </div>
                  <div style={{ fontSize: 12, color: "#4b5563" }}>{item.time}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#f9fafb", fontVariantNumeric: "tabular-nums" }}>{item.count}</div>
                  <div style={{ fontSize: 11, color: "#4b5563" }}>inside</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
