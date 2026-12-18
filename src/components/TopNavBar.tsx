import React from 'react';
import {
  Home,
  Map,
  Gamepad2,
  Award,
  Volume2,
  VolumeX,
  Star,
} from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

export type ScreenName = 'home' | 'map' | 'animal' | 'games' | 'summary';

interface TopNavBarProps {
  currentScreen: ScreenName;
  onNavigate: (screen: ScreenName) => void;
  soundOn: boolean;
  onToggleSound: () => void;
  stars: number;
  discoveredCount: number;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  currentScreen,
  onNavigate,
  soundOn,
  onToggleSound,
  stars,
  discoveredCount,
}) => {
  const handleNav = (screen: ScreenName) => {
    audioEngine.playClick();
    onNavigate(screen);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-gradient-to-r from-emerald-700 via-green-700 to-teal-700 border-b-4 border-emerald-950 shadow-lg px-3 py-2.5 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
        {/* Left Navigation Buttons */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`btn-tactile flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl font-extrabold text-base sm:text-lg border-b-4 shadow-md ${
              currentScreen === 'home'
                ? 'bg-yellow-300 text-slate-950 border-yellow-600 ring-4 ring-white/70'
                : 'bg-yellow-400 hover:bg-yellow-300 text-slate-950 border-yellow-600'
            }`}
          >
            <Home className="w-6 h-6 shrink-0" />
            <span>BERANDA</span>
          </button>

          <button
            type="button"
            onClick={() => handleNav('map')}
            className={`btn-tactile flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl font-extrabold text-base sm:text-lg border-b-4 shadow-md ${
              currentScreen === 'map' || currentScreen === 'animal'
                ? 'bg-sky-400 text-slate-950 border-sky-700 ring-4 ring-white/70'
                : 'bg-sky-500 hover:bg-sky-400 text-white border-sky-800'
            }`}
          >
            <Map className="w-6 h-6 shrink-0" />
            <span>PETA DESA</span>
            <span className="ml-1 px-2.5 py-0.5 text-sm rounded-full bg-white text-slate-900 font-black">
              {discoveredCount}/6
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNav('games')}
            className={`btn-tactile flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl font-extrabold text-base sm:text-lg border-b-4 shadow-md ${
              currentScreen === 'games'
                ? 'bg-purple-400 text-slate-950 border-purple-700 ring-4 ring-white/70'
                : 'bg-purple-600 hover:bg-purple-500 text-white border-purple-900'
            }`}
          >
            <Gamepad2 className="w-6 h-6 shrink-0" />
            <span>PERMAINAN</span>
          </button>

          <button
            type="button"
            onClick={() => handleNav('summary')}
            className={`btn-tactile flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl font-extrabold text-base sm:text-lg border-b-4 shadow-md ${
              currentScreen === 'summary'
                ? 'bg-orange-400 text-slate-950 border-orange-700 ring-4 ring-white/70'
                : discoveredCount === 6
                ? 'bg-orange-500 hover:bg-orange-400 text-white border-orange-800 animate-pulse'
                : 'bg-amber-600 hover:bg-amber-500 text-white border-amber-900'
            }`}
          >
            <Award className="w-6 h-6 shrink-0" />
            <span>SELESAI</span>
          </button>
        </div>

        {/* Right: Star Collection & Sound Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div
            className="flex items-center gap-2 bg-amber-950/90 text-yellow-300 border-2 border-yellow-400 px-4 py-2.5 rounded-2xl shadow-inner"
            aria-label={`Koleksi bintang pemain: ${stars} bintang`}
          >
            <Star className="w-7 h-7 fill-yellow-400 text-yellow-300 shrink-0" />
            <span className="font-display font-bold text-xl sm:text-2xl text-white">
              {stars}
            </span>
            <span className="hidden md:inline text-sm font-extrabold text-yellow-200 uppercase tracking-wide">
              Bintang
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundOn}
            className={`btn-tactile flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl font-extrabold text-base sm:text-lg border-b-4 shadow-md ${
              soundOn
                ? 'bg-lime-400 hover:bg-lime-300 text-slate-950 border-lime-700'
                : 'bg-red-500 hover:bg-red-400 text-white border-red-800'
            }`}
          >
            {soundOn ? (
              <>
                <Volume2 className="w-6 h-6 shrink-0" />
                <span>SUARA ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-6 h-6 shrink-0" />
                <span>SUARA OFF</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
