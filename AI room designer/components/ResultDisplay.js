"use client";

import React, { useState } from 'react';
import './ResultDisplay.css';

export default function ResultDisplay({ originalImage, resultData }) {
  const [showOriginal, setShowOriginal] = useState(false);

  if (!resultData) return null;

  const originalUrl = originalImage ? URL.createObjectURL(originalImage) : null;

  return (
    <div className="glass glass-panel result-section">
      <div className="result-header">
        <h2>Design Analysis & Result</h2>
      </div>

      <div className="result-grid">
        <div className="image-comparison">
          <div className="image-wrapper" 
               onMouseEnter={() => setShowOriginal(true)} 
               onMouseLeave={() => setShowOriginal(false)}>
            <img 
              src={showOriginal ? originalUrl : resultData.image_base64} 
              alt={showOriginal ? "Original Room" : "AI Generated Design"} 
              className="result-image"
            />
            <div className="image-badge">
              {showOriginal ? "Original" : "AI Design"}
            </div>
          </div>
          <p className="instruction">Hover image to see original</p>
        </div>

        <div className="analysis-data">
          <div className="data-card">
            <h3>Room Type</h3>
            <p className="highlight-text">{resultData.room_type}</p>
          </div>

          <div className="data-card">
            <h3>Detected Objects</h3>
            <div className="tags">
              {resultData.detected_objects.map((obj, i) => (
                <span key={i} className="tag">{obj}</span>
              ))}
              {resultData.detected_objects.length === 0 && <span className="text-muted">None detected</span>}
            </div>
          </div>

          <div className="data-card">
            <h3>Recommended Furniture</h3>
            <ul className="furniture-list">
              {resultData.recommended_furniture.map((item, i) => (
                <li key={i}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="data-card cost-card">
            <h3>Estimated Cost</h3>
            <p className="cost">${resultData.estimated_cost.toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
