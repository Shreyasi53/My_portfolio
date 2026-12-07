import { useEffect, useState } from 'react';

function formatIST() {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());
}

export function useISTClock() {
  const [time, setTime] = useState(formatIST);

  useEffect(() => {
    const id = setInterval(() => {
      setTime(formatIST());
    }, 30_000);
    return () => clearInterval(id);
  }, []);

  return time;
}
