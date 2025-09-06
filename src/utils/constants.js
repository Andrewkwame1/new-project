// App state enum for better performance
export const APP_STATES = Object.freeze({
  LOADING: 0,
  ENVELOPE: 1,
  LETTER: 2,
  MEMORIES: 3
});

// Animation timing constants
export const TIMING = {
  LOADING_DURATION: 1000,
  ENVELOPE_OPEN_DELAY: 400,
  LETTER_SHOW_DELAY: 1200,
  CONFETTI_DURATION: 3000
};

// Confetti configuration
export const CONFETTI_CONFIG = {
  PIECE_COUNT: 50,
  COLORS: ['#ff6b6b', '#ff8e8e', '#ffd93d', '#6bcf7f', '#4ecdc4']
};