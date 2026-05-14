"use client";

import React, { useState } from 'react';
import ImageUpload from '../components/ImageUpload';
import DesignSettings from '../components/DesignSettings';
import ResultDisplay from '../components/ResultDisplay';

export default function Home() {
  const [image, setImage] = useState(null);
  const [prompt, setPrompt] = useState('');
  const [ngrokUrl, setNgrokUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resultData, setResultData] = useState(null);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!image) {
      setError('Please upload a room photo first.');
      return;
    }
    if (!prompt) {
      setError('Please provide a design style prompt.');
      return;
    }
    if (!ngrokUrl) {
      setError('Please provide your Colab API URL.');
      return;
    }

    setError('');
    setIsLoading(true);
    setResultData(null);

    try {
      const formData = new FormData();
      formData.append('file', image);
      formData.append('prompt', prompt);

      // Clean trailing slash from URL if present
      const cleanUrl = ngrokUrl.endsWith('/') ? ngrokUrl.slice(0, -1) : ngrokUrl;

      const response = await fetch(`${cleanUrl}/api/design`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      setResultData(data);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to generate design. Check your Colab API and URL.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="container">
      <header>
        <h1>AI Room Designer</h1>
        <p className="subtitle">Transform your interior spaces with the power of AI</p>
      </header>

      <div className="grid">
        <ImageUpload image={image} setImage={setImage} />
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <DesignSettings 
            prompt={prompt} 
            setPrompt={setPrompt} 
            ngrokUrl={ngrokUrl} 
            setNgrokUrl={setNgrokUrl} 
          />
          
          <button 
            className="btn-primary" 
            onClick={handleGenerate}
            disabled={isLoading || !image || !prompt || !ngrokUrl}
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                Generating Design...
              </>
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                  <line x1="12" y1="22.08" x2="12" y2="12"></line>
                </svg>
                Generate Magic
              </>
            )}
          </button>

          {error && (
            <div style={{ padding: '12px', background: 'rgba(239, 68, 68, 0.2)', border: '1px solid #ef4444', borderRadius: '8px', color: '#fca5a5', marginTop: '8px' }}>
              {error}
            </div>
          )}
        </div>
      </div>

      {resultData && <ResultDisplay originalImage={image} resultData={resultData} />}
    </main>
  );
}
