export function RabteloSocialCard() {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#f6f8fb", color: "#152039" }}>
      <div style={{ width: 340, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 22, padding: 54, background: "#172440" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {[0, 1, 2, 3, 4].map((item) => (
            <div key={item} style={{ width: 28, height: item === 2 ? 104 : 78, display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid #dfe8f5", borderRadius: 16, background: item === 2 ? "#e4ad43" : "#243653" }}>
              <div style={{ width: 4, height: 22, borderRadius: 4, background: item === 2 ? "#172440" : "#a9bad2" }} />
            </div>
          ))}
        </div>
        <div style={{ width: 232, height: 1, background: "#4b5f7d" }} />
        <div style={{ color: "#aebed5", fontSize: 15, letterSpacing: 3 }}>CALLING DESK</div>
        <div style={{ color: "#d9e2f0", fontSize: 18 }}>For ecommerce teams</div>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "55px 70px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 46 }}>
          <div style={{ width: 42, height: 42, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 12, background: "#172440", color: "#fff", fontSize: 23, fontWeight: 600 }}>R</div>
          <div style={{ color: "#172440", fontSize: 28, fontWeight: 600, letterSpacing: -1 }}>rabtelo</div>
        </div>
        <div style={{ maxWidth: 660, display: "flex", flexDirection: "column", color: "#152039", fontSize: 58, fontWeight: 600, lineHeight: 1.06, letterSpacing: -3 }}>
          Every customer call, <span style={{ color: "#426aaf" }}>with its context.</span>
        </div>
        <div style={{ marginTop: 22, color: "#637087", fontSize: 22 }}>GSM calling, customer records, and call outcomes in one clear workspace.</div>
        <div style={{ width: 82, height: 5, marginTop: 40, borderRadius: 8, background: "#e4ad43" }} />
      </div>
    </div>
  );
}
