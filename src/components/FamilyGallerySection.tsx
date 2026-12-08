import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { Language, PhotoItem, WeddingCopy } from '../data/weddingContent';
import { CornerFiligree, LotusDivider } from './OrnamentalArtwork';
import { RoyalSideBackdrop } from './RoyalSideBackdrop';

interface FamilyGallerySectionProps {
  copy: WeddingCopy;
  language: Language;
}

export const FamilyGallerySection: React.FC<FamilyGallerySectionProps> = ({
  copy,
  language,
}) => {
  const { familyGallery } = copy;
  const [selected, setSelected] = useState<PhotoItem | null>(null);

  return (
    <section
      id="family-gallery"
      className="relative w-full py-12 sm:py-16 px-4 sm:px-6 maroon-damask overflow-hidden"
    >
      <RoyalSideBackdrop variant="royal" />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-4xl mx-auto rounded-2xl sm:rounded-3xl border border-[#E7C675]/65 bg-[#470C15]/88 px-5 sm:px-8 py-9 sm:py-12 shadow-[0_20px_50px_rgba(18,2,5,0.45)]"
      >
        <CornerFiligree position="tl" color="#E7C675" />
        <CornerFiligree position="tr" color="#E7C675" />
        <CornerFiligree position="bl" color="#E7C675" />
        <CornerFiligree position="br" color="#E7C675" />

        <div className="text-center max-w-xl mx-auto">
          <h2 className="font-cursive text-5xl sm:text-6xl text-[#F0D78C]">
            {familyGallery.heading}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#FCE7A8]/90">
            {familyGallery.subheading}
          </p>
          <LotusDivider className="my-5" tone="ivory" />
        </div>

        {/* Symmetric 2x2 Group Family Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6">
          {familyGallery.photos.map((photo, idx) => {
            const caption = language === 'hi' ? photo.captionHi : photo.captionEn;
            return (
              <motion.button
                key={photo.src}
                type="button"
                onClick={() => setSelected(photo)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group relative overflow-hidden rounded-2xl border-2 border-[#E7C675]/75 bg-[#2E060D] text-left shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C675]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={photo.src}
                    alt={caption}
                    referrerPolicy="no-referrer"
                    loading="eager"
                    decoding="async"
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      photo.objectPosition || 'object-center'
                    }`}
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#240409] via-[#240409]/70 to-transparent px-4 pt-8 pb-3">
                  <p className="font-serif-body text-sm sm:text-base font-medium text-[#FFF8E7]">
                    {caption}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm p-4 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-xl w-full rounded-2xl border-2 border-[#E7C675] bg-[#3B0810] p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close photo"
                className="absolute top-5 right-5 z-10 min-w-[44px] min-h-[44px] rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selected.src}
                alt={language === 'hi' ? selected.captionHi : selected.captionEn}
                referrerPolicy="no-referrer"
                className="w-full max-h-[75vh] object-contain rounded-xl bg-black/40"
              />
              <p className="mt-3 mb-1 text-center font-serif-body text-lg text-[#F0D78C]">
                {language === 'hi' ? selected.captionHi : selected.captionEn}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
