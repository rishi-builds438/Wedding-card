import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation } from 'lucide-react';
import { WeddingCopy } from '../data/weddingContent';
import { CornerFiligree, LotusDivider } from './OrnamentalArtwork';
import { RoyalSideBackdrop } from './RoyalSideBackdrop';

interface WeddingDetailsSectionProps {
  copy: WeddingCopy;
}

export const WeddingDetailsSection: React.FC<WeddingDetailsSectionProps> = ({ copy }) => {
  const { details } = copy;

  const phusroMap =
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Phusro, Jharkhand 829144');
  const giridihMap =
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Karabala Rd, Jai Prakash Nagar, Giridih, Jharkhand 815302');

  return (
    <footer
      id="details"
      className="relative w-full pt-12 sm:pt-16 pb-20 sm:pb-16 px-4 sm:px-6 bg-gradient-to-b from-[#3B0810] to-[#260409] text-[#FBF6EB] overflow-hidden"
    >
      <RoyalSideBackdrop variant="royal" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-3xl mx-auto space-y-7"
      >
        <div className="text-center">
          <h2 className="font-cursive text-4xl sm:text-6xl text-[#F0D78C]">
            {details.heading}
          </h2>
          <LotusDivider className="my-4" tone="ivory" />
        </div>

        {/* Two Venue Cards: Phusro Festivities & Giridih Wedding */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="relative parchment-texture text-[#3C1814] rounded-2xl gold-border-frame p-5 sm:p-6 flex flex-col justify-between text-center">
            <CornerFiligree position="tl" />
            <CornerFiligree position="br" />
            <div>
              <div className="w-10 h-10 rounded-full bg-[#5E121D]/10 text-[#5E121D] flex items-center justify-center mx-auto mb-3">
                <MapPin className="w-5 h-5" />
              </div>
              <p className="font-display text-xs tracking-[0.14em] uppercase text-[#8C6219] font-semibold">
                {details.ceremonyVenueLabel}
              </p>
              <p className="mt-3 font-display text-base sm:text-lg font-bold text-[#5E121D] break-words">
                {details.ceremonyVenueValue}
              </p>
            </div>
            <a
              href={phusroMap}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#5E121D] hover:bg-[#741926] text-[#FFF8E7] text-xs font-display tracking-[0.12em] uppercase transition-colors"
            >
              <Navigation className="w-3.5 h-3.5 text-[#E7C675]" />
              <span>{details.mapsButton}</span>
            </a>
          </div>

          <div className="relative parchment-texture text-[#3C1814] rounded-2xl gold-border-frame p-5 sm:p-6 flex flex-col justify-between text-center">
            <CornerFiligree position="tl" />
            <CornerFiligree position="br" />
            <div>
              <div className="w-10 h-10 rounded-full bg-[#5E121D]/10 text-[#5E121D] flex items-center justify-center mx-auto mb-3">
                <MapPin className="w-5 h-5" />
              </div>
              <p className="font-display text-xs tracking-[0.14em] uppercase text-[#8C6219] font-semibold">
                {details.weddingVenueLabel}
              </p>
              <p className="mt-3 font-display text-sm sm:text-lg font-bold text-[#5E121D] break-words">
                {details.weddingVenueValue}
              </p>
            </div>
            <a
              href={giridihMap}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#5E121D] hover:bg-[#741926] text-[#FFF8E7] text-xs font-display tracking-[0.12em] uppercase transition-colors"
            >
              <Navigation className="w-3.5 h-3.5 text-[#E7C675]" />
              <span>{details.mapsButton}</span>
            </a>
          </div>
        </div>

        <div className="pt-4 border-t border-[#E7C675]/20 text-center">
          <p className="font-display text-xs sm:text-sm tracking-[0.16em] uppercase text-[#E7C675]/90">
            {details.footerBlessing}
          </p>
          <p className="mt-2 font-display text-xs text-[#E7C675]/65">
            {copy.hashtag.tag}
          </p>
        </div>
      </motion.div>
    </footer>
  );
};
