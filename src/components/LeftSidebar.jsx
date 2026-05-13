import { useState, useEffect } from "react";
import SearchIcon, { MapPinIcon, SunIcon, WindIcon, DropletIcon } from "./Icon";
import Loading from "./Loading";

const LeftSidebar = ({ data, getData, isLoading }) => {
  const date = new Date().toLocaleDateString("en-US", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const [time, setTime] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <aside className="glass-panel current-weather">
      {/* Search Bar */}
      <div className="search-bar">
        <SearchIcon />
        <input
          type="text"
          placeholder="Search for places..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              getData(searchQuery); 
              setSearchQuery("");
            }
          }}
        />
      </div>

      {isLoading ? (
        <Loading />
      ) : (
        <div className="weather-content animate-fade-in"> 
          <div className="weather-icon-large">
            <SunIcon size={180} />
          </div>

          <div className="temperature">
            <h1>
              {data.temperature}°<span>{data.tempUnit}</span>
            </h1>
            <p className="condition">{data.weather}</p>
          </div>

          <div className="weather-stats-grid">
            <div className="stat-item">
              <span className="stat-icon droplet">
                <DropletIcon size={18} />
              </span>
              <div className="stat-info">
                <span className="stat-label">Humidity</span>
                <span className="stat-value">{data.humidity}%</span>
              </div>
            </div>
            <div className="stat-item">
              <span className="stat-icon wind">
                <WindIcon size={18} />
              </span>
              <div className="stat-info">
                <span className="stat-label">Wind</span>
                <span className="stat-value">{data.wind}</span>
              </div>
            </div>
            <div className="stat-item">
              <span className="stat-icon sunrise">🌅</span>
              <div className="stat-info">
                <span className="stat-label">Sunrise</span>
                <span className="stat-value">{data.sunrise}</span>
              </div>
            </div>
            <div className="stat-item">
              <span className="stat-icon sunset">🌇</span>
              <div className="stat-info">
                <span className="stat-label">Sunset</span>
                <span className="stat-value">{data.sunset}</span>
              </div>
            </div>
          </div>

          <div className="divider"></div>

          <div className="date-location">
            <div className="date-info">
              <p className="day">{data.day}</p>
              <p className="date-time">{date} | {time}</p>
            </div>
            <p className="location">
              <MapPinIcon /> {data.location}
            </p>
          </div>
        </div>
      )}
    </aside>
  );
};

export default LeftSidebar;
