import React, { createContext, useContext, useState, useCallback } from 'react';

type CursorType = 'default' | 'hover' | 'text' | 'pointer' | 'hidden';

interface CursorContextType {
  cursorType: CursorType;
  setCursorType: (type: CursorType) => void;
  cursorText: string;
  setCursorText: (text: string) => void;
}

const CursorContext = createContext<CursorContextType | undefined>(undefined);

export const CursorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cursorType, setCursorType] = useState<CursorType>('default');
  const [cursorText, setCursorText] = useState('');

  const updateCursorType = useCallback((type: CursorType) => {
    setCursorType(type);
  }, []);

  return (
    <CursorContext.Provider value={{ cursorType, setCursorType: updateCursorType, cursorText, setCursorText }}>
      {children}
    </CursorContext.Provider>
  );
};

export const useCursorContext = () => {
  const context = useContext(CursorContext);
  if (!context) throw new Error('useCursorContext must be used within a CursorProvider');
  return context;
};
