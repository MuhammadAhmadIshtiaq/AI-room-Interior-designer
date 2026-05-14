"use client";

import React, { useState, useRef } from 'react';
import './ImageUpload.css';

export default function ImageUpload({ image, setImage }) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setImage(e.dataTransfer.files[0]);
    }
  };

  const triggerSelect = () => fileInputRef.current?.click();

  const handleRemove = (e) => {
    e.stopPropagation();
    setImage(null);
  };

  return (
    <div className="glass glass-panel upload-section">
      <h2>Upload Room Photo</h2>
      <div 
        className={`drop-zone ${isDragging ? 'dragging' : ''} ${image ? 'has-image' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={triggerSelect}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          style={{ display: 'none' }} 
          accept="image/*"
          onChange={handleFileChange} 
        />
        
        {image ? (
          <div className="preview-container">
            <img 
              src={URL.createObjectURL(image)} 
              alt="Preview" 
              className="preview-image" 
            />
            <button className="remove-btn" onClick={handleRemove}>×</button>
          </div>
        ) : (
          <div className="upload-prompt">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="17 8 12 3 7 8"></polyline>
              <line x1="12" y1="3" x2="12" y2="15"></line>
            </svg>
            <p>Drag & drop your room photo here</p>
            <span className="upload-subtitle">or click to browse files</span>
          </div>
        )}
      </div>
    </div>
  );
}
