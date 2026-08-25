import React, { useEffect, useRef } from 'react';
import WebGLFluid from 'webgl-fluid';
import styles from './FluidCursor.module.css';

const FluidCursor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    WebGLFluid(canvasRef.current, {
      TRIGGER: 'hover',
      SIM_RESOLUTION: 128,
      DYE_RESOLUTION: 512,
      DENSITY_DISSIPATION: 0.98,
      VELOCITY_DISSIPATION: 0.98,
      PRESSURE: 0.8,
      CURL: 30,
      SPLAT_RADIUS: 0.25,
      SHADING: true,
      COLORFUL: true,
      PAUSED: false,
      BACK_COLOR: { r: 0, g: 0, b: 0 },
      TRANSPARENT: true,
    });
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={styles.fluidCanvas}
    />
  );
};

export default FluidCursor;
