import { useCallback, useRef } from 'react';

interface UseLongPressOptions {
  onClick: () => void;
  onLongPress: () => void;
  ms?: number;
}

export const useLongPress = ({ onClick, onLongPress, ms = 500 }: UseLongPressOptions) => {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isLongPressRef = useRef(false);
  const isStartedRef = useRef(false);

  const start = useCallback(() => {
    isStartedRef.current = true;
    isLongPressRef.current = false;
    
    timerRef.current = setTimeout(() => {
      isLongPressRef.current = true;
      if (navigator.vibrate) navigator.vibrate(50); // Haptic feedback
      onLongPress();
    }, ms);
  }, [onLongPress, ms]);

  const stop = useCallback(() => {
    // Only trigger if we actually started an interaction on this element
    if (!isStartedRef.current) return;

    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    
    // If it wasn't a long press, trigger the regular click
    if (!isLongPressRef.current) {
      onClick();
    }
    
    isStartedRef.current = false;
    isLongPressRef.current = false;
  }, [onClick]);

  const cancel = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    isStartedRef.current = false;
    isLongPressRef.current = false;
  }, []);

  return {
    onMouseDown: start,
    onMouseUp: stop,
    onMouseLeave: cancel,
    onTouchStart: start,
    onTouchEnd: stop,
    onTouchCancel: cancel,
  };
};