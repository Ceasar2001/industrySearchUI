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
  const [menuOpen, setMenuOpen] = useState(false);

  const requiresTier = useMemo(() => WITH_TIER.includes(active), [active]);

  // Fetch backend data
  useEffect(() => {
    if (!active) return;

    const tierNumber = tier.replace("Tier ", "");
    let url = `https://industrysearch.onrender.com/api/industry?name=${encodeURIComponent(active)}`;
    if (requiresTier) {
      url += `&tier=${tierNumber}`;
    }

    fetch(url)
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.error("Error fetching data:", err));
  }, [active, tier, requiresTier]);

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        {/* Close button (only visible on mobile) */}
        <button className="close-btn" onClick={() => setMenuOpen(false)}>
          ✕
        </button>

        <h1 className="brand">Pixels Industry Search</h1>

        <div className="section">
          <div className="section-title">With Tier</div>
          <div className="btn-group">
            {WITH_TIER.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setActive(item);
                  setMenuOpen(false); // auto-close sidebar on mobile
                }}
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
                onClick={() => {
                  setActive(item);
                  setMenuOpen(false);
                }}
                className={`nav-btn ${active === item ? "active" : ""}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Overlay (only for mobile when sidebar is open) */}
      {menuOpen && <div className="overlay" onClick={() => setMenuOpen(false)} />}

      {/* Main Panel */}
      <main className="main">
        <div className="main-header">
          {/* Hamburger (mobile only) */}
          <button
            className="hamburger"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            ☰
          </button>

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
          <div className="row header">
            <div>Land Name</div>
            <div>Land Type</div>
            <div>Permissions</div>
            <div>Players</div>
            <div>Waiting</div>
          </div>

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
            <div
              className="row"
              style={{ textAlign: "center", gridColumn: "1 / -1" }}
            >
              No data found
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
