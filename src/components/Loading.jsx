import React from 'react';

const Loading = () => {
  return (
    <div className="skeleton-container animate-fade-in">
      <div className="skeleton-icon-large skeleton-pulse"></div>
      
      <div className="skeleton-temperature">
        <div className="skeleton-temp-value skeleton-pulse"></div>
        <div className="skeleton-temp-condition skeleton-pulse"></div>
      </div>

      <div className="skeleton-stats-grid">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="skeleton-stat-item skeleton-pulse"></div>
        ))}
      </div>

      <div className="divider"></div>

      <div className="skeleton-date-location">
        <div className="skeleton-date skeleton-pulse"></div>
        <div className="skeleton-location skeleton-pulse"></div>
      </div>
    </div>
  );
};

export default Loading;