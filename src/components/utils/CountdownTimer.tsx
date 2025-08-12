import React, { useEffect, useMemo, useState } from "react";

interface CountdownTimerProps {
  endingDate: string | number | Date;
}

interface TimeLeft {
  hours?: number;
  minutes?: number;
  seconds?: number;
}

function calculateTimeLeft(endingDate: CountdownTimerProps["endingDate"]): TimeLeft {
  const difference = +new Date(endingDate) - +new Date();
  if (difference <= 0) return {};
  return {
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ endingDate }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft(endingDate));

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(calculateTimeLeft(endingDate));
    }, 1000);
    return () => clearInterval(id);
  }, [endingDate]);

  const timerComponents = useMemo(() => {
    const parts: JSX.Element[] = [];
    (Object.keys(timeLeft) as Array<keyof TimeLeft>).forEach((interval) => {
      const value = timeLeft[interval];
      if (!value && value !== 0) return;
      parts.push(
        <span key={interval}>
          {value} {interval}{" "}
        </span>
      );
    });
    return parts;
  }, [timeLeft]);

  return (
    <div>
      {timerComponents.length ? timerComponents : <span>Time&apos;s up!</span>}
    </div>
  );
};

export default React.memo(CountdownTimer);