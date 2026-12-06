import { useEffect, useState } from 'react';

export interface ClockStatus {
  time: string;
  isOpen: boolean;
  statusLabel: string;
}

function computeClock(timeZone: string, openHour: number, closeHour: number): ClockStatus {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    weekday: 'short',
  }).formatToParts(now);

  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minute = parts.find((p) => p.type === 'minute')?.value ?? '00';
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const isWeekday = !['Sat', 'Sun'].includes(weekday);
  const isOpen = isWeekday && hour >= openHour && hour < closeHour;

  return {
    time: `${String(hour).padStart(2, '0')}:${minute}`,
    isOpen,
    statusLabel: isOpen ? 'Open' : 'Closed',
  };
}

export function useLiveClock(timeZone: string, openHour = 9, closeHour = 18): ClockStatus {
  const [clock, setClock] = useState<ClockStatus>(() =>
    computeClock(timeZone, openHour, closeHour)
  );

  useEffect(() => {
    const tick = () => setClock(computeClock(timeZone, openHour, closeHour));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, [timeZone, openHour, closeHour]);

  return clock;
}
