import React, { useEffect, useState } from 'react';

export const ScrollProgressBar: React.FC<{ visible: boolean }> = ({ visible }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;

    const updateProgress = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      const next = Math.min(1, Math.max(0, window.scrollY / docHeight));
      setProgress(next);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 z-30 h-[2px] bg-[#EAF0F8] pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="h-full bg-[#102D55] origin-left transition-transform duration-75"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
};
