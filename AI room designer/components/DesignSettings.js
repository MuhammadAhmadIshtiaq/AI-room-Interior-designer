"use client";

import React from 'react';
import './DesignSettings.css';

export default function DesignSettings({ prompt, setPrompt, ngrokUrl, setNgrokUrl }) {
  return (
    <div className="glass glass-panel settings-section">
      <h2>Design Settings</h2>
      
      <div className="input-group">
        <label className="input-label" htmlFor="prompt">Style Prompt</label>
        <textarea 
          id="prompt"
          className="text-input textarea" 
          placeholder="e.g. Minimalist Scandinavian with warm lighting, wooden floor, and indoor plants"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows="4"
        />
      </div>

      <div className="input-group">
        <label className="input-label" htmlFor="ngrok-url">
          Colab API URL (Ngrok)
          <span className="tooltip-icon" title="Paste the Ngrok URL provided by your Google Colab notebook here.">?</span>
        </label>
        <input 
          type="text" 
          id="ngrok-url"
          className="text-input" 
          placeholder="https://xxxx-xxxx.ngrok-free.app"
          value={ngrokUrl}
          onChange={(e) => setNgrokUrl(e.target.value)}
        />
        <p className="help-text">Make sure this matches your active Colab session URL.</p>
      </div>
    </div>
  );
}
