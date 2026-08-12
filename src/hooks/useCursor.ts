import { useState, useCallback } from 'react';

export type CursorType = 'default' | 'hover' | 'text' | 'pointer' | 'hidden';

export const useCursor = () => {
  const [cursorType, setCursorType] = useState<CursorType>('default');

  const onMouseEnter = useCallback((type: CursorType = 'hover') => {
    setCursorType(type);
  }, []);

  const onMouseLeave = useCallback(() => {
    setCursorType('default');
  }, []);

  return {
    cursorType,
    onMouseEnter,
    onMouseLeave,
  };
};
