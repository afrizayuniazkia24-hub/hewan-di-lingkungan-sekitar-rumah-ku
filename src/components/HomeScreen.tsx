import React from 'react';
import {
  Play,
  BookOpen,
  Volume2,
  VolumeX,
  Gamepad2,
  Sparkles,
  Star,
} from 'lucide-react';
import { ANIMALS, AnimalId, ASSETS } from '../data/animalsData';
import { audioEngine } from '../utils/audioEngine';

interface HomeScreenProps {
  soundOn: boolean;
  onToggleSound: () => void;
  onStartAdventure: () => void;
  onOpenInstructions: () => void;
  onOpenGames: () => void;
  onSelectAnimalDirect: (id: AnimalId) => void;
  stars: number;
  discoveredCount: number;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  soundOn,
  onToggleSound,
  onStartAdventure,
  onOpenInstructions,
  onOpenGames,
  onSelectAnimalDirect,
  stars,
  discoveredCount,
}) => {
  const welcomeSpeech =
    'Selamat datang di petualangan mengenal enam hewan di desa! Halo teman-teman, namaku Rani! Ayo kita berkeliling desa yang hijau dan asri untuk mengenal Kucing, Ikan, Sapi, Ayam, Burung, dan Kelinci dengan foto hewan asli! Tekan tombol Mulai Petualangan ya!';

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-sky-400 via-sky-200 to-emerald-200 flex flex-col justify-between">
      {/* Animated White Clouds on Blue Village Sky */}
      <div className="pointer-events-none select-none absolute inset-x-0 top-3 overflow-hidden h-36 z-0 opacity-90">
        <div className="animate-cloud-slow absolute top-2 left-[6%] bg-white/95 rounded-full w-36 h-12 shadow-md before:content-[''] before:absolute before:-top-5 before:left-6 before:w-16 before:h-14 before:bg-white/95 before:rounded-full after:content-[''] after:absolute after:-top-3 after:right-6 after:w-12 after:h-10 after:bg-white/95 after:rounded-full" />
        <div className="animate-cloud-medium absolute top-8 right-[10%] bg-white/90 rounded-full w-44 h-14 shadow-md before:content-[''] before:absolute before:-top-6 before:left-8 before:w-20 before:h-16 before:bg-white/90 before:rounded-full after:content-[''] after:absolute after:-top-4 after:right-8 after:w-14 after:h-12 after:bg-white/90 after:rounded-full" />
      </div>

      {/* Main Content Container */}
      <main className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-5 pb-10 flex-1 flex flex-col gap-6">
        {/* Top Badge Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 bg-amber-900 text-yellow-200 border-2 border-yellow-300 px-4 py-2 rounded-2xl shadow-md font-extrabold text-sm sm:text-base">
            <span>🏡 Game Edukasi IPAS Fase B • Kelas III SDLB</span>
          </div>

          <div className="flex items-center gap-3">
            {stars > 0 && (
              <div className="inline-flex items-center gap-2 bg-amber-950 text-yellow-300 border-2 border-yellow-400 px-4 py-2 rounded-2xl font-black text-lg shadow">
                <Star className="w-6 h-6 fill-yellow-400 text-yellow-300" />
                <span>{stars} Bintang</span>
              </div>
            )}
            {discoveredCount > 0 && (
              <div className="inline-flex items-center gap-2 bg-emerald-800 text-white border-2 border-emerald-300 px-4 py-2 rounded-2xl font-black text-base shadow">
                <span>Ditemukan: {discoveredCount}/6 Hewan</span>
              </div>
            )}
          </div>
        </div>

        {/* Hero Title Banner */}
        <section className="relative rounded-3xl overflow-hidden border-4 border-amber-900 shadow-2xl bg-emerald-900">
          {/* Village Panorama Background */}
          <img
            src={ASSETS.desaPanorama}
            alt="Pemandangan pedesaan Indonesia yang hijau dan indah"
            className="absolute inset-0 w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/70 via-emerald-900/55 to-emerald-950/85" />

          <div className="relative z-10 px-4 sm:px-8 py-7 sm:py-9 text-center flex flex-col items-center">
            <span className="inline-flex items-center gap-2 bg-yellow-400 text-slate-950 font-black text-sm sm:text-base px-4 py-1.5 rounded-full border-2 border-amber-900 shadow mb-3">
              <Sparkles className="w-5 h-5 text-orange-600" />
              <span>PETUALANGAN DESA ASRI INDONESIA • FOTO HEWAN ASLI</span>
            </span>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white drop-shadow-[0_4px_0_rgba(0,0,0,0.6)] tracking-wide max-w-4xl leading-tight">
              AYO BERPETUALANG MENGENAL HEWAN!
            </h1>

            <p className="mt-3 text-lg sm:text-2xl font-bold text-yellow-200 max-w-3xl drop-shadow">
              Jelajahi rumah, kolam ikan, sawah, kandang, pohon besar, dan kebun bunga bersama Rani untuk mengenal 6 hewan di sekitar kita!
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 w-full">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  audioEngine.speak(
                    'Ayo kita mulai petualangan di Peta Desa! Pilih lokasi untuk menemukan hewan!'
                  );
                  onStartAdventure();
                }}
                className="btn-tactile flex items-center justify-center gap-3 bg-gradient-to-b from-lime-400 to-emerald-600 hover:from-lime-300 hover:to-emerald-500 text-slate-950 font-display font-bold text-2xl sm:text-3xl px-8 sm:px-10 py-4 sm:py-5 rounded-3xl border-4 border-white border-b-8 border-b-emerald-950 shadow-2xl min-w-[280px]"
              >
                <Play className="w-9 h-9 fill-slate-950 shrink-0" />
                <span>MULAI PETUALANGAN</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onOpenInstructions();
                }}
                className="btn-tactile flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-400 text-white font-display font-bold text-xl sm:text-2xl px-7 py-4 sm:py-5 rounded-3xl border-4 border-orange-200 border-b-8 border-b-orange-900 shadow-xl"
              >
                <BookOpen className="w-7 h-7 shrink-0" />
                <span>PETUNJUK PERMAINAN</span>
              </button>

              <button
                type="button"
                onClick={onToggleSound}
                aria-pressed={soundOn}
                className={`btn-tactile flex items-center justify-center gap-3 font-display font-bold text-xl sm:text-2xl px-7 py-4 sm:py-5 rounded-3xl border-4 border-b-8 shadow-xl ${
                  soundOn
                    ? 'bg-sky-400 hover:bg-sky-300 text-slate-950 border-sky-100 border-b-sky-800'
                    : 'bg-red-500 hover:bg-red-400 text-white border-red-200 border-b-red-900'
                }`}
              >
                {soundOn ? (
                  <>
                    <Volume2 className="w-7 h-7 shrink-0" />
                    <span>SUARA: ON</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-7 h-7 shrink-0" />
                    <span>SUARA: OFF</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* All 6 Real Animals Together Showcase in the Village */}
          <div className="relative z-10 bg-gradient-to-t from-emerald-950/95 via-emerald-900/80 to-transparent px-4 sm:px-8 pb-7 pt-3">
            <div className="text-center mb-4">
              <span className="inline-block bg-white/95 text-emerald-950 font-black text-sm sm:text-base px-4 py-1 rounded-full shadow">
                🐾 Keenam Sahabat Hewan Asli di Desa Kita (Klik foto untuk berkenalan!)
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
              {ANIMALS.map((animal) => (
                <button
                  key={animal.id}
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    onSelectAnimalDirect(animal.id);
                  }}
                  className="btn-tactile group bg-white rounded-3xl p-2.5 border-4 border-yellow-300 border-b-8 border-b-amber-700 shadow-xl flex flex-col items-center text-center focus:outline-none"
                >
                  <div className="w-full aspect-square rounded-2xl overflow-hidden border-2 border-slate-200 bg-emerald-50 relative">
                    <img
                      src={animal.photo}
                      alt={`Foto asli ${animal.name}`}
                      className={`w-full h-full object-cover ${animal.idleAnimClass} group-hover:scale-105 transition-transform duration-300`}
                    />
                  </div>
                  <span
                    className={`mt-2 w-full py-1.5 px-2 rounded-xl font-display font-bold text-lg sm:text-xl text-white ${animal.badgeBg} shadow-sm`}
                  >
                    {animal.name}
                  </span>
                  <span className="mt-1 text-xs sm:text-sm font-extrabold text-slate-700">
                    📍 {animal.locationShort}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Child Guide Greeting + Quick Game Arena Card */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
          <div className="lg:col-span-2 bg-amber-50 border-4 border-amber-800 rounded-3xl p-4 sm:p-5 shadow-lg flex flex-col sm:flex-row items-center gap-4">
            <img
              src={ASSETS.pemandu}
              alt="Rani, pemandu anak"
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover object-top border-4 border-emerald-600 shadow-md shrink-0"
            />
            <div className="flex-1 text-center sm:text-left">
              <p className="text-sm font-black text-emerald-800 uppercase tracking-wider">
                👋 Sapaan Pemandu Desa — Rani
              </p>
              <p className="text-lg sm:text-xl font-bold text-slate-900 mt-1 leading-snug">
                “Halo teman-teman! Yuk kita keliling desa yang sejuk untuk melihat foto asli Kucing, Ikan, Sapi, Ayam, Burung, dan Kelinci!”
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                audioEngine.speak(welcomeSpeech);
              }}
              className="btn-tactile shrink-0 flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-base sm:text-lg px-5 py-3.5 rounded-2xl border-b-4 border-amber-800 shadow"
            >
              <Volume2 className="w-6 h-6" />
              <span>DENGARKAN</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onOpenGames();
            }}
            className="btn-tactile bg-gradient-to-br from-purple-600 to-indigo-700 hover:from-purple-500 hover:to-indigo-600 text-white border-4 border-purple-300 border-b-8 border-b-indigo-950 rounded-3xl p-5 shadow-lg flex items-center justify-between gap-4 text-left"
          >
            <div>
              <span className="inline-block bg-yellow-300 text-slate-950 text-xs font-black px-2.5 py-0.5 rounded-full uppercase">
                5 Permainan Seru
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl mt-1">
                ARENA KUIS HEWAN
              </h2>
              <p className="text-sm sm:text-base font-bold text-purple-100 mt-0.5">
                Tebak Suara, Bagian Tubuh, Makanan, Tempat Hidup & Cara Bergerak!
              </p>
            </div>
            <div className="bg-white/20 p-3.5 rounded-2xl shrink-0">
              <Gamepad2 className="w-10 h-10 text-yellow-300" />
            </div>
          </button>
        </section>
      </main>

      {/* Colorful Village Grass & Flowers Decorative Footer */}
      <footer className="relative z-10 bg-gradient-to-r from-green-700 via-emerald-600 to-green-700 border-t-4 border-green-900 py-3 px-4 text-center text-white font-bold text-sm sm:text-base">
        <span>
          🌻🌼🌺 Lingkungan Desa Asri Indonesia • Pembelajaran Kontekstual IPAS Kelas III SDLB • Ramah Aksesibilitas 🌺🌼🌻
        </span>
      </footer>
    </div>
  );
};
