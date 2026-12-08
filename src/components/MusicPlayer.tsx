import React from 'react';
import { Play, Pause } from 'lucide-react';

interface MusicPlayerProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  playLabel: string;
  pauseLabel: string;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  isPlaying,
  onTogglePlay,
  playLabel,
  pauseLabel,
}) => {
  return (
    <button
      type="button"
      onClick={onTogglePlay}
      aria-label={isPlaying ? pauseLabel : playLabel}
      title={isPlaying ? pauseLabel : playLabel}
      className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#FAF3E3]/92 backdrop-blur-md border border-[#C9973A]/60 text-[#3C1814] flex items-center justify-center shadow-[0_6px_20px_rgba(30,12,8,0.28)] hover:bg-[#FFFDF7] active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C675]"
    >
      {isPlaying ? (
        <Pause className="w-4 h-4 fill-current" />
      ) : (
        <Play className="w-4 h-4 fill-current translate-x-[1px]" />
      )}
    </button>
  );
};
