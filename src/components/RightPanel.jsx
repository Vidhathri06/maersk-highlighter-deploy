export default function RightPanel({ onClickItem }) {
  return (
    <div style={{ fontSize: "16px", lineHeight: "1.5" }}>
      <h2>Analysis</h2>
      <p>
        No extraordinary or one-off items affecting EBITDA were reported…
      </p>

      <h2>Findings</h2>

      <p
        style={{ cursor: "pointer", color: "blue", textDecoration: "underline" }}
        onClick={() => onClickItem(1)}
      >
        Page 3 — Highlights Q2 2025 [1]
      </p>

      <p
        style={{ cursor: "pointer", color: "blue", textDecoration: "underline" }}
        onClick={() => onClickItem(2)}
      >
        Page 5 — Review Q2 2025 [2]
      </p>

      <p
        style={{ cursor: "pointer", color: "blue", textDecoration: "underline" }}
        onClick={() => onClickItem(3)}
      >
        Page 15 — Gain on sale of non-current assets… [3] ← CLICK THIS
      </p>
    </div>
  );
}


