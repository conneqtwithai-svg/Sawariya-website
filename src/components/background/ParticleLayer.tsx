import React from 'react';

export const ParticleLayer: React.FC = React.memo(() => {
  return (
    <div className="bg-layer particle-layer" />
  );
});

ParticleLayer.displayName = 'ParticleLayer';
