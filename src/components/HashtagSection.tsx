import React from 'react';
import { motion } from 'motion/react';
import { ARTWORK_PATHS, WeddingCopy } from '../data/weddingContent';
import { LotusDivider } from './OrnamentalArtwork';
import { RoyalSideBackdrop } from './RoyalSideBackdrop';

interface HashtagSectionProps {
  copy: WeddingCopy;
}

export const HashtagSection: React.FC<HashtagSectionProps> = ({ copy }) => {
  return (
    <section
      id="hashtag"
      className="relative w-full py-10 sm:py-14 px-4 sm:px-6 maroon-damask overflow-hidden"
    >
      <RoyalSideBackdrop variant="royal" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-2xl mx-auto rounded-2xl sm:rounded-3xl border-2 border-[#E7C675]/80 overflow-hidden shadow-[0_24px_60px_rgba(18,2,5,0.5)] bg-[#470C15]"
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

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[11%] sm:inset-x-[15%] top-[20%] bottom-[24%] rounded-3xl bg-white/78 backdrop-blur-[1px]"
        />

        <div className="relative z-10 px-9 sm:px-20 pt-24 sm:pt-36 pb-28 sm:pb-40 text-center">
          <h2 className="font-display text-2xl sm:text-5xl font-bold tracking-wide text-[#5E121D] break-words">
            {copy.hashtag.tag}
          </h2>

          <LotusDivider className="my-4" tone="gold" />

          <p className="text-sm sm:text-base md:text-lg text-[#472018] max-w-xs sm:max-w-sm mx-auto font-medium">
            {copy.hashtag.caption}
          </p>
        </div>
      </motion.div>
    </section>
  );
};
