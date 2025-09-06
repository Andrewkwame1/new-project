import React, { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import '../styles/MusicControl.css';

// Optimized Music Control Component
const MusicControl = React.memo(() => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef(null);

  // Resolve audio path for GitHub Pages deployment
  const audioSrc = useMemo(() => {
    return `${process.env.PUBLIC_URL}/media/Carla_Morrison_-_Disfruto_CeeNaija.com_.mp3`;
  }, []);

  const toggleMusic = useCallback(async () => {
    if (!audioRef.current) return;

    try {
      setIsLoading(true);

      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        await audioRef.current.play();
        setIsPlaying(true);
      }
    } catch (error) {
      console.error('Error playing audio:', error);
      setIsPlaying(false);
    } finally {
      setIsLoading(false);
    }
  }, [isPlaying]);

  const showControlsHandler = useCallback(() => {
    setShowControls(true);
  }, []);

  const hideControlsHandler = useCallback(() => {
    setShowControls(false);
  }, []);

  // Auto-play music when component mounts
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Try to auto-play when component mounts
    const attemptAutoPlay = async () => {
      try {
        setIsLoading(true);
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.log('Auto-play prevented by browser:', error);
        // Most browsers require user interaction before auto-play
        setIsPlaying(false);
      } finally {
        setIsLoading(false);
      }
    };

    attemptAutoPlay();
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => {
      setIsPlaying(false);
    };

    const handleError = () => {
      setIsPlaying(false);
      setIsLoading(false);
      console.error('Audio loading error');
    };

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, []);

  return (
    <div
      className="music-control"
      onMouseEnter={showControlsHandler}
      onMouseLeave={hideControlsHandler}
    >
      <audio
        ref={audioRef}
        loop
        preload="metadata"
      >
        <source src={audioSrc} type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      <button
        onClick={toggleMusic}
        className={`music-btn ${isPlaying ? 'playing' : ''}`}
        disabled={isLoading}
      >
        {isLoading ? '⏳' : (isPlaying ? '🎵' : '🎶')}
      </button>

      {showControls && (
        <div className="music-tooltip">
          {isLoading ? 'Loading...' : (isPlaying ? 'Pause Music' : 'Play Music')}
        </div>
      )}
    </div>
  );
});

export default MusicControl;