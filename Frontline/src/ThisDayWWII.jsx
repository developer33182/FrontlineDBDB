import React, { useEffect, useState } from "react";
import "./ThisDayWWII.css";

export default function ThisDayWWII({ month = 8, day = 9 }) {
  const [event, setEvent] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const url = `https://history.muffinlabs.com/date/${month}/${ww2}/${day}`;
    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error("Failed to load API");
        return res.json();
      })
      .then(data => {
        const ww2Event = data.data.Events.find(e =>
          e.text.toLowerCase().includes("1945") &&
          (e.text.toLowerCase().includes("nagasaki") ||
           e.text.toLowerCase().includes("atomic bomb"))
        );
        setEvent(ww2Event || data.data.Events[0]);
      })
      .catch(err => setError(err.message));
  }, [month, day]);

  if (error) return <div className="tdw-card"><p>Error: {error}</p></div>;
  if (!event) return <div className="tdw-card"><p>Loading...</p></div>;

  return (
    <article className="tdw-card" aria-labelledby="tdw-title">
      <div className="tdw-body">
        <div className="tdw-header">
          <time className="tdw-date">{`${month}/${day}`}</time>
          <h2 id="tdw-title" className="tdw-title">WWII Event</h2>
        </div>
        <p className="tdw-summary">{`${event.year}: ${event.text}`}</p>
        <footer className="tdw-credits">
          <small>Source: history.muffinlabs.com</small>
        </footer>
      </div>
    </article>
  );
}
// import "./ThisDayWWII.css";

// ThisDayWWII.propTypes = {
//   month: PropTypes.number,
//   day: PropTypes.number
// };

// ThisDayWWII.defaultProps = {
//   month: new Date().getMonth() + 1,
//   day: new Date().getDate()
// };

// import PropTypes from "prop-types";

// ThisDayWWII.propTypes = {
//   month: PropTypes.number,
//   day: PropTypes.number
// };