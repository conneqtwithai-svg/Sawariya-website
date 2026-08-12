import React from 'react';
import { ThemeProvider } from '../contexts/ThemeContext';
import { CursorProvider } from '../contexts/CursorContext';
import { MotionProvider } from '../contexts/MotionContext';

interface AppProviderProps {
  children: React.ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  return (
    <MotionProvider>
      <ThemeProvider>
        <CursorProvider>
          {children}
        </CursorProvider>
      </ThemeProvider>
    </MotionProvider>
  );
};
