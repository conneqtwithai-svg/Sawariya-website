import React from 'react';

export const FogLayer: React.FC = React.memo(() => {
  return (
    <div className="bg-layer fog-layer" />
  );
});

FogLayer.displayName = 'FogLayer';
