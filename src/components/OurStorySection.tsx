import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { COUPLE_STORY_PHOTOS, WeddingCopy } from '../data/weddingContent';
import { CornerFiligree, LotusDivider } from './OrnamentalArtwork';
import { RoyalSideBackdrop } from './RoyalSideBackdrop';

interface OurStorySectionProps {
  copy: WeddingCopy;
}

export const OurStorySection: React.FC<OurStorySectionProps> = ({ copy }) => {
  const { ourStory } = copy;
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    COUPLE_STORY_PHOTOS.forEach((photo) => {
      const img = new Image();
      img.src = photo.src;
    });
    const timer = window.setInterval(() => {
      setPhotoIndex((prev) => (prev + 1) % COUPLE_STORY_PHOTOS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  const activePhoto = COUPLE_STORY_PHOTOS[photoIndex];

  return (
    <section
      id="our-story"
      className="relative w-full py-12 sm:py-16 px-4 sm:px-6 maroon-damask overflow-hidden"
    >
      <RoyalSideBackdrop variant="royal" />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-2xl mx-auto rounded-2xl sm:rounded-3xl border-2 border-[#E7C675]/75 bg-[#470C15]/92 overflow-hidden shadow-[0_24px_60px_rgba(18,2,5,0.55)]"
      >
        <div className="pt-8 pb-6 px-6 text-center">
          <p className="font-display text-xs sm:text-sm tracking-[0.22em] uppercase text-[#FCE7A8]">
            {ourStory.kickerTop}
          </p>
          <p className="font-cursive text-3xl sm:text-4xl text-[#FFF8E7] mt-1">
            {ourStory.kickerSub}
          </p>
          <h2 className="mt-1 font-cursive text-5xl sm:text-6xl text-[#F0D78C]">
            {ourStory.heading}
          </h2>
          <LotusDivider className="mt-4" tone="ivory" />
        </div>

        <div className="relative mx-3 sm:mx-6 mb-5 sm:mb-6 rounded-t-[40px] sm:rounded-t-[48px] rounded-b-2xl parchment-texture gold-border-frame px-5 sm:px-10 pt-7 sm:pt-8 pb-8 text-center">
          <CornerFiligree position="bl" />
          <CornerFiligree position="br" />

          <div className="space-y-1.5 text-sm sm:text-base md:text-lg leading-relaxed text-[#472018] max-w-md mx-auto">
            {ourStory.verseLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          {/* Ornate Golden Peacock Frame Cycling Bride & Groom Portraits */}
          <div className="mt-7 mx-auto max-w-[225px] sm:max-w-[290px]">
            <div className="flex justify-center mb-[-6px] relative z-10" aria-hidden="true">
              <svg viewBox="0 0 80 28" className="w-16 h-6" fill="none">
                <path
                  d="M10 26 Q40 2 70 26"
                  stroke="#C9973A"
                  strokeWidth="2.4"
                  fill="#E7C675"
                  fillOpacity="0.35"
                />
                <circle cx="40" cy="11" r="4" fill="#9E1B24" stroke="#C9973A" strokeWidth="1.5" />
              </svg>
            </div>
            <div className="relative rounded-xl border-[6px] border-[#C9973A] shadow-[0_14px_34px_rgba(60,24,20,0.3)] bg-[#3A0911] overflow-hidden aspect-[4/5]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePhoto.src}
                  src={activePhoto.src}
                  alt={activePhoto.captionEn}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{
                    opacity: 1,
                    scale: activePhoto.cropBottom ? 1.12 : 1,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className={`w-full h-full object-cover ${
                    activePhoto.objectPosition || 'object-center'
                  }`}
                />
              </AnimatePresence>
            </div>

            <div className="mt-3 flex items-center justify-center gap-1.5">
              {COUPLE_STORY_PHOTOS.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setPhotoIndex(idx)}
                  aria-label={`View couple photo ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === photoIndex ? 'w-5 bg-[#5E121D]' : 'w-2 bg-[#C9973A]/60'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
