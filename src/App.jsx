import { useMemo, useState, useEffect } from "react";
import "./index.css";

const WITH_TIER = [
  "Metalworking",
  "Mine (space)",
  "Mine",
  "Kiln",
  "Soil",
  "Stove",
  "Tree",
  "Winery",
  "Wood Working",
];

const OTHERS = [
  "Apiary",
  "Coop",
  "Cow",
  "Land BBQ",
  "Space BBQ",
  "Water BBQ",
  "Sheep",
  "Sluggery",
  "Textile",
  "Turkey",
  "Windmill",
];

export default function App() {
  const [active, setActive] = useState("Soil");
  const [tier, setTier] = useState("Tier 1");
  const [data, setData] = useState([]);

  const requiresTier = useMemo(() => WITH_TIER.includes(active), [active]);

  // Fetch backend data
    useEffect(() => {
      if (!active) return;

      // Convert "Tier 1" -> "1"
      const tierNumber = tier.replace("Tier ", "");

      // Build URL depending on active + tier
      let url = `https://industrysearch.onrender.com/api/industry?name=${encodeURIComponent(active)}`;
      if (requiresTier) {
        url += `&tier=${tierNumber}`;
      }

      console.log("Fetching:", url);

      fetch(url)
        .then((res) => res.json())
        .then((json) => {
          console.log("Backend response:", json);
          setData(json);
        })
        .catch((err) => console.error("Error fetching data:", err));
    }, [active, tier, requiresTier]);


  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <h1 className="brand">Pixels Industry Search</h1>

        <div className="section">
          <div className="section-title">With Tier</div>
          <div className="btn-group">
            {WITH_TIER.map((item) => (
              <button
                key={item}
                onClick={() => setActive(item)}
                className={`nav-btn ${active === item ? "active" : ""}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="section">
          <div className="section-title">Others</div>
          <div className="btn-group">
            {OTHERS.map((item) => (
              <button
                key={item}
                onClick={() => setActive(item)}
                className={`nav-btn ${active === item ? "active" : ""}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Panel */}
      <main className="main">
        <div className="main-header">
          <div className="title">{active}</div>
          {requiresTier && (
            <label className="tier-select">
              <span>Tier:</span>
              <select value={tier} onChange={(e) => setTier(e.target.value)}>
                <option>Tier 1</option>
                <option>Tier 2</option>
                <option>Tier 3</option>
                <option>Tier 4</option>
              </select>
            </label>
          )}
        </div>

        {/* Data Rows */}
        <div className="panel" style={{ width: "100%" }}>
          {/* Header */}
          <div className="row header">
            <div>Land Name</div>
            <div>Land Type</div>
            <div>Permissions</div>
            <div>Players</div>
            <div>Waiting</div>
          </div>

          {/* Data */}
          {data.length > 0 ? (
            data.map((row, i) => (
              <div key={i} className="row">
                <div>{row.landName}</div>
                <div>{row.landType}</div>
                <div>{row.permissions}</div>
                <div>{row.players}</div>
                <div>{row.waiting}</div>
              </div>
            ))
          ) : (
            <div className="row" style={{ textAlign: "center", gridColumn: "1 / -1" }}>
              No data found
            </div>
          )}
        </div>
      </main>

          
    </div>
    
  );

  
}
