import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ARTWORK_PATHS, WeddingCopy } from '../data/weddingContent';

interface IntroSectionProps {
  copy: WeddingCopy;
  onEnterInvitation: () => void;
}

export const IntroSection: React.FC<IntroSectionProps> = ({
  copy,
  onEnterInvitation,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const templeY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="intro"
      onClick={onEnterInvitation}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden flex flex-col items-center justify-between bg-[#0B74DF] cursor-pointer select-none"
    >
      {/* Clean Full-Bleed Ram Mandir Illustration matching earlier 3rd-turn design */}
      <motion.div
        style={{ y: templeY }}
        className="absolute inset-0 pointer-events-none"
      >
        <motion.img
          src={ARTWORK_PATHS.introRamMandir}
          alt="Golden Ram Mandir temple with saffron flags against a bright blue sky"
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full object-cover object-[50%_38%] sm:object-[50%_42%]"
        />
        {/* Gentle top sky scrim for crisp white header legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[44%] bg-gradient-to-b from-[#075BC2]/72 via-[#1279DF]/30 to-transparent"
        />
        {/* Smooth bottom fade into royal crimson section */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#580A14] via-[#580A14]/45 to-transparent"
        />
      </motion.div>

      {/* Couple Names Centered in Upper Sky (never clipped or overlapping switcher) */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-20 w-full max-w-2xl mx-auto px-5 sm:px-8 pt-[72px] sm:pt-14 text-center shrink-0"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <h1
            className="font-display text-2xl sm:text-4xl md:text-5xl font-normal tracking-[0.15em] text-white drop-shadow-[0_2px_14px_rgba(3,28,74,0.6)] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            {copy.groomName}
          </h1>

          <span className="my-1 font-display text-[10px] sm:text-xs tracking-[0.38em] uppercase text-white/95 drop-shadow">
            {copy.andUpper}
          </span>

          <h2
            className="font-display text-2xl sm:text-4xl md:text-5xl font-normal tracking-[0.15em] text-white drop-shadow-[0_2px_14px_rgba(3,28,74,0.6)] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            {copy.brideName}
          </h2>

          <p className="mt-2 font-display text-[10px] sm:text-xs tracking-[0.32em] uppercase text-[#FFF8E7] drop-shadow-[0_2px_8px_rgba(3,28,74,0.6)]">
            {copy.intro.areGettingMarried}
          </p>
        </motion.div>
      </motion.div>

      {/* Bottom Scroll Hint */}
      <motion.div
        style={{ opacity: textOpacity }}
        className="relative z-20 pb-6 sm:pb-8 px-16 flex flex-col items-center gap-1 text-center pointer-events-none"
      >
        <span className="font-display text-[10px] sm:text-xs tracking-[0.26em] uppercase text-[#FFFDF9] drop-shadow-[0_2px_8px_rgba(20,5,8,0.85)]">
          {copy.intro.scrollHint}
        </span>
        <motion.svg
          viewBox="0 0 24 24"
          className="w-4 h-4 sm:w-5 sm:h-5 text-white drop-shadow"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      </motion.div>
    </section>
  );
};
