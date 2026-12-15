import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { ARTWORK_PATHS, EventCopy } from '../data/weddingContent';
import { CornerFiligree, LotusDivider } from './OrnamentalArtwork';
import { RoyalSideBackdrop } from './RoyalSideBackdrop';

interface StackedEventsDeckProps {
  events: EventCopy[];
}

const PETAL_COLORS_BY_ID: Record<string, string[]> = {
  tilak: ['#C81E32', '#FFFFFF', '#9E1424'],
  'lagan-matkor': ['#D92338', '#FFFDF9', '#B31328'],
  haldi: ['#C81E32', '#FFFFFF', '#E11D48'],
  'mehendi-sangeet': ['#FFFFFF', '#FFE4E8', '#D92338'],
  baraat: ['#B91C2E', '#FFFFFF', '#9E1424'],
  wedding: ['#9E1424', '#FFFFFF', '#C81E32'],
  reception: ['#FFFFFF', '#D92338', '#FFF1F2'],
};

const EVENT_ART_MAP: Record<string, { src: string; objectPos: string }> = {
  tilak: { src: ARTWORK_PATHS.tilakArt, objectPos: 'object-center' },
  'lagan-matkor': { src: ARTWORK_PATHS.laganMatkorArt, objectPos: 'object-bottom' },
  haldi: { src: ARTWORK_PATHS.haldiCouple, objectPos: 'object-top' },
  'mehendi-sangeet': { src: ARTWORK_PATHS.mehendiSangeetCouple, objectPos: 'object-top' },
  baraat: { src: ARTWORK_PATHS.baraatGroom, objectPos: 'object-top' },
  wedding: { src: ARTWORK_PATHS.weddingMandap, objectPos: 'object-top' },
  reception: { src: ARTWORK_PATHS.receptionCouple, objectPos: 'object-top' },
};

const FloatingPetals: React.FC<{ eventId: string }> = ({ eventId }) => {
  const colors = PETAL_COLORS_BY_ID[eventId] || ['#C81E32', '#FFFFFF'];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {[8, 20, 34, 48, 63, 77, 89].map((leftPct, i) => (
        <motion.span
          key={leftPct}
          initial={{ y: -16, opacity: 0, rotate: 0 }}
          animate={{
            y: ['0%', '340%'],
            x: [0, i % 2 === 0 ? 14 : -14, 0],
            opacity: [0, 0.9, 0.9, 0],
            rotate: [0, i % 2 === 0 ? 180 : -180],
          }}
          transition={{
            duration: 5.4 + (i % 3) * 1.0,
            repeat: Infinity,
            delay: i * 0.65,
            ease: 'linear',
          }}
          style={{
            left: `${leftPct}%`,
            top: '-6%',
            background:
              colors[i % colors.length] === '#FFFFFF'
                ? 'radial-gradient(circle at 35% 30%, #FFFFFF, #EAE2DA)'
                : `radial-gradient(circle at 35% 30%, #FF6B7D, ${colors[i % colors.length]})`,
          }}
          className="absolute w-2.5 h-3.5 rounded-full opacity-85 shadow-[0_2px_6px_rgba(60,8,14,0.28)]"
        />
      ))}
    </div>
  );
};

const StackedCardItem: React.FC<{
  event: EventCopy;
  index: number;
  total: number;
}> = ({ event, index, total }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start start', 'end start'],
  });

  const targetScale = 1 - Math.min(0.06, (total - 1 - index) * 0.01);
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, index === total - 1 ? 1 : targetScale]
  );

  const art = EVENT_ART_MAP[event.id] || {
    src: ARTWORK_PATHS.weddingMandap,
    objectPos: 'object-top',
  };

  const mapsUrl =
    event.mapsUrl ??
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      event.mapsQuery
    )}`;

  const stickyTop = 12 + index * 5;

  return (
    <div
      ref={cardRef}
      id={event.id}
      style={{ top: `${stickyTop}px`, zIndex: 10 + index }}
      className="sticky pb-8 sm:pb-14"
    >
      <motion.article
        style={{ scale, transformOrigin: 'top center' }}
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-2xl sm:rounded-3xl parchment-texture gold-border-frame shadow-[0_22px_55px_rgba(18,2,5,0.45)]"
      >
        <CornerFiligree position="tl" />
        <CornerFiligree position="tr" />

        {/* Portrait Event Artwork Container with Porcelain White Fade */}
        <div className="relative h-[265px] sm:h-[400px] w-full overflow-hidden bg-[#FFFDF9]">
          <motion.img
            src={art.src}
            alt={event.title}
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
            initial={{ scale: 1.04 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className={`w-full h-full object-cover ${art.objectPos}`}
          />
          <FloatingPetals eventId={event.id} />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-28 bg-gradient-to-t from-[#FFFFFF] via-[#FFFFFF]/82 to-transparent"
          />
        </div>

        {/* Ornamental Cream Card Details */}
        <div className="relative px-5 sm:px-10 pb-6 sm:pb-8 pt-1 text-center">
          <CornerFiligree position="bl" />
          <CornerFiligree position="br" />

          <h2 className="font-cursive text-4xl sm:text-6xl text-[#5E121D] leading-tight">
            {event.title}
          </h2>

          <LotusDivider className="my-2.5 sm:my-3" tone="gold" />

          <div className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-5 gap-y-1 text-xs sm:text-base font-medium text-[#3C1814]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#9E6F1E]" />
              <span>{event.date}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#6E453B]">
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#9E6F1E]" />
              <span>{event.time}</span>
            </span>
          </div>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 inline-flex items-start justify-center gap-1.5 text-xs sm:text-sm text-[#5D332B] underline decoration-[#C9973A]/85 underline-offset-4 hover:text-[#5E121D] transition-colors break-words max-w-full"
          >
            <MapPin className="w-3.5 h-3.5 text-[#9E6F1E] shrink-0 mt-0.5" />
            <span>{event.venue}</span>
          </a>
        </div>
      </motion.article>
    </div>
  );
};

export const StackedEventsDeck: React.FC<StackedEventsDeckProps> = ({ events }) => {
  return (
    <section
      id="events"
      className="relative w-full py-10 sm:py-16 px-4 sm:px-6 maroon-damask"
    >
      <RoyalSideBackdrop variant="royal" />

      <div className="relative z-10 max-w-xl mx-auto">
        {events.map((event, idx) => (
          <StackedCardItem
            key={event.id}
            event={event}
            index={idx}
            total={events.length}
          />
        ))}
      </div>
    </section>
  );
};
