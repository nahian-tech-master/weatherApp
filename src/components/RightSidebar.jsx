import React from "react";
import {
  CloudRainIcon,
  EyeIcon,
  SunIcon,
  ThermometerIcon,
  WindIcon,
} from "./Icon";

const Right = ({ data }) => {


  return (
    <main className="main-content">
      {/* Top Navigation */}
      <nav className="top-nav">
        <div className="nav-links">
          <button className="active">Today</button>
          <button>Week</button>
        </div>
        <div className="unit-toggle">
          <button className="active">{data.tempUnit}</button>
          <button>°</button>
          <div className="avatar">
            <img src="https://i.pravatar.cc/150?img=11" alt="User Avatar" />
          </div>
        </div>
      </nav>

      {/* Weekly Forecast */}
      <section className="forecast-grid">
        <div className="glass-panel forecast-card">
          <p className="day">{data.day}</p>
          <div className="icon">
            <SunIcon />
          </div>
          <p className="temps">
            <span className="max">
              {data.temperatre}
              {data.tempUnit}
            </span>
          </p>
        </div>
      </section>

      {/* Today's Highlights */}
      <section className="highlights">
        <h2>Today's Highlights</h2>
        <div className="highlights-grid">
          <div className="glass-panel highlight-card">
            <p className="title">Wind Status</p>
            <div className="value-container">
              <h3>7.70</h3>
              <span>km/h</span>
            </div>
            <div className="footer">
              <WindIcon /> <p>WSW</p>
            </div>
          </div>

          <div className="glass-panel highlight-card">
            <p className="title">Humidity</p>
            <div className="value-container">
              <h3>12</h3>
              <span>%</span>
            </div>
            <div className="progress-bar">
              <div className="progress" style={{ width: "12%" }}></div>
            </div>
          </div>

          <div className="glass-panel highlight-card">
            <p className="title">Visibility</p>
            <div className="value-container">
              <h3>5.2</h3>
              <span>km</span>
            </div>
            <div className="footer">
              <EyeIcon /> <p>Average</p>
            </div>
          </div>

          <div className="glass-panel highlight-card">
            <p className="title">Air Pressure</p>
            <div className="value-container">
              <h3>1050</h3>
              <span>hPa</span>
            </div>
            <div className="footer">
              <ThermometerIcon /> <p>Normal</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Right;
