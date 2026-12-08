import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { ARTWORK_PATHS, WeddingCopy } from '../data/weddingContent';
import { LotusDivider } from './OrnamentalArtwork';
import { RoyalSideBackdrop } from './RoyalSideBackdrop';

interface BlessingsSectionProps {
  copy: WeddingCopy;
}

const PETAL_BURST_ITEMS = [
  { id: 1, left: '14%', delay: 0, color: '#C81E32', size: 12 },
  { id: 2, left: '24%', delay: 0.08, color: '#FFFFFF', size: 11 },
  { id: 3, left: '34%', delay: 0.14, color: '#9E1424', size: 13 },
  { id: 4, left: '44%', delay: 0.05, color: '#FFF5F6', size: 11 },
  { id: 5, left: '54%', delay: 0.12, color: '#C81E32', size: 12 },
  { id: 6, left: '64%', delay: 0.04, color: '#FFFFFF', size: 11 },
  { id: 7, left: '74%', delay: 0.16, color: '#9E1424', size: 13 },
  { id: 8, left: '84%', delay: 0.09, color: '#FFF5F6', size: 11 },
  { id: 9, left: '28%', delay: 0.22, color: '#D92338', size: 11 },
  { id: 10, left: '49%', delay: 0.24, color: '#FFFFFF', size: 12 },
  { id: 11, left: '69%', delay: 0.2, color: '#B31328', size: 10 },
  { id: 12, left: '40%', delay: 0.28, color: '#FFFFFF', size: 10 },
];

export const BlessingsSection: React.FC<BlessingsSectionProps> = ({ copy }) => {
  const { blessings } = copy;
  const [showerKey, setShowerKey] = useState(0);
  const [blessed, setBlessed] = useState(false);

  const triggerShower = () => {
    setShowerKey((prev) => prev + 1);
    setBlessed(true);
  };

  return (
    <section
      id="blessings"
      className="relative w-full py-10 sm:py-16 px-4 sm:px-6 maroon-damask overflow-hidden"
    >
      <RoyalSideBackdrop variant="royal" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-2xl mx-auto rounded-2xl sm:rounded-3xl border-2 border-[#E7C675]/80 overflow-hidden shadow-[0_24px_60px_rgba(18,2,5,0.55)] bg-[#470C15]"
      >
        {/* Peacock Royal Maroon Arch Background */}
        <img
          src={ARTWORK_PATHS.peacockArchBg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        />

        {/* Crisp white veil centered inside the archway */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[11%] sm:inset-x-[13%] top-[13%] bottom-[21%] rounded-3xl bg-white/78 backdrop-blur-[1px]"
        />

        {/* Interactive Client-Only Flower Petals Shower (Zero Backend) */}
        <AnimatePresence>
          {showerKey > 0 && (
            <div
              key={showerKey}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
            >
              {PETAL_BURST_ITEMS.map((petal) => (
                <motion.span
                  key={`${showerKey}-${petal.id}`}
                  initial={{ y: -20, opacity: 0, rotate: 0, scale: 0.8 }}
                  animate={{
                    y: ['0%', '480%'],
                    x: [0, petal.id % 2 === 0 ? 22 : -22, 0],
                    opacity: [0, 1, 1, 0],
                    rotate: [0, petal.id % 2 === 0 ? 260 : -260],
                  }}
                  transition={{
                    duration: 2.8,
                    delay: petal.delay,
                    ease: 'easeOut',
                  }}
                  style={{
                    left: petal.left,
                    top: '8%',
                    width: petal.size,
                    height: petal.size * 1.35,
                    background:
                      petal.color === '#FFFFFF' || petal.color === '#FFF5F6'
                        ? `radial-gradient(circle at 35% 30%, #FFFFFF, #E5DCD4)`
                        : `radial-gradient(circle at 35% 30%, #FF6B7D, ${petal.color})`,
                  }}
                  className="absolute rounded-full shadow-[0_2px_8px_rgba(60,8,14,0.3)]"
                />
              ))}
            </div>
          )}
        </AnimatePresence>

        <div className="relative z-10 px-9 sm:px-20 pt-20 sm:pt-28 pb-24 sm:pb-32 text-center">
          {/* Sacred Couple Crest */}
          <div className="inline-flex items-center justify-center px-4 py-1 rounded-full border border-[#C9973A]/65 bg-[#FFFDF8]/85 shadow-sm mb-3">
            <span className="font-display text-xs sm:text-sm font-bold tracking-[0.22em] text-[#5E121D]">
              {blessings.monogram}
            </span>
          </div>

          <h2 className="font-cursive text-4xl sm:text-6xl text-[#5E121D] leading-tight">
            {blessings.heading}
          </h2>

          <LotusDivider className="my-3.5" tone="gold" />

          <p className="text-sm sm:text-base md:text-lg leading-relaxed text-[#472018] max-w-md mx-auto font-medium">
            {blessings.verse}
          </p>

          {/* Dual Family Hosts Tribute (Zero Backend) */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto">
            <div className="rounded-xl border border-[#C9973A]/55 bg-[#FFFDF8]/90 px-3.5 py-3 shadow-sm">
              <p className="font-display text-[10px] sm:text-xs tracking-[0.16em] uppercase text-[#8C6219] font-semibold">
                {blessings.groomSideLabel}
              </p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-[#5E121D] leading-snug">
                {blessings.groomParents}
              </p>
            </div>
            <div className="rounded-xl border border-[#C9973A]/55 bg-[#FFFDF8]/90 px-3.5 py-3 shadow-sm">
              <p className="font-display text-[10px] sm:text-xs tracking-[0.16em] uppercase text-[#8C6219] font-semibold">
                {blessings.brideSideLabel}
              </p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-[#5E121D] leading-snug">
                {blessings.brideParents}
              </p>
            </div>
          </div>

          {/* Purely Visual Client-Side Floral Blessing Action */}
          <div className="mt-6">
            <button
              type="button"
              onClick={triggerShower}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-2.5 rounded-full bg-gradient-to-r from-[#5E121D] via-[#7A1826] to-[#5E121D] hover:brightness-110 text-[#FCE7A8] border border-[#E7C675]/80 font-display text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase shadow-[0_10px_25px_rgba(94,18,29,0.32)] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973A]"
            >
              <Sparkles className="w-4 h-4 text-[#F0D78C] shrink-0" />
              <span>{blessed ? blessings.blessedConfirm : blessings.showerButton}</span>
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
