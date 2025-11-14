import { useState, useEffect, useRef } from 'react';

function Timer({ duration, onExpire, isActive }) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const intervalRef = useRef(null);

  useEffect(() => {
    setTimeLeft(duration);
  }, [duration]);

  useEffect(() => {
    if (!isActive) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      return;
    }

    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          onExpire();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, onExpire]);

  return (
    <div
      className="text-3xl font-bold text-white"
      aria-live="polite"
      aria-label={`${timeLeft} seconds remaining`}
    >
      {timeLeft}s
    </div>
  );
}

export default Timer;
