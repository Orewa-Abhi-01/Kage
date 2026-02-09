import React, { useState } from 'react'
import ParticleSystem from './ParticleSystem';

// TransitionOverlay component defined outside render
const TransitionOverlay = ({ type }) => {
  if (type === 'wipe') {
    return (
      <div
        className="fixed inset-0  z-50 pointer-events-none transition-overlay"
        style={{
          transform: 'scaleX(0)',
          transformOrigin: 'left center'
        }}
      >
        {/* Particles for wipe transition */}
        <ParticleSystem
          particleType="energy"
          particleCount={20}
          intensity={0.8}
          speed={0.5}
          className="absolute inset-0"
        />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black z-50 pointer-events-none opacity-50" />
  );
};

const TransitionManager = ({ children }) => {
    const [isTransitioning] = useState(false);
    const [transitionType] = useState('fade');

  return (
    <div className='transition-container'>
        {isTransitioning && <TransitionOverlay type={transitionType}/>}
        {children}
    </div>
  )
}

export default TransitionManager