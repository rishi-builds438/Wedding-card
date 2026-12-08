import React from 'react';
import { motion } from 'motion/react';
import { ARTWORK_PATHS, WeddingCopy } from '../data/weddingContent';
import { LotusDivider } from './OrnamentalArtwork';
import { RoyalSideBackdrop } from './RoyalSideBackdrop';

interface InvitationSectionProps {
  copy: WeddingCopy;
}

export const InvitationSection: React.FC<InvitationSectionProps> = ({ copy }) => {
  const { invitation } = copy;

  return (
    <section
      id="invitation"
      className="relative w-full py-10 sm:py-16 px-4 sm:px-6 maroon-damask overflow-hidden"
    >
      <RoyalSideBackdrop variant="royal" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-2xl mx-auto rounded-2xl sm:rounded-3xl border-2 border-[#E7C675]/80 overflow-hidden shadow-[0_24px_60px_rgba(18,2,5,0.55)] bg-[#FBF3E0]"
      >
        {/* User-provided 2nd page background (crimson curtains, bells, Shri Ganesha & Kalash) */}
        <img
          src={ARTWORK_PATHS.invitationBg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none select-none"
        />

        {/* Soft crisp white veil keeping text clear of curtains, Ganesha & Kalash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[7%] sm:inset-x-[10%] top-[23%] bottom-[21%] rounded-3xl bg-white/72 backdrop-blur-[1px]"
        />

        <div className="relative z-10 px-7 sm:px-14 pt-40 sm:pt-56 pb-36 sm:pb-44 text-center">
          <p className="font-display text-[11px] sm:text-sm tracking-[0.2em] text-[#8E1C26] font-semibold">
            {invitation.sacredInvocation}
          </p>

          <p className="mt-3 max-w-md mx-auto text-sm sm:text-base leading-relaxed text-[#4A2018] font-medium">
            {invitation.blessingLead}
          </p>

          <h2 className="mt-3.5 font-cursive text-4xl sm:text-6xl text-[#5E121D]">
            {invitation.inviteHeading}
          </h2>

          <div className="mt-4 space-y-1">
            <h3 className="font-display text-xl sm:text-3xl font-bold tracking-[0.08em] text-[#8C6219]">
              {copy.groomName}
            </h3>
            <p className="text-xs sm:text-sm text-[#4F2D24] font-medium leading-snug">
              {invitation.groomParentage}
            </p>
          </div>

          <p className="my-2.5 font-cursive text-2xl sm:text-4xl text-[#5E121D]">
            {invitation.andWord}
          </p>

          <div className="space-y-1">
            <h3 className="font-display text-xl sm:text-3xl font-bold tracking-[0.08em] text-[#8C6219]">
              {copy.brideName}
            </h3>
            <p className="text-xs sm:text-sm text-[#4F2D24] font-medium leading-snug">
              {invitation.brideParentage}
            </p>
          </div>

          <LotusDivider className="my-4 sm:my-5" tone="gold" />

          <p className="font-display text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#5E121D]">
            {invitation.closingLead}
          </p>
        </div>
      </motion.div>
    </section>
  );
};
