import { useState } from "react";
import PdfViewer from "./components/PdfViewer";
import "./App.css";

export default function App() {
  const [highlightInfos, setHighlightInfos] = useState([]);

  const handleClick = (refId) => {
    const map = {
      "1": { text: "Maersk’s results continued to improve", page: 3 },
      "2": { text: "with the EBITDA margin", page: 5 },
      "3": { text: "Gain on sale of", page: 15 },
    };

    const newHighlight = map[refId];

    setHighlightInfos((prev) => {
      const exists = prev.some(
        (h) => h.text === newHighlight.text && h.page === newHighlight.page
      );
      return exists ? prev : [...prev, newHighlight];
    });
  };

  return (
    <div className="app-container" style={{ display: "flex", height: "100vh" }}>
      <div className="pdf-pane" style={{ flex: 1, borderRight: "1px solid #ccc" }}>
        <PdfViewer highlightInfos={highlightInfos} />
      </div>
      <div className="text-pane" style={{ flex: 1, padding: "20px", overflowY: "scroll" }}>
        <h2>Analysis</h2>
        <p>
          No extraordinary or one-off items affecting EBITDA were reported in Maersk’s Q2 2025 results.
          The report explicitly notes that EBITDA improvements stemmed from operational performance—
          including volume growth, cost control, and margin improvement across Ocean, Logistics &
          Services, and Terminals segments{" "}
          <button onClick={() => handleClick("1")}>[1]</button>
          <button onClick={() => handleClick("2")}>[2]</button>.
          Gains or losses from asset sales, which could qualify as extraordinary items, are shown separately under EBIT and not included in EBITDA.
          The gain on sale of non-current assets was USD 25 m in Q2 2025, significantly lower than USD 208 m in Q2 2024, but these affect EBIT, not EBITDA{" "}
          <button onClick={() => handleClick("3")}>[3]</button>.
          Hence, Q2 2025 EBITDA reflects core operating activities without one-off extraordinary adjustments.
        </p>

        <h3>Findings</h3>
        <p>
          Page 3 — Highlights Q2 2025
          EBITDA increase (USD 2.3 bn vs USD 2.1 bn prior year) attributed to operational improvements; no mention of extraordinary or one-off items.{" "}
          <button onClick={() => handleClick("1")}>[1]</button>
        </p>
        <p>
          Page 5 — Review Q2 2025
          EBITDA rise driven by higher revenue and cost control across all segments; no extraordinary gains or losses included.{" "}
          <button onClick={() => handleClick("2")}>[2]</button>
        </p>
        <p>
          Page 15 — Condensed Income Statement
          Gain on sale of non-current assets USD 25 m (vs USD 208 m prior year) reported separately below EBITDA; therefore, not part of EBITDA.{" "}
          <button onClick={() => handleClick("3")}>[3]</button>
        </p>

        <h3>Supporting Evidence</h3>
        <p>
          [1] A.P. Moller – Maersk Q2 2025 Interim Report (7 Aug 2025) — Page 3 →
          <br />
          “Maersk’s results continued to improve year-on-year ... EBITDA of USD 2.3 bn (USD 2.1 bn) ...
          driven by volume and other revenue growth in Ocean, margin improvements in Logistics & Services and significant top line growth in Terminals.”
        </p>
        <p>
          [2] A.P. Moller – Maersk Q2 2025 Interim Report (7 Aug 2025) — Page 5 →
          <br />
          “EBITDA increased to USD 2.3 bn (USD 2.1 bn) ... driven by higher revenue and cost management
          ... Ocean’s EBITDA ... slightly increased by USD 36 m ... Logistics & Services contributed significantly with a USD 71 m increase ... Terminals’ EBITDA increased by USD 50 m.”
        </p>
        <p>
          [3] A.P. Moller – Maersk Q2 2025 Interim Report (7 Aug 2025) — Page 15 →
          <br />
          “Gain on sale of non-current assets, etc., net 25 (208) ... Profit before depreciation, amortisation and impairment losses, etc. (EBITDA) 2,298”
        </p>
      </div>
    </div>
  );
}
