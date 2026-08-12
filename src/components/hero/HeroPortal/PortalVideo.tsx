import React, { useState, useRef, useEffect } from 'react';
import styles from './HeroPortal.module.css';

// Importing the video asset.
// Note: Ensure intro.mp4 or intro.webm exists in src/assets/videos/
import videoAsset from '../../../assets/videos/introo.mp4';

export const PortalVideo: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
    }
  }, []);

  const handleCanPlayThrough = () => {
    setIsLoaded(true);
  };

  return (
    <div className={styles.videoContainer}>
      {/* Loading Shimmer */}
      {!isLoaded && <div className={styles.shimmer} />}

      <video
        ref={videoRef}
        className={`${styles.video} ${isLoaded ? styles.videoVisible : ''}`}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onCanPlayThrough={handleCanPlayThrough}
      >
        <source src={videoAsset} type="video/mp4" />
        {/* Fallback for browsers that don't support video */}
      </video>
    </div>
  );
};
