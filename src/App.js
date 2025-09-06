import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Envelope from './components/Envelope';
import Letter from './components/Letter';
import MemorySection from './components/MemorySection';
import MusicControl from './components/MusicControl';
import { MEMORIES_DATA } from './data/memories';
import { APP_STATES, TIMING } from './utils/constants';
import './styles/App.css';

// Main App Component with optimized state management
const App = () => {
  const [appState, setAppState] = useState(APP_STATES.LOADING);
  const [loaded, setLoaded] = useState(false);

  // Memoized state transition handlers
  const handleEnvelopeOpen = useCallback(() => {
    setAppState(APP_STATES.LETTER);
  }, []);

  const handleLetterClose = useCallback(() => {
    setAppState(APP_STATES.MEMORIES);
  }, []);

  useEffect(() => {
    // Optimize loading with requestIdleCallback if available
    const loadingHandler = () => {
      setLoaded(true);
      setAppState(APP_STATES.ENVELOPE);
    };

    const timeoutId = setTimeout(loadingHandler, TIMING.LOADING_DURATION);

    return () => clearTimeout(timeoutId);
  }, []);

  // Memoized memory components to prevent unnecessary re-renders
  const memoryComponents = useMemo(() =>
    MEMORIES_DATA.map((memory, index) => (
      <MemorySection
        key={memory.id}
        title={memory.title}
        text={memory.text}
        media={memory.media}
        isVideo={memory.isVideo}
        index={index}
      />
    )),
    []
  );

  if (!loaded) {
    return (
      <div className="loading-screen">
        <div className="loading-heart">💝</div>
        <p>Preparing something special...</p>
      </div>
    );
  }

  return (
    <div className="app">
      {appState >= APP_STATES.MEMORIES && <MusicControl />}

      {appState === APP_STATES.ENVELOPE && (
        <Envelope onOpen={handleEnvelopeOpen} />
      )}

      {appState === APP_STATES.LETTER && (
        <Letter onClose={handleLetterClose} />
      )}

      {appState === APP_STATES.MEMORIES && (
        <main className="memories-container">
          {memoryComponents}
        </main>
      )}
    </div>
  );
};

export default App;
