import React, { useEffect } from 'react';
import {
  Star,
  Volume2,
  RotateCcw,
  Home,
  Sparkles,
  Award,
  Gamepad2,
} from 'lucide-react';
import { ANIMALS, AnimalId, ASSETS } from '../data/animalsData';
import { audioEngine } from '../utils/audioEngine';

interface SummaryEndScreenProps {
  stars: number;
  discoveredCount: number;
  onPlayAgain: () => void;
  onBackHome: () => void;
  onOpenGames: () => void;
  onSelectAnimal: (id: AnimalId) => void;
}

const CELEBRATION_HEADLINE =
  'Wah, hebat! Kamu sudah berhasil menjelajahi desa dan mengenal enam hewan!';

export const SummaryEndScreen: React.FC<SummaryEndScreenProps> = ({
  stars,
  discoveredCount,
  onPlayAgain,
  onBackHome,
  onOpenGames,
  onSelectAnimal,
}) => {
  useEffect(() => {
    audioEngine.playApplauseAndPraise(CELEBRATION_HEADLINE);
  }, []);

  return (
    <div className="min-h-[calc(100vh-76px)] bg-gradient-to-b from-sky-200 via-yellow-50 to-emerald-200 py-6 px-3 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-7">
        {/* Grand Finale Banner with All 6 Real Animals Together */}
        <section className="relative rounded-3xl overflow-hidden border-4 border-amber-800 shadow-2xl bg-emerald-900">
          <img
            src={ASSETS.desaPanorama}
            alt="Panorama desa asri"
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/80 via-emerald-900/70 to-emerald-950/90" />

          <div className="relative z-10 p-5 sm:p-8 text-center space-y-5">
            {/* Animated Golden Stars */}
            <div className="flex items-center justify-center gap-2 sm:gap-3">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className="w-9 h-9 sm:w-12 sm:h-12 fill-yellow-400 text-yellow-200 animate-star-pop"
                  style={{ animationDelay: `${i * 0.08}s` }}
                />
              ))}
            </div>

            <div className="inline-flex items-center gap-2 bg-yellow-300 text-slate-950 font-black text-base sm:text-lg px-5 py-2 rounded-full border-2 border-amber-800 shadow">
              <Award className="w-6 h-6 text-orange-700" />
              <span>
                KOLEKSI BINTANGMU: {stars} BINTANG • {discoveredCount}/6 HEWAN DITEMUKAN
              </span>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-4xl mx-auto">
              <img
                src={ASSETS.pemandu}
                alt="Rani, pemandu anak"
                className="w-24 h-24 rounded-full object-cover object-top border-4 border-yellow-300 shadow-lg shrink-0"
              />
              <h1 className="font-display font-bold text-2xl sm:text-4xl lg:text-5xl text-white drop-shadow-[0_3px_0_rgba(0,0,0,0.6)] leading-tight">
                “{CELEBRATION_HEADLINE}”
              </h1>
            </div>

            <button
              type="button"
              onClick={() => audioEngine.playApplauseAndPraise(CELEBRATION_HEADLINE)}
              className="btn-tactile inline-flex items-center gap-2.5 bg-orange-500 hover:bg-orange-400 text-white font-extrabold text-lg sm:text-xl px-6 py-3.5 rounded-2xl border-b-4 border-orange-900 shadow-lg"
            >
              <Volume2 className="w-6 h-6" />
              <span>DENGARKAN UCAPAN SELAMAT & TEPUK TANGAN</span>
            </button>

            {/* All 6 Real Animals Together */}
            <div className="pt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
              {ANIMALS.map((animal) => (
                <button
                  key={animal.id}
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    onSelectAnimal(animal.id);
                  }}
                  className="btn-tactile bg-white rounded-3xl p-2.5 border-4 border-yellow-300 border-b-6 border-b-amber-700 shadow-xl flex flex-col items-center"
                >
                  <div className="w-full aspect-square rounded-2xl overflow-hidden bg-slate-100">
                    <img
                      src={animal.photo}
                      alt={`Foto asli ${animal.name}`}
                      className={`w-full h-full object-cover ${animal.idleAnimClass}`}
                    />
                  </div>
                  <span
                    className={`mt-2 w-full py-1 rounded-xl font-display font-bold text-lg text-white ${animal.badgeBg}`}
                  >
                    {animal.name}
                  </span>
                </button>
              ))}
            </div>

            {/* Action Buttons: MAIN LAGI & KEMBALI KE BERANDA */}
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onPlayAgain();
                }}
                className="btn-tactile flex items-center gap-3 bg-gradient-to-b from-lime-400 to-emerald-600 hover:from-lime-300 hover:to-emerald-500 text-slate-950 font-display font-bold text-2xl px-8 py-4 rounded-3xl border-4 border-white border-b-8 border-b-emerald-950 shadow-xl"
              >
                <RotateCcw className="w-7 h-7" />
                <span>MAIN LAGI</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onOpenGames();
                }}
                className="btn-tactile flex items-center gap-3 bg-purple-600 hover:bg-purple-500 text-white font-display font-bold text-xl sm:text-2xl px-7 py-4 rounded-3xl border-4 border-purple-200 border-b-8 border-b-purple-950 shadow-xl"
              >
                <Gamepad2 className="w-7 h-7" />
                <span>MAIN KUIS LAGI</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onBackHome();
                }}
                className="btn-tactile flex items-center gap-3 bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-display font-bold text-2xl px-8 py-4 rounded-3xl border-4 border-white border-b-8 border-b-amber-800 shadow-xl"
              >
                <Home className="w-7 h-7" />
                <span>KEMBALI KE BERANDA</span>
              </button>
            </div>
          </div>
        </section>

        {/* Complete Educational Summary of All 6 Village Animals */}
        <section aria-label="Ringkasan materi enam hewan di desa" className="space-y-4">
          <div className="bg-white border-4 border-emerald-800 rounded-3xl p-4 sm:p-5 shadow-md flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-orange-500 shrink-0" />
              <div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-emerald-950">
                  📚 RINGKASAN MENGENAL 6 HEWAN DI DESA
                </h2>
                <p className="text-sm sm:text-base font-bold text-slate-700">
                  Tekan tombol suara pada kartu hewan untuk mendengarkan rangkuman materinya!
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ANIMALS.map((animal) => {
              const summarySpeech = `${animal.name}. Bagian tubuhnya: ${animal.bodyPartsListText} Makanannya: ${animal.food.title}. Tempat hidupnya: ${animal.habitat.title}. Cara bergeraknya: ${animal.movement.title}.`;

              return (
                <article
                  key={animal.id}
                  className="bg-white border-4 border-amber-700 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between"
                >
                  {/* Top Photo & Name */}
                  <div>
                    <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden border-b-4 border-amber-600">
                      <img
                        src={animal.photo}
                        alt={`Foto asli ${animal.name}`}
                        className="w-full h-full object-cover"
                      />
                      <span
                        className={`absolute bottom-3 left-3 px-4 py-1.5 rounded-2xl font-display font-bold text-2xl text-white shadow-lg ${animal.badgeBg}`}
                      >
                        {animal.name}
                      </span>
                      <span className="absolute top-3 right-3 bg-white/95 text-slate-900 text-xs font-black px-3 py-1 rounded-full shadow">
                        📍 {animal.locationShort}
                      </span>
                    </div>

                    {/* Structured Summary Rows */}
                    <div className="p-4 sm:p-5 space-y-3 text-base">
                      <div className="bg-purple-50 border-2 border-purple-200 rounded-2xl p-3">
                        <span className="block text-xs font-black text-purple-800 uppercase">
                          👆 Bagian Tubuh:
                        </span>
                        <p className="font-bold text-slate-900 mt-0.5">
                          {animal.bodyPartsListText}
                        </p>
                      </div>

                      <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-3">
                        <span className="block text-xs font-black text-emerald-800 uppercase">
                          🍽️ Makanan:
                        </span>
                        <p className="font-bold text-slate-900 mt-0.5">
                          {animal.food.title}
                        </p>
                      </div>

                      <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-3">
                        <span className="block text-xs font-black text-sky-800 uppercase">
                          🏡 Tempat Hidup:
                        </span>
                        <p className="font-bold text-slate-900 mt-0.5">
                          {animal.habitat.title}
                        </p>
                      </div>

                      <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-3">
                        <span className="block text-xs font-black text-rose-800 uppercase">
                          🐾 Cara Bergerak:
                        </span>
                        <p className="font-bold text-slate-900 mt-0.5">
                          {animal.movement.title}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Voice Replay Button */}
                  <div className="px-4 sm:px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playClick();
                        audioEngine.speak(summarySpeech);
                      }}
                      className="btn-tactile w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-base sm:text-lg py-3 px-4 rounded-2xl border-b-4 border-orange-800 shadow"
                    >
                      <Volume2 className="w-5 h-5" />
                      <span>DENGARKAN RINGKASAN {animal.name}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Bottom Repeat / Home Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pb-6">
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onPlayAgain();
            }}
            className="btn-tactile flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-2xl px-8 py-4 rounded-3xl border-b-6 border-emerald-950 shadow-xl"
          >
            <RotateCcw className="w-7 h-7" />
            <span>MAIN LAGI</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onBackHome();
            }}
            className="btn-tactile flex items-center gap-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-display font-bold text-2xl px-8 py-4 rounded-3xl border-b-6 border-amber-800 shadow-xl"
          >
            <Home className="w-7 h-7" />
            <span>KEMBALI KE BERANDA</span>
          </button>
        </div>
      </div>
    </div>
  );
};
