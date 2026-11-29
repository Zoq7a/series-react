import { useState } from "react";
import SeasonList from "./SeasonList.jsx";

function SeriesCard({ title, genre, startYear, creator, ended, nextYear, seasons }) {
  const [saved, setSaved] = useState(false);
  const [showEpisodes, setShowEpisodes] = useState(false);
  const badgeClass = ended ? "badge badge--ended" : "badge badge--running";
  const badgeText = ended ? "הסתיימה" : "משודרת";

  return (
    <article className={saved ? "series-card series-card--saved" : "series-card"}>
      <div className="series-card__top">
        <h2 className="series-card__title">{title}</h2>
        <span className={badgeClass}>{badgeText}</span>
      </div>

      <p className="series-card__meta">
        {genre} · {startYear} · {creator}
      </p>

      <p className="series-card__meta">
        {seasons.length === 0 ? "עוד אין עונות" : `${seasons.length} עונות`}
      </p>

      {nextYear !== undefined && (
        <p className="series-card__next">עונה חדשה ב־{nextYear}</p>
      )}

      <div className="series-card__actions">
        <button className="btn" onClick={() => setSaved((current) => !current)}>
          {saved ? "★ שמורה" : "☆ לשמור"}
        </button>
        <button className="btn" onClick={() => setShowEpisodes((current) => !current)}>
          {showEpisodes ? "הסתר פרקים" : "הצג פרקים"}
        </button>
      </div>

      {showEpisodes && <SeasonList seasons={seasons} />}
    </article>
  );
}
export default SeriesCard;
