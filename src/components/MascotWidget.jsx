import React, { useState, useEffect } from 'react';

const POSES = [
  '/ai_bruin_mascot.jpg',
  '/ai_bruin_wave.jpg',
  '/ai_bruin_point.jpg'
];

const SAYINGS = [
  "Did you try turning the RAG off and on again?",
  "I run on 100% pure Bruin logic.",
  "Is that a hallucination, or just a feature?",
  "My circuits are buzzing today!",
  "I'm not a bot, I'm a highly advanced digital bear.",
  "Let me run a quick sentiment analysis on that...",
  "Beep boop... I mean, go Bruins!",
  "Token limits? Never heard of them."
];

export default function MascotWidget() {
  const [currentPose, setCurrentPose] = useState(0);
  const [currentSaying, setCurrentSaying] = useState(0);
  const [showSpeech, setShowSpeech] = useState(true);

  useEffect(() => {
    // Every 12 seconds, switch pose and saying
    const interval = setInterval(() => {
      // Fade out speech bubble
      setShowSpeech(false);
      
      // Wait for fade out, then change content and fade in
      setTimeout(() => {
        setCurrentPose((prev) => (prev + 1) % POSES.length);
        setCurrentSaying(Math.floor(Math.random() * SAYINGS.length));
        setShowSpeech(true);
      }, 500);
      
    }, 12000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      flex: 1, // Dynamically fill remaining space
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: '300px', // Ensure it doesn't get squished too small
      zIndex: 0,
      pointerEvents: 'none'
    }}>
      
      <div style={{ position: 'relative', width: '100%', height: '80vh', maxWidth: '600px' }}>
        {/* The Mascot Image */}
        <img 
          src={POSES[currentPose]} 
          alt="AI Bruin Mascot"
          className="animate-float"
          style={{
            position: 'absolute',
            top: 0,
            right: '-10%',
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            opacity: 0.6,
            maskImage: 'radial-gradient(circle at center, black 40%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(circle at center, black 40%, transparent 70%)',
            mixBlendMode: 'screen',
            transition: 'opacity 0.5s ease'
          }}
        />

        {/* The Speech Bubble */}
        <div style={{
          position: 'absolute',
          top: '15%',
          left: '10%',
          background: 'rgba(39, 116, 174, 0.4)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 209, 0, 0.4)',
          borderRadius: '24px 24px 0 24px',
          padding: '1.5rem',
          color: '#fff',
          maxWidth: '250px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
          opacity: showSpeech ? 1 : 0,
          transform: showSpeech ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.95)',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          pointerEvents: 'none'
        }}>
          <p style={{ margin: 0, fontSize: '1rem', lineHeight: '1.5', fontWeight: 500 }}>
            "{SAYINGS[currentSaying]}"
          </p>
          {/* Bubble Tail */}
          <div style={{
            position: 'absolute',
            bottom: '-15px',
            right: '20px',
            width: '0',
            height: '0',
            borderTop: '15px solid rgba(39, 116, 174, 0.4)',
            borderLeft: '15px solid transparent',
            borderRight: '15px solid transparent'
          }} />
        </div>
      </div>
    </div>
  );
}
