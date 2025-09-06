import React, { useState, useEffect, useRef, useCallback } from 'react';
import { TIMING } from '../utils/constants';
import '../styles/Envelope.css';

// Optimized Envelope Component with memoization
const Envelope = React.memo(({ onOpen }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [letterVisible, setLetterVisible] = useState(false);
  const timeoutRefs = useRef(new Set());

  const handleClick = useCallback(() => {
    if (!isOpen) {
      setIsOpen(true);
      setShowHint(false);

      // Use requestAnimationFrame for smooth timing
      const timeout1 = setTimeout(() => {
        requestAnimationFrame(() => {
          setLetterVisible(true);
        });
      }, TIMING.ENVELOPE_OPEN_DELAY);

      const timeout2 = setTimeout(() => {
        requestAnimationFrame(() => {
          onOpen();
        });
      }, TIMING.LETTER_SHOW_DELAY);

      timeoutRefs.current.add(timeout1);
      timeoutRefs.current.add(timeout2);
    }
  }, [isOpen, onOpen]);

  useEffect(() => {
    return () => {
      // Cleanup timeouts
      timeoutRefs.current.forEach(timeout => clearTimeout(timeout));
      timeoutRefs.current.clear();
    };
  }, []);

  return (
    <div className="envelope-container">
      <div
        className={`envelope ${isOpen ? 'open' : ''}`}
        onClick={handleClick}
      >
        <div className="envelope-flap"></div>
        <div className="envelope-body">
          <div className={`letter-preview ${letterVisible ? 'visible' : ''}`}>
            <div className="letter-preview-content">
              <h3>To the Love Of My Life...</h3>
              <p>❤️</p>
            </div>
          </div>
        </div>
        {showHint && (
          <div className="envelope-hint">
            <p>Click me, my love ❤️</p>
            <div className="pulse-ring"></div>
          </div>
        )}
      </div>
    </div>
  );
});

export default Envelope;