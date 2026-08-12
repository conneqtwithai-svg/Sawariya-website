import React from 'react';

export const EngineeringGrid: React.FC = React.memo(() => {
  return (
    <div
      className="bg-layer grid-layer"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(255, 224, 102, 0.03) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255, 224, 102, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
        opacity: 1,
      }}
    />
  );
});

EngineeringGrid.displayName = 'EngineeringGrid';
