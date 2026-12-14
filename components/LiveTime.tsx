import React, { useEffect, useState } from 'react';
import { FiClock } from 'react-icons/fi';

export const LiveTime: React.FC = () => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const tehranTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Tehran' }));
      
      const hours = tehranTime.getHours().toString().padStart(2, '0');
      const minutes = tehranTime.getMinutes().toString().padStart(2, '0');
      const seconds = tehranTime.getSeconds().toString().padStart(2, '0');
      
      setTime(`${hours}:${minutes}:${seconds} Tehran`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!time) return null;

  return (
    <div className="flex items-center gap-2 text-xs text-text-secondary dark:text-dark-text-secondary">
      <FiClock className="w-4 h-4 text-accent-green" />
      <span>{time}</span>
    </div>
  );
};
