import { useState } from "react";
import Header from "./components/Header.jsx";
import SeriesList from "./components/SeriesList.jsx";
import { platform, series } from "./data/series.js";

function App() {
  const [runningOnly, setRunningOnly] = useState(false);
  const [sortByYear, setSortByYear] = useState(false);
  const [savedIds, setSavedIds] = useState([]);

  function toggleSaved(id) {
    setSavedIds((current) =>
      current.includes(id) ? current.filter((savedId) => savedId !== id) : [...current, id]
    );
  }

  let visibleSeries = series;
  if (runningOnly) {
    visibleSeries = visibleSeries.filter((show) => !show.ended);
  }
  if (sortByYear) {
    visibleSeries = [...visibleSeries].sort((first, second) => first.startYear - second.startYear);
  }

  return (
    <>
      <Header platform={platform} count={series.length} savedCount={savedIds.length} />

      <main className="page">
        <div className="toolbar">
          <button
            className={runningOnly ? "btn btn--active" : "btn"}
            onClick={() => setRunningOnly((current) => !current)}
          >
            רק סדרות משודרות
          </button>
          <button
            className={sortByYear ? "btn btn--active" : "btn"}
            onClick={() => setSortByYear((current) => !current)}
          >
            מיון לפי שנה
          </button>
        </div>

        <h2 className="page__title">הסדרות ({visibleSeries.length})</h2>
        <SeriesList series={visibleSeries} savedIds={savedIds} onToggleSaved={toggleSaved} />
      </main>
    </>
  );
}

export default App;
