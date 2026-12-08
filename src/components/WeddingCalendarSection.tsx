import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar as CalendarIcon, Clock, MapPin, Download } from 'lucide-react';
import { EventCopy, WeddingCopy } from '../data/weddingContent';
import { CornerFiligree, LotusDivider } from './OrnamentalArtwork';
import { RoyalSideBackdrop } from './RoyalSideBackdrop';

interface WeddingCalendarSectionProps {
  copy: WeddingCopy;
}

function downloadEventIcs(event: EventCopy) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//VivekAndManshi//Wedding//EN',
    'BEGIN:VEVENT',
    `UID:${event.id}-2027@vivekandmanshi`,
    `DTSTAMP:20261208T000000Z`,
    `DTSTART;TZID=Asia/Kolkata:${event.isoStart}`,
    `DTEND;TZID=Asia/Kolkata:${event.isoEnd}`,
    `SUMMARY:${event.title} — Vivek Kumar & Manshi Sinha Wedding`,
    `LOCATION:${event.venue}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}-vivek-manshi.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const WeddingCalendarSection: React.FC<WeddingCalendarSectionProps> = ({ copy }) => {
  const { calendar, events } = copy;
  // Default select Wedding (28 Feb 2027)
  const [selectedEventId, setSelectedEventId] = useState<string>('wedding');

  const selectedEvent = useMemo(
    () => events.find((e) => e.id === selectedEventId) || events[events.length - 2],
    [events, selectedEventId]
  );

  // Build February 2027 (month=1) & March 2027 (month=2) grids
  const buildMonthCells = (monthIndex: 1 | 2, totalDays: number) => {
    const startDay = new Date(2027, monthIndex, 1).getDay(); // 0=Sun..6=Sat
    const cells: Array<number | null> = [];
    for (let i = 0; i < startDay; i++) cells.push(null);
    for (let d = 1; d <= totalDays; d++) cells.push(d);
    return cells;
  };

  const febCells = useMemo(() => buildMonthCells(1, 28), []);
  const marCells = useMemo(() => buildMonthCells(2, 31), []);

  const findEventsForDay = (month: 'feb' | 'mar', day: number) =>
    events.filter((e) => e.calendarMonth === month && e.calendarDay === day);

  return (
    <section
      id="calendar"
      className="relative w-full py-12 sm:py-16 px-4 sm:px-6 maroon-damask overflow-hidden"
    >
      <RoyalSideBackdrop variant="royal" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-3xl mx-auto parchment-texture rounded-2xl sm:rounded-3xl gold-border-frame px-4 sm:px-9 py-8 sm:py-11"
      >
        <CornerFiligree position="tl" />
        <CornerFiligree position="tr" />
        <CornerFiligree position="bl" />
        <CornerFiligree position="br" />

        <div className="text-center">
          <h2 className="font-cursive text-4xl sm:text-6xl text-[#5E121D]">
            {calendar.heading}
          </h2>
          <p className="mt-1.5 font-display text-xs sm:text-sm tracking-[0.14em] uppercase text-[#8C6219]">
            {calendar.subheading}
          </p>
          <LotusDivider className="my-4" tone="gold" />
          <p className="text-xs sm:text-sm text-[#6E453B]">{calendar.tapDateHint}</p>
        </div>

        {/* February 2027 & March 2027 Calendar Grids */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {[
            { key: 'feb' as const, label: calendar.febLabel, cells: febCells },
            { key: 'mar' as const, label: calendar.marLabel, cells: marCells },
          ].map((month) => (
            <div
              key={month.key}
              className="rounded-2xl border border-[#C9973A]/45 bg-[#FFFDF8]/85 p-3 sm:p-4 shadow-sm"
            >
              <h3 className="text-center font-display text-base font-bold tracking-wider text-[#5E121D] mb-3">
                {month.label}
              </h3>

              <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[#8C6219] mb-1.5">
                {calendar.weekdays.map((wd, idx) => (
                  <div key={`${month.key}-${idx}`} className="py-1">
                    {wd}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1 text-center">
                {month.cells.map((day, idx) => {
                  if (!day) return <div key={`empty-${month.key}-${idx}`} className="h-9" />;
                  const dayEvents = findEventsForDay(month.key, day);
                  const hasEvent = dayEvents.length > 0;
                  const isSelected = dayEvents.some((e) => e.id === selectedEvent.id);
                  const isWeddingDay = month.key === 'feb' && day === 28;

                  if (!hasEvent) {
                    return (
                      <div
                        key={`${month.key}-${day}`}
                        className="h-9 flex items-center justify-center text-xs sm:text-sm text-[#7A594E]/75 tabular-nums"
                      >
                        {day}
                      </div>
                    );
                  }

                  return (
                    <button
                      key={`${month.key}-${day}`}
                      type="button"
                      onClick={() => setSelectedEventId(dayEvents[0].id)}
                      title={dayEvents.map((e) => e.title).join(' & ')}
                      className={`relative h-9 w-full rounded-full flex items-center justify-center text-xs sm:text-sm font-bold tabular-nums transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973A] ${
                        isSelected
                          ? 'bg-[#5E121D] text-[#FCE7A8] shadow-md scale-105'
                          : isWeddingDay
                          ? 'bg-[#C9973A] text-white hover:brightness-105'
                          : 'bg-[#F3DFB4] text-[#5E121D] border border-[#C9973A]/60 hover:bg-[#EAD098]'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Selected Event Quick Card + Save to Calendar */}
        <div className="mt-6 rounded-2xl border border-[#C9973A]/55 bg-[#FFFDF8] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5 text-left">
            <div className="flex flex-wrap items-center gap-2">
              {events
                .filter(
                  (e) =>
                    e.calendarMonth === selectedEvent.calendarMonth &&
                    e.calendarDay === selectedEvent.calendarDay
                )
                .map((ev) => (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => setSelectedEventId(ev.id)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                      ev.id === selectedEvent.id
                        ? 'bg-[#5E121D] text-[#FFF8E7]'
                        : 'bg-[#F4E8D1] text-[#5E121D] hover:bg-[#EAD6B0]'
                    }`}
                  >
                    {ev.title}
                  </button>
                ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-sm text-[#3C1814]">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <CalendarIcon className="w-4 h-4 text-[#9E6F1E]" />
                {selectedEvent.date}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#8C6219]">
                <Clock className="w-4 h-4" />
                {selectedEvent.time}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#5D332B] flex items-start gap-1.5">
              <MapPin className="w-4 h-4 text-[#9E6F1E] shrink-0 mt-0.5" />
              <span>{selectedEvent.venue}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => downloadEventIcs(selectedEvent)}
            className="shrink-0 min-h-[44px] px-5 py-2.5 rounded-full bg-[#5E121D] hover:bg-[#741926] text-[#FFF8E7] text-xs font-display tracking-wider uppercase inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <Download className="w-4 h-4 text-[#E7C675]" />
            <span>{calendar.addToCalendar}</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
};
