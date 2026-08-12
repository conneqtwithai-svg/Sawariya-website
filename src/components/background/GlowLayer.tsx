import React from 'react';

export const GlowLayer: React.FC = React.memo(() => {
  return (
    <div className="bg-layer glow-layer" />
  );
});

GlowLayer.displayName = 'GlowLayer';
