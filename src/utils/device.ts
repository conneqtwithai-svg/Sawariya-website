export const isMobile = () => {
  if (typeof window === 'undefined') return false;
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
};

export const isTouchDevice = () => {
  if (typeof window === 'undefined') return false;
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};

export const getBrowser = () => {
  if (typeof window === 'undefined') return 'unknown';
  const ua = navigator.userAgent;
  if (ua.indexOf('Firefox') > -1) return 'firefox';
  if (ua.indexOf('Chrome') > -1) return 'chrome';
  if (ua.indexOf('Safari') > -1) return 'safari';
  return 'other';
};
