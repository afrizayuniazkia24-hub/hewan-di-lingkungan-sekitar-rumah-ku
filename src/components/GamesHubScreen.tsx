import React, { useState, useEffect } from 'react';
import {
  Volume2,
  Star,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  Sparkles,
  Award,
  Lightbulb,
  Map,
} from 'lucide-react';
import { getAnimalById } from '../data/animalsData';
import {
  GAMES_META,
  GameType,
  SOUND_QUIZ_QUESTIONS,
  BODY_PART_QUIZ_QUESTIONS,
  FOOD_MATCH_QUESTIONS,
  HABITAT_QUIZ_QUESTIONS,
  MOVEMENT_QUIZ_QUESTIONS,
} from '../data/gamesData';
import { GuideBanner } from './GuideBanner';
import { audioEngine } from '../utils/audioEngine';

interface GamesHubScreenProps {
  completedGames: GameType[];
  onMarkGameComplete: (gameId: GameType) => void;
  onEarnStar: () => void;
  onBackToMap: () => void;
  onGoSummary: () => void;
}

type FeedbackState =
  | { status: 'idle' }
  | { status: 'correct'; explanation: string }
  | { status: 'wrong'; hint: string; hintPhoto?: string };

export const GamesHubScreen: React.FC<GamesHubScreenProps> = ({
  completedGames,
  onMarkGameComplete,
  onEarnStar,
  onBackToMap,
  onGoSummary,
}) => {
  const [selectedGame, setSelectedGame] = useState<GameType | null>(null);
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [feedback, setFeedback] = useState<FeedbackState>({ status: 'idle' });
  const [gameFinished, setGameFinished] = useState<boolean>(false);
  const [earnedInSession, setEarnedInSession] = useState<Record<string, boolean>>({});

  const totalQuestions = 6;

  // Auto-narrate current question when entering a question
  useEffect(() => {
    if (!selectedGame || gameFinished) return;

    if (selectedGame === 'tebak-suara') {
      const q = SOUND_QUIZ_QUESTIONS[questionIndex];
      if (q.mode === 'acoustic-sound') {
        audioEngine.playAnimalAcoustic(q.targetAnimalId);
        audioEngine.speak(q.speechPrompt, 1250);
      } else {
        audioEngine.speak(q.speechPrompt);
      }
    } else if (selectedGame === 'bagian-tubuh') {
      const q = BODY_PART_QUIZ_QUESTIONS[questionIndex];
      audioEngine.speak(q.questionText);
    } else if (selectedGame === 'makanan') {
      const q = FOOD_MATCH_QUESTIONS[questionIndex];
      audioEngine.speak(q.questionText);
    } else if (selectedGame === 'tempat-hidup') {
      const q = HABITAT_QUIZ_QUESTIONS[questionIndex];
      audioEngine.speak(q.questionText);
    } else if (selectedGame === 'cara-bergerak') {
      const q = MOVEMENT_QUIZ_QUESTIONS[questionIndex];
      audioEngine.speak(q.questionText);
    }
  }, [selectedGame, questionIndex, gameFinished]);

  const startGame = (gameId: GameType) => {
    audioEngine.playClick();
    setSelectedGame(gameId);
    setQuestionIndex(0);
    setFeedback({ status: 'idle' });
    setGameFinished(false);
  };

  const replayCurrentQuestionAudio = () => {
    audioEngine.playClick();
    if (!selectedGame) return;

    if (selectedGame === 'tebak-suara') {
      const q = SOUND_QUIZ_QUESTIONS[questionIndex];
      if (q.mode === 'acoustic-sound') {
        audioEngine.playAnimalAcoustic(q.targetAnimalId);
        audioEngine.speak(q.speechPrompt, 1250);
      } else {
        audioEngine.speak(q.speechPrompt);
      }
    } else if (selectedGame === 'bagian-tubuh') {
      audioEngine.speak(BODY_PART_QUIZ_QUESTIONS[questionIndex].questionText);
    } else if (selectedGame === 'makanan') {
      audioEngine.speak(FOOD_MATCH_QUESTIONS[questionIndex].questionText);
    } else if (selectedGame === 'tempat-hidup') {
      audioEngine.speak(HABITAT_QUIZ_QUESTIONS[questionIndex].questionText);
    } else if (selectedGame === 'cara-bergerak') {
      audioEngine.speak(MOVEMENT_QUIZ_QUESTIONS[questionIndex].questionText);
    }
  };

  const handleAnswer = (
    isCorrect: boolean,
    questionKey: string,
    correctExplanation: string,
    wrongHint: string,
    hintPhoto?: string
  ) => {
    if (isCorrect) {
      if (!earnedInSession[questionKey]) {
        onEarnStar();
        setEarnedInSession((prev) => ({ ...prev, [questionKey]: true }));
      }
      audioEngine.playApplauseAndPraise(`Hebat! Jawabanmu benar! ${correctExplanation}`);
      setFeedback({ status: 'correct', explanation: correctExplanation });
    } else {
      audioEngine.playGentleRetry(wrongHint);
      setFeedback({ status: 'wrong', hint: wrongHint, hintPhoto });
    }
  };

  const handleNextQuestion = () => {
    audioEngine.playClick();
    setFeedback({ status: 'idle' });
    if (questionIndex + 1 < totalQuestions) {
      setQuestionIndex((i) => i + 1);
    } else {
      if (selectedGame) {
        onMarkGameComplete(selectedGame);
      }
      setGameFinished(true);
      audioEngine.playApplauseAndPraise(
        'Luar biasa! Kamu berhasil menyelesaikan seluruh soal permainan ini!'
      );
    }
  };

  // ==================== HUB MENU OF 5 GAMES ====================
  if (!selectedGame) {
    return (
      <div className="min-h-[calc(100vh-76px)] bg-gradient-to-b from-purple-100 via-sky-100 to-emerald-100 py-5 px-3 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-5">
          <div className="bg-white border-4 border-purple-800 rounded-3xl p-4 sm:p-5 shadow-xl flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onBackToMap();
                }}
                className="btn-tactile flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-white font-extrabold text-base sm:text-lg px-4 py-3 rounded-2xl border-b-4 border-sky-800 shadow"
              >
                <Map className="w-6 h-6" />
                <span>PETA DESA</span>
              </button>
              <div>
                <h1 className="font-display text-2xl sm:text-4xl font-bold text-purple-950">
                  🎮 ARENA 5 PERMAINAN SERU
                </h1>
                <p className="text-sm sm:text-base font-bold text-slate-700">
                  Pilih salah satu permainan! Cukup tekan gambar pilihan tanpa batas waktu.
                </p>
              </div>
            </div>

            <div className="bg-purple-100 border-2 border-purple-600 px-4 py-2.5 rounded-2xl font-extrabold text-purple-950 text-base sm:text-lg">
              Permainan Selesai: {completedGames.length} / 5
            </div>
          </div>

          <GuideBanner
            message="Ayo bermain sambil belajar! Ada 5 permainan seru tentang suara hewan, bagian tubuh, makanan asli, tempat hidup, dan cara bergerak hewan. Pilih permainan yang kamu suka ya!"
            compact
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {GAMES_META.map((gm) => {
              const isDone = completedGames.includes(gm.id);
              return (
                <button
                  key={gm.id}
                  type="button"
                  onClick={() => startGame(gm.id)}
                  className={`btn-tactile text-left bg-gradient-to-br ${gm.cardBg} border-4 border-b-8 rounded-3xl p-5 sm:p-6 shadow-xl flex flex-col justify-between gap-4`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`px-3.5 py-1 rounded-full text-white font-black text-sm border-b-2 ${gm.badgeColor}`}
                      >
                        PERMAINAN {gm.number}
                      </span>
                      {isDone && (
                        <span className="inline-flex items-center gap-1 bg-emerald-600 text-white text-xs font-black px-3 py-1 rounded-full">
                          <CheckCircle2 className="w-4 h-4" />
                          SELESAI
                        </span>
                      )}
                    </div>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-950">
                      {gm.title}
                    </h2>
                    <p className="mt-2 text-base sm:text-lg font-bold text-slate-700">
                      {gm.subtitle}
                    </p>
                  </div>

                  <div className="pt-2">
                    <span
                      className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-white font-display font-bold text-lg border-b-4 shadow ${gm.badgeColor}`}
                    >
                      <span>MULAI BERMAIN</span>
                      <ArrowRight className="w-5 h-5" />
                    </span>
                  </div>
                </button>
              );
            })}

            {/* Card to go to Final Summary */}
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onGoSummary();
              }}
              className="btn-tactile text-left bg-gradient-to-br from-yellow-200 via-amber-200 to-orange-200 border-4 border-amber-700 border-b-8 border-b-amber-950 rounded-3xl p-5 sm:p-6 shadow-xl flex flex-col justify-between gap-4"
            >
              <div>
                <span className="inline-block px-3.5 py-1 rounded-full bg-amber-900 text-yellow-300 font-black text-sm mb-3">
                  🏆 RINGKASAN AKHIR
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-950">
                  Lihat Keenam Hewan & Ringkasan Materi
                </h2>
                <p className="mt-2 text-base sm:text-lg font-bold text-amber-950">
                  Buka halaman akhir untuk melihat keenam sahabat hewan desa sekaligus beserta rangkuman lengkapnya!
                </p>
              </div>
              <div>
                <span className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-700 text-white font-display font-bold text-lg border-b-4 border-emerald-950 shadow">
                  <Award className="w-6 h-6 text-yellow-300" />
                  <span>BUKA HALAMAN AKHIR</span>
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const activeMeta = GAMES_META.find((g) => g.id === selectedGame)!;

  // ==================== GAME COMPLETED CELEBRATION SCREEN ====================
  if (gameFinished) {
    const currentMetaIdx = GAMES_META.findIndex((g) => g.id === selectedGame);
    const nextGameMeta = GAMES_META[(currentMetaIdx + 1) % GAMES_META.length];

    return (
      <div className="min-h-[calc(100vh-76px)] bg-gradient-to-b from-yellow-100 via-emerald-100 to-sky-100 py-8 px-4 flex items-center justify-center">
        <div className="max-w-3xl w-full bg-white border-4 border-amber-700 rounded-3xl p-6 sm:p-10 shadow-2xl text-center space-y-6">
          <div className="flex justify-center gap-3">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star
                key={i}
                className="w-12 h-12 sm:w-14 sm:h-14 fill-yellow-400 text-amber-600 animate-star-pop"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>

          <span className="inline-block bg-emerald-100 text-emerald-900 font-black text-sm px-4 py-1.5 rounded-full uppercase">
            🎉 Permainan {activeMeta.number} Selesai!
          </span>

          <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-950">
            Hebat Sekali! Kamu Berhasil Menyelesaikan “{activeMeta.title}”!
          </h2>

          <p className="text-lg sm:text-xl font-bold text-slate-700">
            Semua 6 tantangan telah kamu jawab dengan luar biasa. Ayo lanjutkan petualanganmu!
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <button
              type="button"
              onClick={() => startGame(selectedGame)}
              className="btn-tactile flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-lg px-6 py-4 rounded-2xl border-b-4 border-amber-700 shadow"
            >
              <RotateCcw className="w-6 h-6" />
              <span>ULANGI PERMAINAN INI</span>
            </button>

            <button
              type="button"
              onClick={() => startGame(nextGameMeta.id)}
              className="btn-tactile flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-lg sm:text-xl px-7 py-4 rounded-2xl border-b-4 border-purple-900 shadow-lg"
            >
              <span>LANJUT: {nextGameMeta.title}</span>
              <ArrowRight className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                setSelectedGame(null);
              }}
              className="btn-tactile flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-extrabold text-lg px-6 py-4 rounded-2xl border-b-4 border-slate-900 shadow"
            >
              <ArrowLeft className="w-6 h-6" />
              <span>DAFTAR PERMAINAN</span>
            </button>

            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onGoSummary();
              }}
              className="btn-tactile flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-lg px-6 py-4 rounded-2xl border-b-4 border-emerald-900 shadow"
            >
              <Award className="w-6 h-6 text-yellow-300" />
              <span>SELESAI & RINGKASAN</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== ACTIVE GAME QUESTION RENDERING ====================
  return (
    <div className="min-h-[calc(100vh-76px)] bg-gradient-to-b from-sky-100 via-emerald-50 to-amber-100 py-5 px-3 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-5">
        {/* Top Game Navigation Header */}
        <div className="bg-white border-4 border-slate-800 rounded-3xl p-4 sm:p-5 shadow-lg flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                setSelectedGame(null);
              }}
              className="btn-tactile flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-base sm:text-lg px-4 py-3 rounded-2xl border-b-4 border-amber-700 shadow"
            >
              <ArrowLeft className="w-6 h-6" />
              <span>KEMBALI</span>
            </button>
            <div>
              <span className="text-xs sm:text-sm font-black text-purple-800 uppercase">
                Permainan {activeMeta.number} dari 5
              </span>
              <h1 className="font-display font-bold text-xl sm:text-3xl text-slate-950">
                {activeMeta.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-emerald-100 border-2 border-emerald-700 px-4 py-2 rounded-2xl font-black text-emerald-950 text-base sm:text-lg">
              Soal {questionIndex + 1} / {totalQuestions}
            </div>

            <button
              type="button"
              onClick={replayCurrentQuestionAudio}
              className="btn-tactile flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-base sm:text-lg px-5 py-3 rounded-2xl border-b-4 border-orange-800 shadow"
            >
              <Volume2 className="w-6 h-6" />
              <span>DENGARKAN SUARA</span>
            </button>
          </div>
        </div>

        {/* GAME 1: TEBAK SUARA & CIRI HEWAN */}
        {selectedGame === 'tebak-suara' && (() => {
          const q = SOUND_QUIZ_QUESTIONS[questionIndex];
          const targetAnimal = getAnimalById(q.targetAnimalId);

          return (
            <div className="bg-white border-4 border-orange-500 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-6">
              <div className="bg-orange-50 border-3 border-orange-300 rounded-3xl p-5 text-center space-y-4">
                <span className="inline-block bg-orange-600 text-white font-black text-sm sm:text-base px-4 py-1 rounded-full">
                  {q.mode === 'acoustic-sound'
                    ? '🎵 Dengarkan Suara Hewan'
                    : '🔍 Kenali Ciri Hewan'}
                </span>

                <h2 className="font-display font-bold text-2xl sm:text-4xl text-slate-950 max-w-3xl mx-auto leading-snug">
                  {q.promptText}
                </h2>

                {q.mode === 'acoustic-sound' ? (
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playClick();
                      audioEngine.playAnimalAcoustic(q.targetAnimalId);
                    }}
                    className="btn-tactile inline-flex items-center gap-3 bg-gradient-to-b from-orange-400 to-orange-600 hover:from-orange-300 hover:to-orange-500 text-white font-display font-bold text-2xl sm:text-3xl px-8 py-5 rounded-3xl border-4 border-yellow-200 border-b-8 border-b-orange-900 shadow-xl"
                  >
                    <Volume2 className="w-10 h-10 animate-bounce" />
                    <span>PUTAR SUARA HEWAN</span>
                  </button>
                ) : (
                  <div className="inline-block bg-sky-100 border-2 border-sky-500 text-sky-950 font-black text-lg sm:text-xl px-6 py-3 rounded-2xl">
                    {q.visualClueBadge}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {q.options.map((optId) => {
                  const optAnimal = getAnimalById(optId);
                  return (
                    <button
                      key={optId}
                      type="button"
                      onClick={() =>
                        handleAnswer(
                          optId === q.targetAnimalId,
                          q.id,
                          `Itu adalah ${targetAnimal.name}!`,
                          q.hintText,
                          targetAnimal.photo
                        )
                      }
                      className="btn-tactile bg-amber-50 hover:bg-yellow-100 border-4 border-amber-400 border-b-8 border-b-amber-700 rounded-3xl p-4 shadow-xl flex flex-col items-center gap-3 group"
                    >
                      <div className="w-full aspect-square rounded-2xl overflow-hidden border-3 border-white shadow bg-white">
                        <img
                          src={optAnimal.photo}
                          alt={`Pilihan foto asli ${optAnimal.name}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <span
                        className={`w-full py-2.5 rounded-2xl font-display font-bold text-2xl text-white text-center ${optAnimal.badgeBg}`}
                      >
                        {optAnimal.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* GAME 2: KENALI BAGIAN TUBUH */}
        {selectedGame === 'bagian-tubuh' && (() => {
          const q = BODY_PART_QUIZ_QUESTIONS[questionIndex];
          const animal = getAnimalById(q.animalId);
          const targetPart = animal.bodyParts.find((p) => p.id === q.targetPartId)!;
          const letters = ['A', 'B', 'C'];

          return (
            <div className="bg-white border-4 border-purple-600 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-purple-50 border-3 border-purple-200 rounded-3xl p-4 sm:p-5">
                <div className="lg:col-span-5">
                  <div className="max-w-xs mx-auto rounded-3xl overflow-hidden border-4 border-purple-500 shadow-lg bg-white">
                    <img
                      src={animal.photo}
                      alt={`Foto utuh ${animal.name}`}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
                <div className="lg:col-span-7 text-center lg:text-left space-y-3">
                  <span className="inline-block bg-purple-600 text-white font-black text-sm px-4 py-1 rounded-full uppercase">
                    👆 Tebak Bagian Tubuh {animal.name}
                  </span>
                  <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-950 leading-tight">
                    {q.questionText}
                  </h2>
                  <p className="text-lg sm:text-xl font-bold text-slate-700">
                    Perhatikan ketiga potongan foto bagian tubuh {animal.name.toLowerCase()} di bawah ini, lalu tekan gambar yang tepat!
                  </p>
                </div>
              </div>

              {/* 3 Clickable Close-Up Body Part Photo Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {q.optionPartIds.map((partId, idx) => {
                  const part = animal.bodyParts.find((p) => p.id === partId)!;
                  return (
                    <button
                      key={partId}
                      type="button"
                      onClick={() =>
                        handleAnswer(
                          partId === q.targetPartId,
                          q.id,
                          `${targetPart.speechTitle}`,
                          q.hintText
                        )
                      }
                      className="btn-tactile bg-purple-50 hover:bg-yellow-50 border-4 border-purple-400 border-b-8 border-b-purple-800 rounded-3xl p-4 shadow-xl flex flex-col items-center gap-3 group"
                    >
                      {/* Close-up Magnified Crop of that Real Body Part */}
                      <div className="relative w-full aspect-square rounded-2xl overflow-hidden border-4 border-white shadow-inner bg-slate-200">
                        <div
                          className="w-full h-full bg-no-repeat group-hover:scale-105 transition-transform duration-300"
                          style={{
                            backgroundImage: `url(${animal.photo})`,
                            backgroundPosition: `${part.x}% ${part.y}%`,
                            backgroundSize: `${part.zoomScale || 330}%`,
                          }}
                        />
                        {/* Center target reticle so student sees exact highlighted feature */}
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                          <span className="w-16 h-16 rounded-full border-4 border-yellow-300 shadow-[0_0_0_3px_rgba(15,23,42,0.5)]" />
                        </div>
                      </div>

                      <span className="w-full py-3 rounded-2xl bg-purple-700 group-hover:bg-purple-600 text-white font-display font-bold text-xl sm:text-2xl text-center">
                        PILIH GAMBAR {letters[idx]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* GAME 3: PASANGKAN HEWAN DENGAN MAKANANNYA (Click-to-Pair, Zero Drag!) */}
        {selectedGame === 'makanan' && (() => {
          const q = FOOD_MATCH_QUESTIONS[questionIndex];
          const animal = getAnimalById(q.animalId);

          return (
            <div className="bg-white border-4 border-emerald-600 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-emerald-50 border-3 border-emerald-200 rounded-3xl p-4 sm:p-5">
                <div className="lg:col-span-4">
                  <div className="max-w-[240px] mx-auto rounded-3xl overflow-hidden border-4 border-emerald-600 shadow-lg bg-white p-2 text-center">
                    <img
                      src={animal.photo}
                      alt={animal.name}
                      className="w-full aspect-square object-cover rounded-2xl"
                    />
                    <span
                      className={`mt-2 inline-block px-4 py-1 rounded-xl font-display font-bold text-2xl text-white ${animal.badgeBg}`}
                    >
                      {animal.name}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-8 text-center lg:text-left space-y-3">
                  <span className="inline-block bg-emerald-700 text-white font-black text-sm px-4 py-1 rounded-full uppercase">
                    🍽️ Pasangkan Makanan Asli Hewan
                  </span>
                  <h2 className="font-display font-bold text-2xl sm:text-4xl text-slate-950">
                    {q.questionText}
                  </h2>
                  <p className="text-lg sm:text-xl font-bold text-slate-700">
                    Tekan foto makanan asli di bawah ini yang cocok untuk {animal.name}!
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {q.optionAnimalIds.map((optAnimalId) => {
                  const foodOwner = getAnimalById(optAnimalId);
                  return (
                    <button
                      key={optAnimalId}
                      type="button"
                      onClick={() =>
                        handleAnswer(
                          optAnimalId === q.animalId,
                          q.id,
                          `${animal.food.speechText}`,
                          q.hintText,
                          animal.food.photo
                        )
                      }
                      className="btn-tactile bg-amber-50 hover:bg-yellow-100 border-4 border-emerald-400 border-b-8 border-b-emerald-800 rounded-3xl p-4 shadow-xl flex flex-col items-center gap-3 group"
                    >
                      <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border-3 border-white shadow bg-white">
                        <img
                          src={foodOwner.food.photo}
                          alt={foodOwner.food.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <span className="w-full py-3 px-2 rounded-2xl bg-emerald-700 text-white font-display font-bold text-xl text-center">
                        {foodOwner.food.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* GAME 4: DI MANA HEWAN TINGGAL? */}
        {selectedGame === 'tempat-hidup' && (() => {
          const q = HABITAT_QUIZ_QUESTIONS[questionIndex];
          const animal = getAnimalById(q.animalId);

          return (
            <div className="bg-white border-4 border-sky-600 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-sky-50 border-3 border-sky-200 rounded-3xl p-4 sm:p-5">
                <div className="lg:col-span-4">
                  <div className="max-w-[240px] mx-auto rounded-3xl overflow-hidden border-4 border-sky-600 shadow-lg bg-white p-2 text-center">
                    <img
                      src={animal.photo}
                      alt={animal.name}
                      className="w-full aspect-square object-cover rounded-2xl"
                    />
                    <span
                      className={`mt-2 inline-block px-4 py-1 rounded-xl font-display font-bold text-2xl text-white ${animal.badgeBg}`}
                    >
                      {animal.name}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-8 text-center lg:text-left space-y-3">
                  <span className="inline-block bg-sky-700 text-white font-black text-sm px-4 py-1 rounded-full uppercase">
                    🏡 Tempat Hidup Hewan
                  </span>
                  <h2 className="font-display font-bold text-2xl sm:text-4xl text-slate-950">
                    {q.questionText}
                  </h2>
                  <p className="text-lg sm:text-xl font-bold text-slate-700">
                    Tekan gambar lingkungan tempat tinggal yang sesuai untuk {animal.name}!
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {q.optionAnimalIds.map((optAnimalId) => {
                  const habOwner = getAnimalById(optAnimalId);
                  return (
                    <button
                      key={optAnimalId}
                      type="button"
                      onClick={() =>
                        handleAnswer(
                          optAnimalId === q.animalId,
                          q.id,
                          `${animal.habitat.speechText}`,
                          q.hintText,
                          animal.habitat.photo
                        )
                      }
                      className="btn-tactile bg-sky-50 hover:bg-yellow-100 border-4 border-sky-400 border-b-8 border-b-sky-800 rounded-3xl p-4 shadow-xl flex flex-col items-center gap-3 group"
                    >
                      <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border-3 border-white shadow bg-white">
                        <img
                          src={habOwner.habitat.photo}
                          alt={habOwner.habitat.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <span className="w-full py-3 px-2 rounded-2xl bg-sky-700 text-white font-display font-bold text-xl text-center">
                        {habOwner.habitat.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* GAME 5: CARA BERGERAK HEWAN */}
        {selectedGame === 'cara-bergerak' && (() => {
          const q = MOVEMENT_QUIZ_QUESTIONS[questionIndex];
          const animal = getAnimalById(q.animalId);

          return (
            <div className="bg-white border-4 border-rose-600 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-rose-50 border-3 border-rose-200 rounded-3xl p-4 sm:p-5">
                <div className="lg:col-span-4">
                  <div className="max-w-[240px] mx-auto rounded-3xl overflow-hidden border-4 border-rose-600 shadow-lg bg-white p-2 text-center">
                    <img
                      src={animal.photo}
                      alt={animal.name}
                      className={`w-full aspect-square object-cover rounded-2xl ${animal.moveAnimClass}`}
                    />
                    <span
                      className={`mt-2 inline-block px-4 py-1 rounded-xl font-display font-bold text-2xl text-white ${animal.badgeBg}`}
                    >
                      {animal.name}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-8 text-center lg:text-left space-y-3">
                  <span className="inline-block bg-rose-700 text-white font-black text-sm px-4 py-1 rounded-full uppercase">
                    🐾 Cara Bergerak Hewan
                  </span>
                  <h2 className="font-display font-bold text-2xl sm:text-4xl text-slate-950">
                    {q.questionText}
                  </h2>
                  <p className="text-lg sm:text-xl font-bold text-slate-700">
                    Apakah berjalan, melompat, berenang, atau terbang? Tekan pilihan gambar yang tepat!
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {q.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      handleAnswer(
                        opt.id === q.correctOptionId,
                        q.id,
                        `${animal.movement.speechText}`,
                        q.hintText,
                        animal.movement.photo
                      )
                    }
                    className="btn-tactile bg-rose-50 hover:bg-yellow-100 border-4 border-rose-400 border-b-8 border-b-rose-800 rounded-3xl p-4 shadow-xl flex flex-col items-center gap-3 group"
                  >
                    <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border-3 border-white shadow bg-white relative">
                      <img
                        src={opt.photo}
                        alt={opt.label}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <span className="absolute top-2 left-2 bg-white/95 text-2xl px-2.5 py-1 rounded-xl shadow">
                        {opt.emojiBadge}
                      </span>
                    </div>
                    <div className="w-full py-2.5 px-3 rounded-2xl bg-rose-700 text-white text-center">
                      <span className="block font-display font-bold text-xl">
                        {opt.label}
                      </span>
                      <span className="block text-xs font-bold text-rose-100 mt-0.5">
                        {opt.sublabel}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          );
        })()}
      </div>

      {/* ==================== FEEDBACK MODAL OVERLAY (Section 8) ==================== */}
      {feedback.status !== 'idle' && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          {feedback.status === 'correct' ? (
            <div className="max-w-xl w-full bg-gradient-to-b from-yellow-100 via-white to-emerald-50 border-4 border-emerald-600 rounded-3xl p-6 sm:p-8 shadow-2xl text-center space-y-5">
              {/* Animated Star Burst */}
              <div className="flex items-center justify-center gap-3">
                <Star className="w-12 h-12 fill-yellow-400 text-amber-500 animate-star-pop" />
                <div className="relative">
                  <Star className="w-20 h-20 fill-yellow-400 text-amber-600 animate-star-pop" />
                  <Sparkles className="w-8 h-8 text-orange-500 absolute -top-2 -right-2 animate-bounce" />
                </div>
                <Star className="w-12 h-12 fill-yellow-400 text-amber-500 animate-star-pop" />
              </div>

              <div className="inline-flex items-center gap-2 bg-yellow-300 border-2 border-amber-600 text-slate-950 font-black text-base px-4 py-1.5 rounded-full shadow">
                <span>⭐ +1 Bintang Koleksi Bertambah! 👏</span>
              </div>

              <h3 className="font-display font-bold text-3xl sm:text-4xl text-emerald-800">
                Hebat! Jawabanmu benar!
              </h3>

              <p className="text-lg sm:text-xl font-bold text-slate-800 bg-white border-2 border-emerald-200 rounded-2xl p-4">
                {feedback.explanation}
              </p>

              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => audioEngine.playApplauseAndPraise()}
                  className="btn-tactile flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-lg px-5 py-4 rounded-2xl border-b-4 border-amber-700 shadow"
                >
                  <Volume2 className="w-6 h-6" />
                  <span>DENGAR LAGI</span>
                </button>

                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="btn-tactile flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-2xl px-9 py-4 rounded-2xl border-b-6 border-emerald-950 shadow-xl"
                >
                  <span>
                    {questionIndex + 1 < totalQuestions ? 'LANJUT' : 'SELESAI'}
                  </span>
                  <ArrowRight className="w-7 h-7" />
                </button>
              </div>
            </div>
          ) : (
            <div className="max-w-xl w-full bg-gradient-to-b from-amber-50 to-white border-4 border-orange-500 rounded-3xl p-6 sm:p-8 shadow-2xl text-center space-y-5">
              <div className="w-16 h-16 mx-auto rounded-full bg-orange-100 border-4 border-orange-400 flex items-center justify-center">
                <Lightbulb className="w-9 h-9 text-orange-600 animate-pulse" />
              </div>

              <h3 className="font-display font-bold text-3xl sm:text-4xl text-orange-700">
                Ayo coba lagi!
              </h3>

              {/* Visual + Audio Hint without Penalty */}
              <div className="bg-orange-50 border-2 border-orange-300 rounded-2xl p-4 space-y-3">
                <p className="text-sm font-black text-orange-900 uppercase">
                  💡 Petunjuk untuk Kamu:
                </p>
                {feedback.hintPhoto && (
                  <img
                    src={feedback.hintPhoto}
                    alt="Petunjuk gambar"
                    className="w-36 h-28 mx-auto object-cover rounded-2xl border-3 border-white shadow"
                  />
                )}
                <p className="text-lg sm:text-xl font-bold text-slate-800">
                  {feedback.hint}
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => audioEngine.playGentleRetry(feedback.hint)}
                  className="btn-tactile flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-white font-extrabold text-lg px-5 py-4 rounded-2xl border-b-4 border-sky-800 shadow"
                >
                  <Volume2 className="w-6 h-6" />
                  <span>DENGARKAN PETUNJUK</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    setFeedback({ status: 'idle' });
                  }}
                  className="btn-tactile flex items-center gap-2.5 bg-orange-500 hover:bg-orange-400 text-white font-display font-bold text-2xl px-8 py-4 rounded-2xl border-b-6 border-orange-900 shadow-xl"
                >
                  <RotateCcw className="w-7 h-7" />
                  <span>COBA LAGI</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
