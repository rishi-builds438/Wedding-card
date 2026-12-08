import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ARTWORK_PATHS, WeddingCopy } from '../data/weddingContent';
import { RoyalSideBackdrop } from './RoyalSideBackdrop';

interface CountdownSectionProps {
  copy: WeddingCopy;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

// Target: 28 February 2027, 7:00 PM IST (+05:30)
const TARGET_TIMESTAMP = new Date('2027-02-28T19:00:00+05:30').getTime();

function computeTimeRemaining(): TimeRemaining {
  const diff = TARGET_TIMESTAMP - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, expired: false };
}

export const CountdownSection: React.FC<CountdownSectionProps> = ({ copy }) => {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(() => computeTimeRemaining());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeRemaining());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const boxes = [
    { label: copy.countdown.days, value: String(timeLeft.days).padStart(2, '0') },
    { label: copy.countdown.hours, value: String(timeLeft.hours).padStart(2, '0') },
    { label: copy.countdown.minutes, value: String(timeLeft.minutes).padStart(2, '0') },
    { label: copy.countdown.seconds, value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="countdown"
      className="relative w-full overflow-hidden parchment-texture pt-8 sm:pt-12 pb-0 border-t-2 border-[#9E1B28]/75"
    >
      <RoyalSideBackdrop variant="parchment" />

      {/* Realistic Red & White Rose & Mogra Garland Toran across top */}
      <svg
        viewBox="0 0 800 110"
        className="pointer-events-none w-full max-w-4xl mx-auto h-16 sm:h-24 -mt-4 -mb-4"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="cd-white" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#F4ECE3" />
            <stop offset="100%" stopColor="#D8CBBF" />
          </radialGradient>
          <radialGradient id="cd-red" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#EA3B50" />
            <stop offset="60%" stopColor="#A61124" />
            <stop offset="100%" stopColor="#520610" />
          </radialGradient>
        </defs>
        <path
          d="M20 0 Q140 52 260 10 M540 10 Q660 52 780 0"
          stroke="#9E1B28"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        {[70, 125, 180, 620, 675, 730].map((x, idx) => {
          const drop = idx % 2 === 0 ? 58 : 42;
          return (
            <g key={x}>
              <line x1={x} y1="0" x2={x} y2={drop} stroke="#C9B7A6" strokeWidth="1.2" />
              {[14, 28].map((by) => (
                <circle key={by} cx={x} cy={by} r="4.8" fill="url(#cd-white)" />
              ))}
              <circle cx={x} cy={drop + 2} r="8.5" fill="url(#cd-red)" />
              <circle cx={x - 1.5} cy={drop} r="3.6" fill="#FF7C8D" fillOpacity="0.4" />
              <circle cx={x} cy={drop + 13} r="3" fill="url(#cd-white)" />
            </g>
          );
        })}
      </svg>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-xl mx-auto px-4 sm:px-5 text-center"
      >
        <h2 className="font-cursive text-4xl sm:text-6xl text-[#7A0E1B]">
          {copy.countdown.heading}
        </h2>
        <p className="mt-1 font-display text-xs sm:text-sm tracking-[0.14em] uppercase text-[#9E1B28]">
          {copy.countdown.subheading}
        </p>

        {timeLeft.expired ? (
          <p className="py-8 font-display text-xl sm:text-2xl font-semibold text-[#5E121D]">
            {copy.countdown.celebrationStarted}
          </p>
        ) : (
          <div className="grid grid-cols-4 gap-2.5 sm:gap-5 max-w-md mx-auto mt-7">
            {boxes.map((box) => (
              <div key={box.label} className="flex flex-col items-center">
                <div className="w-full aspect-square rounded-xl sm:rounded-2xl bg-white border border-[#9E1B28]/25 shadow-[0_12px_28px_rgba(94,18,29,0.12)] flex items-center justify-center">
                  <span className="font-display text-2xl sm:text-4xl font-bold text-[#7A0E1B] tabular-nums">
                    {box.value}
                  </span>
                </div>
                <span className="mt-2 font-display text-[11px] sm:text-sm font-semibold tracking-[0.12em] text-[#5E121D]">
                  {box.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Bottom Temple Artwork blended into crisp porcelain white */}
      <div className="relative mt-6 max-w-3xl mx-auto overflow-hidden">
        <div className="relative h-48 sm:h-72 w-full">
          <img
            src={ARTWORK_PATHS.introRamMandir}
            alt="Golden Ram Mandir temple artwork"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-center sepia-[0.2] saturate-[0.95]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#FFFDF9] via-[#FFFDF9]/30 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#3B0810] to-transparent"
          />
        </div>
      </div>
    </section>
  );
};
