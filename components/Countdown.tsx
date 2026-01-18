
import React, { useState, useEffect } from 'react';
import { TimeLeft } from '../types';
import { CONFERENCE_START_DATE } from '../constants';

const Countdown: React.FC = () => {
  const calculateTimeLeft = (): TimeLeft => {
    const difference = +new Date(CONFERENCE_START_DATE) - +new Date();
    let timeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="w-full max-w-4xl">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 p-6 md:p-8 rounded-xl bg-primary/40 backdrop-blur-xl border border-white/10">
        <TimeUnit value={formatNumber(timeLeft.days)} label="Days" />
        <TimeUnit value={formatNumber(timeLeft.hours)} label="Hours" border />
        <TimeUnit value={formatNumber(timeLeft.minutes)} label="Minutes" border />
        <TimeUnit value={formatNumber(timeLeft.seconds)} label="Seconds" border />
      </div>
    </div>
  );
};

const TimeUnit: React.FC<{ value: string; label: string; border?: boolean }> = ({ value, label, border }) => (
  <div className={`flex flex-col items-center ${border ? 'md:border-l border-white/10' : ''}`}>
    <div className="text-4xl md:text-5xl font-black text-white mb-2">{value}</div>
    <div className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-accent/90">{label}</div>
  </div>
);

export default Countdown;
