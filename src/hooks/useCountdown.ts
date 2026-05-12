import { useEffect, useState } from 'react';

interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  hasStarted: boolean;
}

function toCountdown(targetIso: string): Countdown {
  const distance = new Date(targetIso).getTime() - Date.now();
  if (distance <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, hasStarted: true };
  }

  const total = Math.floor(distance / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    hasStarted: false
  };
}

export function useCountdown(targetIso: string) {
  const [countdown, setCountdown] = useState<Countdown>(() => toCountdown(targetIso));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(toCountdown(targetIso));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [targetIso]);

  return countdown;
}
