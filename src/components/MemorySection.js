import React, { useState, useEffect, useRef, useMemo } from 'react';
import '../styles/Memory.css';

// Optimized Memory Section with intersection observer pooling
const MemorySection = React.memo(({ title, text, media, isVideo, index }) => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const observerRef = useRef(null);

  // Resolve media path so "/media/..." works when deployed to a repo subpath
  const resolvedMedia = useMemo(() => {
    if (!media) return media;
    // If already absolute URL or starts with http(s) or data:, return as is
    if (/^(https?:|data:)/.test(media)) return media;
    // If it's root-absolute (starts with '/'), prefix with PUBLIC_URL
    if (media.startsWith('/')) {
      return `${process.env.PUBLIC_URL}${media}`;
    }
    // Otherwise return as provided (relative path or imported URL)
    return media;
  }, [media]);

  useEffect(() => {
    const options = {
      threshold: 0.1,
      rootMargin: '50px'
    };

    observerRef.current = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry.isIntersecting && !isVisible) {
        setIsVisible(true);
        // Use requestAnimationFrame for smooth animations
        requestAnimationFrame(() => {
          if (contentRef.current) {
            contentRef.current.style.transform = 'translateY(0)';
            contentRef.current.style.opacity = '1';
          }
        });
        // Disconnect observer after first trigger for performance
        observerRef.current.disconnect();
      }
    }, options);

    if (sectionRef.current) {
      observerRef.current.observe(sectionRef.current);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [isVisible]);

  // Memoized number display
  const memoryNumber = useMemo(() =>
    String(index + 1).padStart(2, '0'),
    [index]
  );

  return (
    <section ref={sectionRef} className="memory-section">
      <div className="memory-background">
        {isVideo ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            className="memory-media"
            preload="metadata"
            loading="lazy"
          >
            <source src={resolvedMedia} type="video/mp4" />
          </video>
        ) : (
          <div
            className="memory-media memory-image"
            style={{ backgroundImage: `url(${resolvedMedia})` }}
            data-src={resolvedMedia} /* Added for potential JavaScript lazy loading */
          />
        )}
      </div>

      <div ref={contentRef} className="memory-overlay">
        <div className="memory-content">
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="memory-number">{memoryNumber}</div>
        </div>
      </div>
    </section>
  );
});

export default MemorySection;