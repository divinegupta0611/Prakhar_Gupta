import { useEffect, useRef, useState } from "react";

function App() {
  const videoRef = useRef(null);
  const [showPlayButton, setShowPlayButton] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fix mobile viewport height
    const setVH = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty("--vh", `${vh}px`);
    };
    setVH();
    window.addEventListener("resize", setVH);
    
    // Prevent body scroll on mobile
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
    
    return () => {
      window.removeEventListener("resize", setVH);
      document.body.style.overflow = '';
      document.body.style.position = '';
    };
  }, []);

  const handlePlay = async () => {
    if (videoRef.current) {
      try {
        // Attempt to play the video
        await videoRef.current.play();
        setShowPlayButton(false);
        setError(null);
      } catch (err) {
        console.error("Play error:", err);
        setError("Unable to play video. Please try again.");
      }
    }
  };

  const handleVideoClick = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        handlePlay();
      } else {
        videoRef.current.pause();
        setShowPlayButton(true);
      }
    }
  };

  return (
    <div style={{
      width: '100%',
      height: 'calc(var(--vh, 1vh) * 100)',
      backgroundColor: '#3f72b7',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
      touchAction: 'manipulation'
    }}>
      <video
        ref={videoRef}
        src="/Prakhar_Gupta.mp4"
        playsInline
        webkit-playsinline="true"
        preload="auto"
        onClick={handleVideoClick}
        onPlay={() => setShowPlayButton(false)}
        onPause={() => setShowPlayButton(true)}
        onEnded={() => setShowPlayButton(true)}
        onError={(e) => setError(`Video error: ${e.target.error?.message || 'Unknown error'}`)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          backgroundColor: '#3f72b7',
          cursor: 'pointer'
        }}
      />
      
      {/* Large tap-anywhere play overlay */}
      {showPlayButton && (
        <div
          onClick={handlePlay}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            cursor: 'pointer',
            zIndex: 10
          }}
        >
          <div style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
            transition: 'transform 0.2s',
            border: '4px solid #3f72b7'
          }}>
            <svg 
              width="50" 
              height="50" 
              viewBox="0 0 24 24" 
              fill="#3f72b7"
              style={{ marginLeft: '4px' }}
            >
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
        </div>
      )}
      
      {/* Error message */}
      {error && (
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: 'rgba(255, 0, 0, 0.8)',
          color: 'white',
          padding: '12px 20px',
          borderRadius: '8px',
          fontSize: '14px',
          zIndex: 20
        }}>
          {error}
        </div>
      )}
    </div>
  );
}

export default App;