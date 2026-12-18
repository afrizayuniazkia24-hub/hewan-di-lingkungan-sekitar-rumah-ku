import React, { useEffect } from 'react';
import { Volume2, Play, ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';
import { ASSETS } from '../data/animalsData';
import { audioEngine } from '../utils/audioEngine';

interface InstructionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartAdventure: () => void;
}

const GUIDE_SPEECH =
  'Petunjuk permainan. Pertama, tekan tombol Mulai Petualangan untuk membuka Peta Desa. Kedua, pilih enam lokasi di desa untuk menemukan foto asli Kucing, Ikan, Sapi, Ayam, Burung, dan Kelinci. Ketiga, tekan tombol Suara, Bagian Tubuh, Makanan, Tempat Hidup, dan Cara Bergerak. Kamu juga bisa menekan langsung bagian tubuh pada foto hewan! Keempat, mainkan lima permainan seru cukup dengan menekan gambar pilihan yang besar tanpa batas waktu, dan kumpulkan bintang!';

export const InstructionsModal: React.FC<InstructionsModalProps> = ({
  isOpen,
  onClose,
  onStartAdventure,
}) => {
  useEffect(() => {
    if (isOpen) {
      audioEngine.speak(GUIDE_SPEECH);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const steps = [
    {
      num: '1',
      color: 'bg-emerald-600',
      title: 'Jelajahi Peta Desa Asri',
      desc: 'Tekan tombol lokasi bergambar di Peta Desa untuk mengunjungi Halaman Rumah, Kolam Ikan, Padang Rumput, Kandang Ayam, Pohon Besar, dan Kebun Bunga.',
    },
    {
      num: '2',
      color: 'bg-orange-500',
      title: 'Kenali 6 Hewan Asli & Tekan Bagian Tubuhnya',
      desc: 'Amati foto asli hewan berukuran besar. Tekan langsung titik bagian tubuh pada foto hewan, dengarkan suaranya, makanannya, tempat hidupnya, dan cara bergeraknya!',
    },
    {
      num: '3',
      color: 'bg-purple-600',
      title: 'Mainkan 5 Permainan Klik Gambar',
      desc: 'Jawab kuis Tebak Suara & Ciri, Bagian Tubuh, Makanan, Tempat Hidup, dan Cara Bergerak hanya dengan menekan pilihan gambar besar (tanpa geser/seret & tanpa batas waktu!).',
    },
    {
      num: '4',
      color: 'bg-sky-600',
      title: 'Kumpulkan Bintang & Lihat Ringkasan',
      desc: 'Setiap jawaban benar mendapat bintang emas dan tepuk tangan! Setelah keenam hewan ditemukan, buka halaman Selesai untuk melihat ringkasan lengkap.',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="petunjuk-title"
    >
      <div className="w-full max-w-4xl bg-amber-50 border-4 border-amber-800 rounded-3xl shadow-2xl overflow-hidden my-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 px-6 py-5 border-b-4 border-amber-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={ASSETS.pemandu}
              alt="Pemandu Desa"
              className="w-16 h-16 rounded-full object-cover object-top border-4 border-white shadow"
            />
            <div>
              <span className="inline-block bg-amber-950 text-yellow-300 text-xs font-black px-3 py-1 rounded-full uppercase">
                IPAS Fase B • Kelas III SDLB (Tunadaksa)
              </span>
              <h2
                id="petunjuk-title"
                className="font-display text-2xl sm:text-3xl font-bold text-slate-950 mt-1"
              >
                PETUNJUK PERMAINAN
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              audioEngine.speak(GUIDE_SPEECH);
            }}
            className="btn-tactile flex items-center gap-2 bg-white hover:bg-yellow-100 text-slate-950 font-extrabold text-base sm:text-lg px-5 py-3 rounded-2xl border-b-4 border-amber-700 shadow"
          >
            <Volume2 className="w-6 h-6 text-orange-600" />
            <span>DENGARKAN SUARA</span>
          </button>
        </div>

        {/* Steps Body */}
        <div className="p-5 sm:p-7 space-y-4 max-h-[65vh] overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {steps.map((step) => (
              <div
                key={step.num}
                className="bg-white border-3 border-amber-300 rounded-2xl p-4 sm:p-5 shadow-sm flex items-start gap-4"
              >
                <div
                  className={`${step.color} text-white font-display font-bold text-2xl w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow`}
                >
                  {step.num}
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900 mb-1">
                    {step.title}
                  </h3>
                  <p className="text-base font-semibold text-slate-700 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Accessibility Note for Teacher & Student */}
          <div className="bg-emerald-100 border-2 border-emerald-600 rounded-2xl p-4 flex items-start gap-3">
            <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5" />
            <p className="text-base sm:text-lg font-bold text-emerald-950">
              <span className="underline">Ramah Aksesibilitas & Pendampingan Guru:</span>{' '}
              Semua tombol berukuran besar, cukup sekali klik (tanpa geser/drag), tidak ada batas waktu, dan seluruh suara dapat diputar berulang kali sesuai kebutuhan anak.
            </p>
          </div>
        </div>

        {/* Footer Action Buttons */}
        <div className="bg-amber-100 px-6 py-4 border-t-4 border-amber-300 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onClose();
            }}
            className="btn-tactile flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-extrabold text-lg px-6 py-3.5 rounded-2xl border-b-4 border-slate-900 shadow"
          >
            <ArrowLeft className="w-6 h-6" />
            <span>KEMBALI</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onClose();
              onStartAdventure();
            }}
            className="btn-tactile flex items-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xl px-8 py-4 rounded-2xl border-b-4 border-emerald-900 shadow-lg"
          >
            <Play className="w-7 h-7 fill-white" />
            <span>MULAI PETUALANGAN</span>
            <Sparkles className="w-6 h-6 text-yellow-300" />
          </button>
        </div>
      </div>
    </div>
  );
};
