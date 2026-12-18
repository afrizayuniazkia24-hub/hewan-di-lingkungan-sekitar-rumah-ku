import React from 'react';
import { Volume2 } from 'lucide-react';
import { ASSETS } from '../data/animalsData';
import { audioEngine } from '../utils/audioEngine';

interface GuideBannerProps {
  message: string;
  guideName?: string;
  compact?: boolean;
}

export const GuideBanner: React.FC<GuideBannerProps> = ({
  message,
  guideName = 'Rani — Pemandu Petualangan Desa',
  compact = false,
}) => {
  const handleListen = () => {
    audioEngine.playClick();
    audioEngine.speak(message);
  };

  return (
    <div
      className={`w-full bg-gradient-to-r from-amber-50 via-yellow-50 to-emerald-50 border-4 border-amber-700 rounded-3xl shadow-lg ${
        compact ? 'p-3.5 sm:p-4' : 'p-4 sm:p-5'
      } flex flex-col sm:flex-row items-center gap-4`}
    >
      {/* Real Portrait of Child Guide */}
      <div className="relative shrink-0">
        <div
          className={`${
            compact ? 'w-20 h-20 sm:w-24 sm:h-24' : 'w-24 h-24 sm:w-28 sm:h-28'
          } rounded-full overflow-hidden border-4 border-emerald-600 shadow-md bg-emerald-100`}
        >
          <img
            src={ASSETS.pemandu}
            alt="Rani, karakter anak pemandu desa"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 bg-emerald-700 text-white text-xs font-black px-3 py-0.5 rounded-full whitespace-nowrap shadow">
          PEMANDU
        </span>
      </div>

      {/* Speech Text */}
      <div className="flex-1 text-center sm:text-left">
        <p className="text-sm sm:text-base font-extrabold text-amber-900 uppercase tracking-wide mb-1">
          👋 {guideName}
        </p>
        <p className="text-lg sm:text-xl font-bold text-slate-900 leading-relaxed">
          “{message}”
        </p>
      </div>

      {/* Big Replay Voice Button */}
      <button
        type="button"
        onClick={handleListen}
        className="btn-tactile shrink-0 flex items-center gap-2.5 bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-base sm:text-lg px-5 py-3.5 rounded-2xl border-b-4 border-orange-800 shadow-md"
      >
        <Volume2 className="w-6 h-6 shrink-0" />
        <span>DENGARKAN SUARA</span>
      </button>
    </div>
  );
};
