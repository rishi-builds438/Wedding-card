import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Language, WEDDING_CONTENT } from './data/weddingContent';
import { MusicPlayer } from './components/MusicPlayer';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { IntroSection } from './components/IntroSection';
import { InvitationSection } from './components/InvitationSection';
import { StackedEventsDeck } from './components/StackedEventsDeck';
import { OurStorySection } from './components/OurStorySection';
import { FamilyGallerySection } from './components/FamilyGallerySection';
import { WeddingCalendarSection } from './components/WeddingCalendarSection';
import { BlessingsSection } from './components/BlessingsSection';
import { HashtagSection } from './components/HashtagSection';
import { CountdownSection } from './components/CountdownSection';
import { WeddingDetailsSection } from './components/WeddingDetailsSection';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasAttemptedFirstPlay = useRef(false);
  const copy = WEDDING_CONTENT[language];

  useEffect(() => {
    document.documentElement.lang = language === 'hi' ? 'hi' : 'en';
  }, [language]);

  const startPlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          hasAttemptedFirstPlay.current = true;
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, []);

  // Start extracted music on first user tap/click anywhere without restarting on scroll
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (hasAttemptedFirstPlay.current) return;
      const audio = audioRef.current;
      if (audio && audio.paused) {
        startPlayback();
      }
      hasAttemptedFirstPlay.current = true;
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { once: true });
    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
    };
  }, [startPlayback]);

  const handleTogglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    hasAttemptedFirstPlay.current = true;
    if (audio.paused) {
      startPlayback();
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [startPlayback]);

  const handleEnterInvitation = useCallback(() => {
    startPlayback();
    const invitationEl = document.getElementById('invitation');
    if (invitationEl) {
      invitationEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [startPlayback]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip selection:bg-[#C9973A]/30 selection:text-[#3C1814]">
        {/* Persistent HTML5 Audio from user-provided wedding song */}
        <audio
          ref={audioRef}
          loop
          preload="auto"
          playsInline
          onEnded={() => setIsPlaying(false)}
        >
          <source src="/audio/wedding-theme.m4a?v=2" type="audio/mp4" />
          <source src="/audio/wedding-theme.mp3?v=2" type="audio/mpeg" />
        </audio>

        {/* Top-Right Language Switcher matching reference video (EN | हि) */}
        <div className="fixed top-3 right-3 sm:top-5 sm:right-6 z-40">
          <LanguageSwitcher language={language} onChange={setLanguage} />
        </div>

        {/* Bottom-Left Minimal Play/Pause Control matching reference video */}
        <div className="fixed bottom-3 left-3 sm:bottom-6 sm:left-6 z-40">
          <MusicPlayer
            isPlaying={isPlaying}
            onTogglePlay={handleTogglePlay}
            playLabel={copy.controls.musicPlayLabel}
            pauseLabel={copy.controls.musicPauseLabel}
          />
        </div>

        <main>
          <IntroSection copy={copy} onEnterInvitation={handleEnterInvitation} />
          <InvitationSection copy={copy} />
          <StackedEventsDeck events={copy.events} />
          <OurStorySection copy={copy} />
          <FamilyGallerySection copy={copy} language={language} />
          <WeddingCalendarSection copy={copy} />
          <BlessingsSection copy={copy} />
          <HashtagSection copy={copy} />
          <CountdownSection copy={copy} />
        </main>

        <WeddingDetailsSection copy={copy} />
      </div>
    </MotionConfig>
  );
}
