import React from 'react';
import {
  CheckCircle2,
  Sparkles,
  Gamepad2,
  Award,
  MapPin,
  ArrowLeft,
} from 'lucide-react';
import { ANIMALS, AnimalId, ASSETS } from '../data/animalsData';
import { GuideBanner } from './GuideBanner';
import { audioEngine } from '../utils/audioEngine';

interface VillageMapScreenProps {
  discoveredIds: AnimalId[];
  onSelectAnimal: (id: AnimalId) => void;
  onGoHome: () => void;
  onGoGames: () => void;
  onGoSummary: () => void;
}

export const VillageMapScreen: React.FC<VillageMapScreenProps> = ({
  discoveredIds,
  onSelectAnimal,
  onGoHome,
  onGoGames,
  onGoSummary,
}) => {
  const discoveredCount = discoveredIds.length;
  const allFound = discoveredCount === ANIMALS.length;

  const guideMessage = allFound
    ? 'Wah, luar biasa! Kamu sudah menemukan keenam hewan di desa! Sekarang kamu bisa bermain 5 Permainan Seru atau menekan tombol Selesai untuk melihat ringkasan akhir!'
    : `Ayo tekan salah satu lokasi di Peta Desa! Kita sudah menemukan ${discoveredCount} dari 6 hewan. Di mana ya tempat tinggal Kucing, Ikan, Sapi, Ayam, Burung, dan Kelinci?`;

  const handleChoose = (id: AnimalId) => {
    audioEngine.playClick();
    onSelectAnimal(id);
  };

  return (
    <div className="min-h-[calc(100vh-76px)] bg-gradient-to-b from-sky-200 via-emerald-100 to-green-200 py-5 px-3 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-5">
        {/* Top Title + Progress Bar */}
        <div className="bg-white/95 border-4 border-emerald-800 rounded-3xl p-4 sm:p-5 shadow-lg flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onGoHome();
              }}
              className="btn-tactile flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-base sm:text-lg px-4 py-3 rounded-2xl border-b-4 border-amber-700 shadow"
            >
              <ArrowLeft className="w-6 h-6" />
              <span>KEMBALI</span>
            </button>
            <div>
              <h1 className="font-display text-2xl sm:text-4xl font-bold text-emerald-950">
                🗺️ PETA PETUALANGAN DESA
              </h1>
              <p className="text-sm sm:text-base font-bold text-slate-700">
                Tekan tombol lokasi bergambar untuk menemukan hewan asli di desa!
              </p>
            </div>
          </div>

          {/* Discovery Progress Pills */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-emerald-100 border-2 border-emerald-700 px-4 py-2.5 rounded-2xl flex items-center gap-3">
              <span className="font-extrabold text-emerald-950 text-base sm:text-lg">
                Hewan Ditemukan: {discoveredCount} / 6
              </span>
              <div className="flex items-center gap-1.5">
                {ANIMALS.map((a) => {
                  const done = discoveredIds.includes(a.id);
                  return (
                    <span
                      key={a.id}
                      title={a.name}
                      className={`w-4 h-4 rounded-full border-2 ${
                        done
                          ? 'bg-yellow-400 border-amber-700 scale-110'
                          : 'bg-white border-slate-400'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Child Guide Banner */}
        <GuideBanner message={guideMessage} compact />

        {/* Celebration Banner when all 6 animals are found */}
        {allFound && (
          <div className="bg-gradient-to-r from-yellow-300 via-amber-300 to-orange-300 border-4 border-amber-800 rounded-3xl p-5 shadow-xl flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Sparkles className="w-10 h-10 text-orange-700 shrink-0 animate-bounce" />
              <div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-950">
                  Hebat! Keenam Hewan Desa Sudah Ditemukan! 🎉
                </h2>
                <p className="text-base sm:text-lg font-extrabold text-amber-950">
                  Yuk uji pemahamanmu di Permainan Interaktif atau lihat Ringkasan Akhir!
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onGoGames();
                }}
                className="btn-tactile flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-lg px-6 py-3.5 rounded-2xl border-b-4 border-purple-900 shadow-lg"
              >
                <Gamepad2 className="w-6 h-6" />
                <span>MAIN 5 PERMAINAN</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onGoSummary();
                }}
                className="btn-tactile flex items-center gap-2 bg-emerald-700 hover:bg-emerald-600 text-white font-extrabold text-lg px-6 py-3.5 rounded-2xl border-b-4 border-emerald-950 shadow-lg"
              >
                <Award className="w-6 h-6 text-yellow-300" />
                <span>HALAMAN AKHIR (SELESAI)</span>
              </button>
            </div>
          </div>
        )}

        {/* Interactive Panoramic Indonesian Village Map */}
        <section
          aria-label="Peta interaktif enam lokasi desa"
          className="relative w-full rounded-3xl overflow-hidden border-4 border-amber-900 shadow-2xl bg-emerald-900"
        >
          {/* Aspect wrapper for panoramic map */}
          <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] min-h-[340px]">
            <img
              src={ASSETS.desaPanorama}
              alt="Peta Desa Indonesia dengan rumah, sawah, kolam ikan, kandang sapi, kandang ayam, pohon besar, dan kebun bunga"
              className="w-full h-full object-cover"
            />

            {/* Subtle sky clouds overlay */}
            <div className="pointer-events-none absolute inset-x-0 top-2 h-20 overflow-hidden opacity-75">
              <div className="animate-cloud-slow absolute top-1 left-[12%] bg-white/85 rounded-full w-28 h-8 shadow" />
              <div className="animate-cloud-medium absolute top-3 right-[18%] bg-white/85 rounded-full w-36 h-9 shadow" />
            </div>

            {/* Interactive Picture Hotspot Buttons on the Panorama (Hidden on very narrow screens where cards below are even bigger, visible from sm upward AND clickable!) */}
            <div className="hidden sm:block absolute inset-0">
              {ANIMALS.map((animal) => {
                const isFound = discoveredIds.includes(animal.id);
                return (
                  <button
                    key={animal.id}
                    type="button"
                    onClick={() => handleChoose(animal.id)}
                    style={{
                      left: `${animal.mapPosition.x}%`,
                      top: `${animal.mapPosition.y}%`,
                    }}
                    className="btn-tactile -translate-x-1/2 -translate-y-1/2 absolute group z-10 hover:z-30 focus:z-30 flex items-center gap-2.5 bg-white/95 hover:bg-yellow-50 p-2 pr-4 rounded-full border-4 border-yellow-300 border-b-6 border-b-amber-800 shadow-[0_8px_20px_rgba(0,0,0,0.45)]"
                  >
                    <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden border-3 border-emerald-700 shrink-0 bg-emerald-50">
                      <img
                        src={animal.photo}
                        alt={animal.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                      />
                    </div>
                    <div className="text-left leading-tight">
                      <span className="block text-xs font-black text-slate-600 uppercase">
                        📍 {animal.locationShort}
                      </span>
                      <span
                        className={`inline-block mt-0.5 px-2.5 py-0.5 rounded-lg font-display font-bold text-base md:text-lg text-white ${animal.badgeBg}`}
                      >
                        {animal.name}
                      </span>
                    </div>
                    {isFound ? (
                      <CheckCircle2 className="w-7 h-7 text-emerald-600 fill-emerald-100 shrink-0" />
                    ) : (
                      <span className="w-4 h-4 rounded-full bg-orange-500 animate-ping shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Accessible Large Location Picture Buttons Grid (Super easy to press on tablet, laptop & assistive devices!) */}
        <section aria-label="Pilihan tombol besar enam lokasi desa">
          <div className="flex items-center justify-between mb-3 px-1">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-emerald-950 flex items-center gap-2">
              <MapPin className="w-7 h-7 text-red-600" />
              <span>PILIH LOKASI PENEMUAN HEWAN DI DESA:</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {ANIMALS.map((animal, idx) => {
              const isFound = discoveredIds.includes(animal.id);
              return (
                <button
                  key={animal.id}
                  type="button"
                  onClick={() => handleChoose(animal.id)}
                  className={`btn-tactile text-left bg-white rounded-3xl p-4 border-4 ${
                    isFound
                      ? 'border-emerald-600 border-b-8 border-b-emerald-800'
                      : 'border-amber-400 border-b-8 border-b-amber-700'
                  } shadow-xl flex items-center gap-4 group`}
                >
                  {/* Large Real Animal Photo */}
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-3 border-slate-200 shrink-0 bg-slate-100">
                    <img
                      src={animal.photo}
                      alt={`Foto asli ${animal.name} di ${animal.locationName}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-1.5 left-1.5 bg-slate-950/80 text-white text-xs font-black w-7 h-7 rounded-full flex items-center justify-center">
                      {idx + 1}
                    </span>
                  </div>

                  {/* Location & Animal Info */}
                  <div className="flex-1 min-w-0">
                    <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-black text-amber-900 bg-amber-100 px-3 py-1 rounded-full">
                      📍 {animal.locationName}
                    </span>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-950 mt-1.5">
                      {animal.name}
                    </h3>
                    <div className="mt-2 flex items-center gap-2">
                      {isFound ? (
                        <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-xl">
                          <CheckCircle2 className="w-5 h-5" />
                          Sudah Ditemukan
                        </span>
                      ) : (
                        <span
                          className={`inline-flex items-center gap-1.5 text-sm font-extrabold text-white px-3.5 py-1 rounded-xl ${animal.badgeBg}`}
                        >
                          Klik untuk Kenalan!
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
