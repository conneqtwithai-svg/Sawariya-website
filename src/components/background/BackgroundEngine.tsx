import React from 'react';
import { EngineeringGrid } from './EngineeringGrid';
import { ParticleLayer } from './ParticleLayer';
import { GlowLayer } from './GlowLayer';
import { FogLayer } from './FogLayer';

/**
 * BackgroundEngine
 * The permanent visual foundation of the SSE website.
 * Fixed at the root level, z-index -100.
 */
export const BackgroundEngine: React.FC = React.memo(() => {
  return (
    <div
      id="background-engine"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: -100,
        backgroundColor: '#000208',
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {/* Layer 1: Base Background is handled by the container backgroundColor */}

      {/* Layer 2: Engineering Grid */}
      <EngineeringGrid />

      {/* Layer 3: Particle Container (Empty) */}
      <ParticleLayer />

      {/* Layer 4: Glow Container (Empty) */}
      <GlowLayer />

      {/* Layer 5: Fog Container (Empty) */}
      <FogLayer />

      {/* Layer 6: Future Portal Container (Empty) */}
      <div className="bg-layer portal-container" />

      {/* Layer 7: Future Robot Container (Empty) */}
      <div className="bg-layer robot-container" />
    </div>
  );
});

BackgroundEngine.displayName = 'BackgroundEngine';
