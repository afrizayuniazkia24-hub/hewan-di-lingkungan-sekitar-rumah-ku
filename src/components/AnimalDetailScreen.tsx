import React, { useState, useEffect } from 'react';
import {
  Volume2,
  Hand,
  Utensils,
  Home,
  Footprints,
  ArrowLeft,
  ArrowRight,
  Map,
  CheckCircle2,
  Sparkles,
  Award,
  Play,
} from 'lucide-react';
import { ANIMALS, AnimalData, AnimalId, BodyPartItem } from '../data/animalsData';
import { GuideBanner } from './GuideBanner';
import { audioEngine } from '../utils/audioEngine';

type InfoTab = 'suara' | 'bagian-tubuh' | 'makanan' | 'tempat-hidup' | 'cara-bergerak';

interface AnimalDetailScreenProps {
  animal: AnimalData;
  discoveredCount: number;
  onSelectAnimal: (id: AnimalId) => void;
  onBackToMap: () => void;
  onGoGames: () => void;
  onGoSummary: () => void;
  onAwardDiscoveryStar: (key: string) => void;
}

export const AnimalDetailScreen: React.FC<AnimalDetailScreenProps> = ({
  animal,
  discoveredCount,
  onSelectAnimal,
  onBackToMap,
  onGoGames,
  onGoSummary,
  onAwardDiscoveryStar,
}) => {
  const [activeTab, setActiveTab] = useState<InfoTab>('bagian-tubuh');
  const [selectedPart, setSelectedPart] = useState<BodyPartItem>(animal.bodyParts[0]);
  const [clickedPartIds, setClickedPartIds] = useState<string[]>([]);
  const [isAnimatingMove, setIsAnimatingMove] = useState<boolean>(true);

  const currentIdx = ANIMALS.findIndex((a) => a.id === animal.id);
  const prevAnimal = ANIMALS[(currentIdx - 1 + ANIMALS.length) % ANIMALS.length];
  const nextAnimal = ANIMALS[(currentIdx + 1) % ANIMALS.length];

  // Reset state cleanly when switching animal
  useEffect(() => {
    setActiveTab('bagian-tubuh');
    setSelectedPart(animal.bodyParts[0]);
    setClickedPartIds([]);
    setIsAnimatingMove(true);
    audioEngine.speak(animal.guideIntro);
  }, [animal]);

  const handleSelectTab = (tab: InfoTab) => {
    audioEngine.playClick();
    setActiveTab(tab);

    if (tab === 'suara') {
      audioEngine.playAnimalAcoustic(animal.id);
      audioEngine.speak(animal.soundInfo.speechText, 950);
      onAwardDiscoveryStar(`${animal.id}-suara`);
    } else if (tab === 'bagian-tubuh') {
      audioEngine.speak(
        `Ayo tekan titik bagian tubuh pada foto ${animal.name.toLowerCase()} untuk mendengarkan namanya!`
      );
    } else if (tab === 'makanan') {
      audioEngine.speak(animal.food.speechText);
      onAwardDiscoveryStar(`${animal.id}-makanan`);
    } else if (tab === 'tempat-hidup') {
      audioEngine.speak(animal.habitat.speechText);
      onAwardDiscoveryStar(`${animal.id}-habitat`);
    } else if (tab === 'cara-bergerak') {
      setIsAnimatingMove(true);
      audioEngine.speak(animal.movement.speechText);
      onAwardDiscoveryStar(`${animal.id}-gerak`);
    }
  };

  const handlePressBodyPart = (part: BodyPartItem) => {
    audioEngine.playClick();
    setSelectedPart(part);
    if (!clickedPartIds.includes(part.id)) {
      setClickedPartIds((prev) => [...prev, part.id]);
    }
    onAwardDiscoveryStar(`${animal.id}-part-${part.id}`);
    audioEngine.speak(`${part.speechTitle} ${part.description}`);
  };

  const handlePlayAnimalSound = (variant?: 'petok' | 'kukuruyuk', customSpeech?: string) => {
    audioEngine.playClick();
    audioEngine.playAnimalAcoustic(animal.id, variant);
    audioEngine.speak(
      customSpeech || animal.soundInfo.speechText,
      animal.id === 'ikan' ? 650 : 1050
    );
  };

  return (
    <div className="min-h-[calc(100vh-76px)] bg-gradient-to-b from-sky-200 via-emerald-100 to-lime-100 py-5 px-3 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-5">
        {/* Top Header Card: Back Button + Large Animal Name + Prev/Next */}
        <div className="bg-white border-4 border-amber-900 rounded-3xl p-4 sm:p-5 shadow-xl flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onBackToMap();
              }}
              className="btn-tactile flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-white font-extrabold text-base sm:text-lg px-5 py-3 rounded-2xl border-b-4 border-sky-800 shadow"
            >
              <Map className="w-6 h-6" />
              <span>KEMBALI KE PETA DESA</span>
            </button>

            <div className="flex items-center gap-3">
              <span
                className={`px-5 py-2 rounded-2xl font-display font-bold text-3xl sm:text-5xl text-white shadow-md ${animal.badgeBg}`}
              >
                {animal.name}
              </span>
              <span className="bg-amber-100 border-2 border-amber-500 text-amber-950 font-extrabold text-sm sm:text-base px-3.5 py-1.5 rounded-xl">
                📍 {animal.locationName}
              </span>
            </div>
          </div>

          {/* Prev & Next Animal Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onSelectAnimal(prevAnimal.id);
              }}
              className="btn-tactile flex items-center gap-2 bg-amber-200 hover:bg-amber-300 text-slate-950 font-extrabold text-base px-4 py-3 rounded-2xl border-b-4 border-amber-600 shadow"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>{prevAnimal.name}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onSelectAnimal(nextAnimal.id);
              }}
              className="btn-tactile flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-base sm:text-lg px-5 py-3 rounded-2xl border-b-4 border-emerald-900 shadow"
            >
              <span>LANJUT: {nextAnimal.name}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Child Guide Greeting */}
        <GuideBanner message={animal.guideIntro} compact />

        {/* 5 Consistent Learning Tab Buttons (Huge, Color-Contrast, Easy to Click!) */}
        <nav
          aria-label="Menu pembelajaran hewan"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-3.5"
        >
          <button
            type="button"
            onClick={() => handleSelectTab('suara')}
            className={`btn-tactile flex flex-col sm:flex-row items-center justify-center gap-2.5 px-4 py-4 rounded-2xl font-display font-bold text-lg sm:text-xl border-4 border-b-8 shadow-lg ${
              activeTab === 'suara'
                ? 'bg-orange-500 text-white border-yellow-200 border-b-orange-900 ring-4 ring-orange-300'
                : 'bg-orange-400 hover:bg-orange-300 text-slate-950 border-orange-200 border-b-orange-700'
            }`}
          >
            <Volume2 className="w-7 h-7 shrink-0" />
            <span>DENGARKAN SUARA</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectTab('bagian-tubuh')}
            className={`btn-tactile flex flex-col sm:flex-row items-center justify-center gap-2.5 px-4 py-4 rounded-2xl font-display font-bold text-lg sm:text-xl border-4 border-b-8 shadow-lg ${
              activeTab === 'bagian-tubuh'
                ? 'bg-purple-600 text-white border-yellow-200 border-b-purple-950 ring-4 ring-purple-300'
                : 'bg-purple-500 hover:bg-purple-400 text-white border-purple-200 border-b-purple-800'
            }`}
          >
            <Hand className="w-7 h-7 shrink-0" />
            <span>BAGIAN TUBUH</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectTab('makanan')}
            className={`btn-tactile flex flex-col sm:flex-row items-center justify-center gap-2.5 px-4 py-4 rounded-2xl font-display font-bold text-lg sm:text-xl border-4 border-b-8 shadow-lg ${
              activeTab === 'makanan'
                ? 'bg-emerald-600 text-white border-yellow-200 border-b-emerald-950 ring-4 ring-emerald-300'
                : 'bg-emerald-500 hover:bg-emerald-400 text-white border-emerald-200 border-b-emerald-800'
            }`}
          >
            <Utensils className="w-7 h-7 shrink-0" />
            <span>MAKANAN</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectTab('tempat-hidup')}
            className={`btn-tactile flex flex-col sm:flex-row items-center justify-center gap-2.5 px-4 py-4 rounded-2xl font-display font-bold text-lg sm:text-xl border-4 border-b-8 shadow-lg ${
              activeTab === 'tempat-hidup'
                ? 'bg-sky-600 text-white border-yellow-200 border-b-sky-950 ring-4 ring-sky-300'
                : 'bg-sky-500 hover:bg-sky-400 text-white border-sky-200 border-b-sky-800'
            }`}
          >
            <Home className="w-7 h-7 shrink-0" />
            <span>TEMPAT HIDUP</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectTab('cara-bergerak')}
            className={`btn-tactile col-span-2 sm:col-span-1 flex flex-col sm:flex-row items-center justify-center gap-2.5 px-4 py-4 rounded-2xl font-display font-bold text-lg sm:text-xl border-4 border-b-8 shadow-lg ${
              activeTab === 'cara-bergerak'
                ? 'bg-red-600 text-white border-yellow-200 border-b-red-950 ring-4 ring-red-300'
                : 'bg-red-500 hover:bg-red-400 text-white border-red-200 border-b-red-800'
            }`}
          >
            <Footprints className="w-7 h-7 shrink-0" />
            <span>CARA BERGERAK</span>
          </button>
        </nav>

        {/* TAB 1: BAGIAN TUBUH INTERAKTIF (Direct Click on Animal Body Parts!) */}
        {activeTab === 'bagian-tubuh' && (
          <section className="bg-white border-4 border-purple-700 rounded-3xl p-4 sm:p-6 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b-2 border-purple-100">
              <div>
                <span className="inline-block bg-purple-100 text-purple-900 font-black text-xs sm:text-sm px-3 py-1 rounded-full uppercase">
                  👆 Fitur Interaktif Bagian Tubuh
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-950 mt-1">
                  Tekan Bagian Tubuh pada Foto {animal.name}!
                </h2>
              </div>
              <div className="bg-purple-50 border-2 border-purple-400 px-4 py-2 rounded-2xl font-extrabold text-purple-950 text-sm sm:text-base">
                Bagian Ditekan: {clickedPartIds.length} / {animal.bodyParts.length}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left 7 Cols: Large Real Animal Photo WITH Leader Lines & Pressable Hotspots */}
              <div className="lg:col-span-7 flex flex-col items-center">
                <div className="relative w-full max-w-[600px] rounded-3xl overflow-hidden border-4 border-amber-500 shadow-2xl bg-slate-900 select-none">
                  {/* Real Animal Photograph */}
                  <img
                    src={animal.photo}
                    alt={`Foto asli ${animal.name} lengkap dengan bagian tubuhnya`}
                    className="block w-full h-auto"
                  />

                  {/* SVG Leader Lines Layer ("garis penunjuk yang jelas, warna penanda yang kontras") */}
                  <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 w-full h-full z-10"
                  >
                    {animal.bodyParts.map((part) => {
                      const isSelected = selectedPart.id === part.id;
                      return (
                        <g key={`line-${part.id}`}>
                          {/* Dark outer casing line for maximum contrast against any fur/feather/water */}
                          <line
                            x1={part.x}
                            y1={part.y}
                            x2={part.labelX}
                            y2={part.labelY}
                            stroke={isSelected ? '#1e1b4b' : '#0f172a'}
                            strokeWidth={isSelected ? '1.35' : '0.85'}
                            strokeLinecap="round"
                          />
                          {/* Bright contrasting inner pointer line */}
                          <line
                            x1={part.x}
                            y1={part.y}
                            x2={part.labelX}
                            y2={part.labelY}
                            stroke={isSelected ? '#facc15' : '#ffffff'}
                            strokeWidth={isSelected ? '0.8' : '0.45'}
                            strokeDasharray={isSelected ? undefined : '1.4 0.9'}
                            strokeLinecap="round"
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {/* Clickable Hotspot Dots Directly on Animal's Body Parts */}
                  {animal.bodyParts.map((part) => {
                    const isSelected = selectedPart.id === part.id;
                    const isVisited = clickedPartIds.includes(part.id);
                    return (
                      <button
                        key={`dot-${part.id}`}
                        type="button"
                        aria-label={`Tekan bagian ${part.name} ${animal.name.toLowerCase()}`}
                        onClick={() => handlePressBodyPart(part)}
                        style={{
                          left: `${part.x}%`,
                          top: `${part.y}%`,
                        }}
                        className={`-translate-x-1/2 -translate-y-1/2 absolute z-20 rounded-full flex items-center justify-center transition-transform ${
                          isSelected
                            ? 'w-9 h-9 sm:w-11 sm:h-11 bg-yellow-400 border-4 border-red-600 scale-110 shadow-[0_0_0_6px_rgba(250,204,21,0.55)]'
                            : isVisited
                            ? 'w-7 h-7 sm:w-8 sm:h-8 bg-emerald-400 hover:bg-yellow-300 border-3 border-white shadow-lg hover:scale-110'
                            : 'w-7 h-7 sm:w-8 sm:h-8 bg-fuchsia-500 hover:bg-yellow-300 border-3 border-white shadow-lg hover:scale-110'
                        }`}
                      >
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${
                            isSelected ? 'bg-red-700 animate-ping' : 'bg-white'
                          }`}
                        />
                      </button>
                    );
                  })}

                  {/* Clickable High-Contrast Callout Label Pills at the end of each Leader Line */}
                  {animal.bodyParts.map((part) => {
                    const isSelected = selectedPart.id === part.id;
                    return (
                      <button
                        key={`badge-${part.id}`}
                        type="button"
                        onClick={() => handlePressBodyPart(part)}
                        style={{
                          left: `${part.labelX}%`,
                          top: `${part.labelY}%`,
                        }}
                        className={`-translate-x-1/2 -translate-y-1/2 absolute z-30 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full font-extrabold text-xs sm:text-sm whitespace-nowrap border-2 shadow-lg transition-all ${
                          isSelected
                            ? 'bg-yellow-300 text-slate-950 border-red-600 scale-110 ring-4 ring-yellow-200/80'
                            : 'bg-slate-950/90 hover:bg-purple-700 text-white border-white'
                        }`}
                      >
                        {part.name}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2.5 text-center text-sm sm:text-base font-bold text-slate-700">
                  💡 Sentuh titik warna atau nama bagian tubuh langsung pada foto {animal.name.toLowerCase()} di atas!
                </p>
              </div>

              {/* Right 5 Cols: Active Body Part Speech Card + Extra-Large Accessible Buttons */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                {/* Highlighted Active Body Part Explanation Card */}
                <div className="bg-gradient-to-br from-yellow-100 via-amber-50 to-orange-100 border-4 border-orange-500 rounded-3xl p-5 shadow-lg">
                  <div className="flex items-center gap-4">
                    {/* Magnified Zoom Window of the Selected Real Body Part */}
                    <div
                      aria-hidden="true"
                      className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-4 border-orange-600 shadow-md shrink-0 bg-no-repeat overflow-hidden"
                      style={{
                        backgroundImage: `url(${animal.photo})`,
                        backgroundPosition: `${selectedPart.x}% ${selectedPart.y}%`,
                        backgroundSize: `${selectedPart.zoomScale || 320}%`,
                      }}
                    />

                    <div className="flex-1">
                      <span className="inline-block bg-orange-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase">
                        Bagian Tubuh {animal.name}
                      </span>
                      <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-950 mt-1">
                        {selectedPart.name}
                      </h3>
                      <p className="font-extrabold text-base sm:text-lg text-orange-950 mt-0.5">
                        “{selectedPart.speechTitle}”
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-base sm:text-lg font-bold text-slate-800 bg-white/90 rounded-2xl p-3.5 border-2 border-orange-200">
                    {selectedPart.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => handlePressBodyPart(selectedPart)}
                    className="btn-tactile mt-4 w-full flex items-center justify-center gap-2.5 bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-lg py-3.5 px-5 rounded-2xl border-b-4 border-orange-800 shadow"
                  >
                    <Volume2 className="w-6 h-6" />
                    <span>DENGARKAN UCAPAN BAGIAN TUBUH</span>
                  </button>
                </div>

                {/* Large Accessible Tap Grid for Motor-Impaired Students */}
                <div className="bg-purple-50 border-3 border-purple-300 rounded-3xl p-4">
                  <p className="font-extrabold text-sm sm:text-base text-purple-950 mb-3">
                    Tombol Cepat Bagian Tubuh {animal.name}:
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5">
                    {animal.bodyParts.map((part) => {
                      const isSelected = selectedPart.id === part.id;
                      const isVisited = clickedPartIds.includes(part.id);
                      return (
                        <button
                          key={`quick-${part.id}`}
                          type="button"
                          onClick={() => handlePressBodyPart(part)}
                          className={`btn-tactile flex items-center justify-between gap-2 px-4 py-3 rounded-2xl font-extrabold text-base sm:text-lg border-b-4 shadow-sm text-left ${
                            isSelected
                              ? 'bg-purple-700 text-white border-purple-950 ring-2 ring-yellow-400'
                              : isVisited
                              ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-950 border-emerald-500'
                              : 'bg-white hover:bg-purple-100 text-slate-900 border-purple-300'
                          }`}
                        >
                          <span>{part.name}</span>
                          {isVisited && (
                            <CheckCircle2
                              className={`w-5 h-5 shrink-0 ${
                                isSelected ? 'text-yellow-300' : 'text-emerald-600'
                              }`}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* TAB 2: DENGARKAN SUARA HEWAN */}
        {activeTab === 'suara' && (
          <section className="bg-white border-4 border-orange-600 rounded-3xl p-5 sm:p-7 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5">
                <div className="rounded-3xl overflow-hidden border-4 border-orange-400 shadow-xl bg-amber-50">
                  <img
                    src={animal.photo}
                    alt={`Foto asli ${animal.name}`}
                    className={`w-full h-auto object-cover ${animal.idleAnimClass}`}
                  />
                </div>
              </div>

              <div className="md:col-span-7 space-y-4">
                <span className="inline-block bg-orange-100 text-orange-900 font-black text-sm px-4 py-1 rounded-full uppercase">
                  🔊 Mengenal Suara {animal.name}
                </span>

                <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-950">
                  {animal.soundInfo.soundLabel}
                </h2>

                <p className="text-xl sm:text-2xl font-bold text-slate-800 leading-relaxed bg-orange-50 border-2 border-orange-300 rounded-2xl p-4">
                  {animal.soundInfo.description}
                </p>

                {!animal.soundInfo.hasDistinctHumanAudibleSound && animal.id === 'ikan' && (
                  <div className="bg-sky-100 border-2 border-sky-600 rounded-2xl p-4 text-sky-950 font-extrabold text-lg">
                    💧 Fakta Sains IPAS: Ikan hidup di dalam air dan tidak mengeluarkan suara panggilan hewan di udara seperti kucing, sapi, ayam, atau burung!
                  </div>
                )}

                <div className="flex flex-wrap gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={() => handlePlayAnimalSound()}
                    className="btn-tactile flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-display font-bold text-xl sm:text-2xl px-7 py-4 rounded-2xl border-b-6 border-orange-900 shadow-xl"
                  >
                    <Volume2 className="w-8 h-8" />
                    <span>
                      {animal.id === 'ikan'
                        ? 'DENGARKAN PENJELASAN SUARA IKAN'
                        : `PUTAR SUARA ${animal.name}`}
                    </span>
                  </button>

                  {animal.soundInfo.extraButtons?.map((btn) => (
                    <button
                      key={btn.variant}
                      type="button"
                      onClick={() => handlePlayAnimalSound(btn.variant, btn.speech)}
                      className="btn-tactile flex items-center gap-2.5 bg-red-600 hover:bg-red-500 text-white font-extrabold text-lg sm:text-xl px-6 py-4 rounded-2xl border-b-6 border-red-900 shadow-lg"
                    >
                      <Volume2 className="w-6 h-6" />
                      <span>{btn.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* TAB 3: MAKANAN HEWAN */}
        {activeTab === 'makanan' && (
          <section className="bg-white border-4 border-emerald-700 rounded-3xl p-5 sm:p-7 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Animal + Food Real Photos */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="bg-emerald-50 rounded-3xl p-3 border-4 border-emerald-400 shadow-md text-center">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white">
                    <img
                      src={animal.photo}
                      alt={animal.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-2 font-display font-bold text-2xl text-emerald-950">
                    {animal.name}
                  </p>
                </div>

                <div className="bg-yellow-50 rounded-3xl p-3 border-4 border-amber-500 shadow-md text-center">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white">
                    <img
                      src={animal.food.photo}
                      alt={`Foto asli makanan: ${animal.food.title}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-2 font-display font-bold text-xl text-amber-950">
                    🍽️ {animal.food.shortLabel}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <span className="inline-block bg-emerald-100 text-emerald-900 font-black text-sm px-4 py-1 rounded-full uppercase">
                  🍽️ Makanan {animal.name}
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-950">
                  {animal.food.title}
                </h2>
                <p className="text-xl font-bold text-slate-800 leading-relaxed bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4">
                  {animal.food.description}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    audioEngine.speak(`${animal.food.speechText} ${animal.food.description}`);
                  }}
                  className="btn-tactile w-full flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-xl px-6 py-4 rounded-2xl border-b-6 border-emerald-900 shadow-lg"
                >
                  <Volume2 className="w-7 h-7" />
                  <span>DENGARKAN PENJELASAN MAKANAN</span>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* TAB 4: TEMPAT HIDUP HEWAN */}
        {activeTab === 'tempat-hidup' && (
          <section className="bg-white border-4 border-sky-700 rounded-3xl p-5 sm:p-7 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="bg-sky-50 rounded-3xl p-3 border-4 border-sky-400 shadow-md text-center">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white">
                    <img
                      src={animal.photo}
                      alt={animal.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-2 font-display font-bold text-2xl text-sky-950">
                    {animal.name}
                  </p>
                </div>

                <div className="bg-emerald-50 rounded-3xl p-3 border-4 border-emerald-500 shadow-md text-center">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white">
                    <img
                      src={animal.habitat.photo}
                      alt={`Foto asli tempat hidup: ${animal.habitat.title}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-2 font-display font-bold text-xl text-emerald-950">
                    🏡 {animal.habitat.shortLabel}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <span className="inline-block bg-sky-100 text-sky-900 font-black text-sm px-4 py-1 rounded-full uppercase">
                  🏡 Tempat Hidup {animal.name}
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-950">
                  {animal.habitat.title}
                </h2>
                <p className="text-xl font-bold text-slate-800 leading-relaxed bg-sky-50 border-2 border-sky-300 rounded-2xl p-4">
                  {animal.habitat.description}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    audioEngine.speak(`${animal.habitat.speechText} ${animal.habitat.description}`);
                  }}
                  className="btn-tactile w-full flex items-center justify-center gap-3 bg-sky-600 hover:bg-sky-500 text-white font-display font-bold text-xl px-6 py-4 rounded-2xl border-b-6 border-sky-900 shadow-lg"
                >
                  <Volume2 className="w-7 h-7" />
                  <span>DENGARKAN TEMPAT HIDUP</span>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* TAB 5: CARA BERGERAK HEWAN */}
        {activeTab === 'cara-bergerak' && (
          <section className="bg-white border-4 border-red-700 rounded-3xl p-5 sm:p-7 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="bg-rose-50 rounded-3xl p-4 border-4 border-rose-400 shadow-md text-center overflow-hidden">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white p-1">
                    <img
                      src={animal.photo}
                      alt={`Animasi gerak ${animal.name}`}
                      className={`w-full h-full object-cover rounded-xl ${
                        isAnimatingMove ? animal.moveAnimClass : ''
                      }`}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playClick();
                      setIsAnimatingMove((v) => !v);
                    }}
                    className="btn-tactile mt-3 inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-sm sm:text-base px-4 py-2 rounded-xl border-b-4 border-rose-900"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>{isAnimatingMove ? 'Hentikan Animasi' : 'Gerakkan Hewan!'}</span>
                  </button>
                </div>

                <div className="bg-amber-50 rounded-3xl p-4 border-4 border-amber-500 shadow-md text-center">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white">
                    <img
                      src={animal.movement.photo}
                      alt={`Foto ${animal.name} bergerak: ${animal.movement.title}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-3 font-display font-bold text-xl text-amber-950">
                    🐾 {animal.movement.shortLabel}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <span className="inline-block bg-red-100 text-red-900 font-black text-sm px-4 py-1 rounded-full uppercase">
                  🐾 Cara Bergerak {animal.name}
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-950">
                  {animal.movement.title}
                </h2>

                <div className="flex flex-wrap gap-2">
                  {animal.movement.actions.map((act) => (
                    <span
                      key={act}
                      className="bg-yellow-300 border-2 border-amber-700 text-slate-950 font-black text-base sm:text-lg px-4 py-1.5 rounded-2xl shadow-sm"
                    >
                      ✨ {act}
                    </span>
                  ))}
                </div>

                <p className="text-xl font-bold text-slate-800 leading-relaxed bg-rose-50 border-2 border-rose-300 rounded-2xl p-4">
                  {animal.movement.description}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    setIsAnimatingMove(true);
                    audioEngine.speak(`${animal.movement.speechText} ${animal.movement.description}`);
                  }}
                  className="btn-tactile w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-500 text-white font-display font-bold text-xl px-6 py-4 rounded-2xl border-b-6 border-red-900 shadow-lg"
                >
                  <Volume2 className="w-7 h-7" />
                  <span>DENGARKAN CARA BERGERAK</span>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Bottom Navigation Bar for Smooth Flow */}
        <div className="bg-emerald-900 text-white rounded-3xl p-4 sm:p-5 border-4 border-emerald-950 shadow-xl flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sparkles className="w-7 h-7 text-yellow-300 shrink-0" />
            <p className="font-bold text-base sm:text-lg">
              Sudah mengenal <span className="text-yellow-300 font-black">{discoveredCount} dari 6</span> hewan di desa!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onBackToMap();
              }}
              className="btn-tactile flex items-center gap-2 bg-sky-400 hover:bg-sky-300 text-slate-950 font-extrabold text-lg px-5 py-3 rounded-2xl border-b-4 border-sky-700 shadow"
            >
              <Map className="w-6 h-6" />
              <span>PETA DESA</span>
            </button>

            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onGoGames();
              }}
              className="btn-tactile flex items-center gap-2 bg-purple-500 hover:bg-purple-400 text-white font-extrabold text-lg px-5 py-3 rounded-2xl border-b-4 border-purple-800 shadow"
            >
              <span>MAIN KUIS HEWAN</span>
            </button>

            {discoveredCount === 6 && (
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onGoSummary();
                }}
                className="btn-tactile flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-extrabold text-lg px-6 py-3 rounded-2xl border-b-4 border-amber-700 shadow-lg"
              >
                <Award className="w-6 h-6 text-orange-700" />
                <span>SELESAI & LIHAT RINGKASAN</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
