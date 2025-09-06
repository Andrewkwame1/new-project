import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { TIMING, CONFETTI_CONFIG } from '../utils/constants';
import '../styles/Letter.css';

// Optimized Letter Component with confetti pooling
const Letter = React.memo(({ onClose }) => {
  const letterRef = useRef(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const animationRef = useRef(null);

  // Memoized confetti pieces for performance
  const confettiPieces = useMemo(() => {
    return Array.from({ length: CONFETTI_CONFIG.PIECE_COUNT }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      color: CONFETTI_CONFIG.COLORS[Math.floor(Math.random() * CONFETTI_CONFIG.COLORS.length)]
    }));
  }, []);

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  useEffect(() => {
    // Optimized entrance animation
    if (letterRef.current) {
      const element = letterRef.current;
      element.style.transform = 'translate(-50%, -50%) scale(0.8)';
      element.style.opacity = '0';

      animationRef.current = requestAnimationFrame(() => {
        element.style.transform = 'translate(-50%, -50%) scale(1)';
        element.style.opacity = '1';
      });
    }

    // Confetti timing
    setShowConfetti(true);
    const confettiTimeout = setTimeout(() => setShowConfetti(false), TIMING.CONFETTI_DURATION);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      clearTimeout(confettiTimeout);
    };
  }, []);

  return (
    <>
      {showConfetti && (
        <div className="confetti-container">
          {confettiPieces.map(piece => (
            <div
              key={piece.id}
              className="confetti-piece"
              style={{
                left: `${piece.left}%`,
                animationDelay: `${piece.delay}s`,
                backgroundColor: piece.color
              }}
            />
          ))}
        </div>
      )}

      <div ref={letterRef} className="letter">
        <div className="letter-content">
          <div className="letter-header">
            <h1>To My Beloved Wife,</h1>
            <div className="heart-divider">💕</div>
          </div>

          <div className="letter-body">
            <p>Every moment with you feels like a dream come true. From our first glance to this very day, you've filled my world with colors I never knew existed.</p>

            <p>You are my sunrise after the darkest nights, my anchor in life's storms, and my greatest adventure. With you, I've learned that love isn't just a feeling—it's a choice we make every single day.</p>

            <p>Thank you for being my partner, my best friend, and my home. Here's to all the beautiful memories we've created and the countless more waiting for us.</p>

            <div className="letter-signature">
              <p>Forever yours,</p>
              <p className="signature">Your Devoted Partner</p>
            </div>
          </div>

          <button className="continue-btn" onClick={handleClose}>
            Our Amazing Moments →
          </button>
        </div>
      </div>
    </>
  );
});

export default Letter;