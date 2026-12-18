import { AnimalId, getAnimalById } from './animalsData';

export type GameType =
  | 'tebak-suara'
  | 'bagian-tubuh'
  | 'makanan'
  | 'tempat-hidup'
  | 'cara-bergerak';

export interface GameMeta {
  id: GameType;
  number: number;
  title: string;
  subtitle: string;
  badgeColor: string;
  cardBg: string;
  instruction: string;
}

export const GAMES_META: GameMeta[] = [
  {
    id: 'tebak-suara',
    number: 1,
    title: 'Tebak Suara & Ciri Hewan',
    subtitle: 'Dengarkan suara atau ciri hewan, lalu pilih fotonya!',
    badgeColor: 'bg-orange-500 border-orange-700',
    cardBg: 'from-orange-50 to-amber-100 border-orange-400',
    instruction:
      'Tekan tombol DENGARKAN SUARA untuk memutar suara atau ciri hewan. Lalu tekan foto hewan yang tepat!',
  },
  {
    id: 'bagian-tubuh',
    number: 2,
    title: 'Kenali Bagian Tubuh',
    subtitle: 'Pilih gambar bagian tubuh hewan yang ditanyakan!',
    badgeColor: 'bg-purple-600 border-purple-800',
    cardBg: 'from-purple-50 to-fuchsia-100 border-purple-400',
    instruction:
      'Perhatikan pertanyaan bagian tubuh hewan. Tekan salah satu dari tiga gambar bagian tubuh yang benar!',
  },
  {
    id: 'makanan',
    number: 3,
    title: 'Pasangkan Makanan Hewan',
    subtitle: 'Klik gambar makanan asli yang disukai hewan!',
    badgeColor: 'bg-emerald-600 border-emerald-800',
    cardBg: 'from-emerald-50 to-green-100 border-emerald-400',
    instruction:
      'Lihat foto hewan di layar. Tekan gambar makanan asli yang paling cocok untuk hewan tersebut!',
  },
  {
    id: 'tempat-hidup',
    number: 4,
    title: 'Di Mana Hewan Tinggal?',
    subtitle: 'Pilih foto tempat hidup yang tepat untuk setiap hewan!',
    badgeColor: 'bg-sky-600 border-sky-800',
    cardBg: 'from-sky-50 to-cyan-100 border-sky-400',
    instruction:
      'Setiap hewan punya rumah atau tempat tinggal. Tekan foto tempat hidup yang sesuai dengan hewannya!',
  },
  {
    id: 'cara-bergerak',
    number: 5,
    title: 'Cara Bergerak Hewan',
    subtitle: 'Apakah berjalan, melompat, berenang, atau terbang?',
    badgeColor: 'bg-rose-600 border-rose-800',
    cardBg: 'from-rose-50 to-pink-100 border-rose-400',
    instruction:
      'Amati hewan pada gambar! Tekan pilihan cara bergerak yang benar: berjalan, melompat, berenang, atau terbang!',
  },
];

// Game 1 Questions: Tebak Suara & Ciri Hewan
export interface SoundQuizQuestion {
  id: string;
  mode: 'acoustic-sound' | 'trait-clue';
  targetAnimalId: AnimalId;
  promptText: string;
  speechPrompt: string;
  visualClueBadge: string;
  hintText: string;
  options: AnimalId[];
}

export const SOUND_QUIZ_QUESTIONS: SoundQuizQuestion[] = [
  {
    id: 'sq-1',
    mode: 'acoustic-sound',
    targetAnimalId: 'kucing',
    promptText: 'Dengarkan suaranya! Hewan manakah yang bersuara seperti ini?',
    speechPrompt: 'Dengarkan suaranya baik-baik, lalu pilih gambar hewan yang sesuai!',
    visualClueBadge: '🔊 Suara: "Meong... Meong!"',
    hintText: 'Suara "Meong-meong" milik hewan berbulu halus yang tinggal di halaman rumah.',
    options: ['kucing', 'ikan', 'sapi'],
  },
  {
    id: 'sq-2',
    mode: 'acoustic-sound',
    targetAnimalId: 'sapi',
    promptText: 'Suara siapakah yang berat dan panjang di padang rumput ini?',
    speechPrompt: 'Dengarkan suara hewan ini! Hewan manakah yang memiliki suara tersebut?',
    visualClueBadge: '🔊 Suara: "Moooooo!"',
    hintText: 'Hewan ini bertubuh besar, bertanduk, dan suka makan rumput hijau.',
    options: ['ayam', 'sapi', 'kelinci'],
  },
  {
    id: 'sq-3',
    mode: 'acoustic-sound',
    targetAnimalId: 'ayam',
    promptText: 'Dengarkan suara di pagi hari ini! Hewan apakah itu?',
    speechPrompt: 'Dengarkan suara hewan di halaman kandang ini! Pilih gambar hewannya!',
    visualClueBadge: '🔊 Suara: "Petok-petok! Kukuruyuk!"',
    hintText: 'Hewan ini punya paruh, jengger merah di kepala, dan suka mematuk jagung.',
    options: ['burung', 'kucing', 'ayam'],
  },
  {
    id: 'sq-4',
    mode: 'acoustic-sound',
    targetAnimalId: 'burung',
    promptText: 'Merdu sekali kicauannya di atas pohon! Hewan manakah ini?',
    speechPrompt: 'Dengarkan kicauan merdu ini! Pilih foto hewan yang tepat!',
    visualClueBadge: '🔊 Suara: "Cuit-cuit-cuiiit!"',
    hintText: 'Hewan ini bertubuh mungil, punya sayap untuk terbang tinggi, dan tinggal di pohon besar.',
    options: ['ikan', 'burung', 'sapi'],
  },
  {
    id: 'sq-5',
    mode: 'trait-clue',
    targetAnimalId: 'ikan',
    promptText:
      'Hewan ini TIDAK memiliki suara khas di udara, punya sirip, dan hidup berenang di dalam kolam air. Hewan manakah itu?',
    speechPrompt:
      'Hewan ini tidak memiliki suara khas di udara, punya sirip, dan hidup berenang di dalam kolam air. Hewan manakah itu?',
    visualClueBadge: '💧 Ciri Hewan: Hidup di Air & Bersirip',
    hintText: 'Lihat hewan berwarna oranye keemasan yang berenang di dalam air kolam!',
    options: ['kucing', 'ikan', 'ayam'],
  },
  {
    id: 'sq-6',
    mode: 'trait-clue',
    targetAnimalId: 'kelinci',
    promptText:
      'Hewan ini umumnya tenang tidak bersuara keras, punya dua TELINGA PANJANG, dan suka melompat di kebun rumput. Hewan manakah itu?',
    speechPrompt:
      'Hewan ini umumnya tenang tidak bersuara keras, punya dua telinga panjang, dan suka melompat di kebun rumput. Hewan manakah itu?',
    visualClueBadge: '🌿 Ciri Hewan: Telinga Panjang & Suka Melompat',
    hintText: 'Perhatikan hewan berbulu putih-cokelat yang memiliki telinga panjang tegak di kebun bunga!',
    options: ['sapi', 'burung', 'kelinci'],
  },
];

// Game 2 Questions: Kenali Bagian Tubuh
export interface BodyPartQuizQuestion {
  id: string;
  animalId: AnimalId;
  questionText: string;
  targetPartId: string;
  optionPartIds: string[];
  hintText: string;
}

export const BODY_PART_QUIZ_QUESTIONS: BodyPartQuizQuestion[] = [
  {
    id: 'bp-1',
    animalId: 'kucing',
    questionText: 'Manakah bagian EKOR kucing?',
    targetPartId: 'ekor',
    optionPartIds: ['telinga', 'ekor', 'kaki'],
    hintText: 'Ekor kucing berbentuk panjang menjulang di bagian belakang tubuhnya.',
  },
  {
    id: 'bp-2',
    animalId: 'ikan',
    questionText: 'Manakah bagian SIRIP ikan?',
    targetPartId: 'sirip',
    optionPartIds: ['mulut', 'sirip', 'mata'],
    hintText: 'Sirip ikan tampak melebar di punggung atas tubuh ikan untuk mengatur arah berenang.',
  },
  {
    id: 'bp-3',
    animalId: 'sapi',
    questionText: 'Manakah bagian TANDUK sapi?',
    targetPartId: 'tanduk',
    optionPartIds: ['tanduk', 'kaki', 'ekor'],
    hintText: 'Tanduk sapi tumbuh melengkung kuat di bagian atas kepala sapi.',
  },
  {
    id: 'bp-4',
    animalId: 'ayam',
    questionText: 'Manakah bagian PARUH ayam?',
    targetPartId: 'paruh',
    optionPartIds: ['ekor', 'kaki', 'paruh'],
    hintText: 'Paruh ayam berbentuk runcing di bagian depan kepala untuk mematuk biji jagung.',
  },
  {
    id: 'bp-5',
    animalId: 'burung',
    questionText: 'Manakah bagian SAYAP burung?',
    targetPartId: 'sayap',
    optionPartIds: ['paruh', 'sayap', 'kaki'],
    hintText: 'Sayap burung berbulu indah di sisi badan burung dan digunakan untuk terbang.',
  },
  {
    id: 'bp-6',
    animalId: 'kelinci',
    questionText: 'Manakah bagian TELINGA PANJANG kelinci?',
    targetPartId: 'telinga_panjang',
    optionPartIds: ['kaki_belakang', 'ekor', 'telinga_panjang'],
    hintText: 'Telinga kelinci berbentuk panjang dan berdiri tegak di atas kepalanya.',
  },
];

// Game 3 Questions: Pasangkan Hewan dengan Makanannya
export interface FoodMatchQuestion {
  id: string;
  animalId: AnimalId;
  questionText: string;
  optionAnimalIds: AnimalId[]; // Each maps to that animal's food card
  hintText: string;
}

export const FOOD_MATCH_QUESTIONS: FoodMatchQuestion[] = [
  {
    id: 'fm-1',
    animalId: 'kucing',
    questionText: 'Makanan apakah yang disukai oleh KUCING?',
    optionAnimalIds: ['kucing', 'sapi', 'ayam'],
    hintText: 'Kucing sangat suka makan ikan segar dan makanan kucing!',
  },
  {
    id: 'fm-2',
    animalId: 'ikan',
    questionText: 'Apa makanan yang diberikan untuk IKAN di kolam?',
    optionAnimalIds: ['kelinci', 'ikan', 'burung'],
    hintText: 'Ikan di kolam diberi makan butiran pelet ikan yang mengapung di air.',
  },
  {
    id: 'fm-3',
    animalId: 'sapi',
    questionText: 'Makanan apakah yang dimakan SAPI di padang gembala?',
    optionAnimalIds: ['kucing', 'ikan', 'sapi'],
    hintText: 'Sapi suka memakan hamparan rumput hijau yang segar!',
  },
  {
    id: 'fm-4',
    animalId: 'ayam',
    questionText: 'Makanan apakah yang suka dipatuk oleh AYAM?',
    optionAnimalIds: ['ayam', 'kucing', 'sapi'],
    hintText: 'Ayam suka mematuk butiran jagung kuning dan biji-bijian!',
  },
  {
    id: 'fm-5',
    animalId: 'burung',
    questionText: 'Apa makanan kesukaan BURUNG di pepohonan?',
    optionAnimalIds: ['ikan', 'burung', 'kucing'],
    hintText: 'Burung di pohon suka memakan biji-bijian dan buah-buahan matang!',
  },
  {
    id: 'fm-6',
    animalId: 'kelinci',
    questionText: 'Makanan sehat apakah yang disukai KELINCI?',
    optionAnimalIds: ['ayam', 'ikan', 'kelinci'],
    hintText: 'Kelinci sangat suka mengunyah wortel, sayuran segar, dan rumput hijauan!',
  },
];

// Game 4 Questions: Di Mana Hewan Tinggal?
export interface HabitatQuizQuestion {
  id: string;
  animalId: AnimalId;
  questionText: string;
  optionAnimalIds: AnimalId[]; // Each maps to that animal's habitat photo & title
  hintText: string;
}

export const HABITAT_QUIZ_QUESTIONS: HabitatQuizQuestion[] = [
  {
    id: 'hq-1',
    animalId: 'kucing',
    questionText: 'Di manakah KUCING tinggal?',
    optionAnimalIds: ['ikan', 'kucing', 'burung'],
    hintText: 'Kucing hidup di darat, yaitu di rumah dan halaman rumah bersama kita.',
  },
  {
    id: 'hq-2',
    animalId: 'ikan',
    questionText: 'Di manakah tempat hidup IKAN?',
    optionAnimalIds: ['ikan', 'sapi', 'ayam'],
    hintText: 'Ikan bernapas di dalam air, jadi tempat hidupnya di air kolam atau sungai!',
  },
  {
    id: 'hq-3',
    animalId: 'sapi',
    questionText: 'Di manakah SAPI tinggal dan merumput?',
    optionAnimalIds: ['burung', 'ikan', 'sapi'],
    hintText: 'Sapi tinggal di kandang peternakan dan padang rumput yang hijau luas.',
  },
  {
    id: 'hq-4',
    animalId: 'ayam',
    questionText: 'Di manakah AYAM tinggal di desa?',
    optionAnimalIds: ['ayam', 'ikan', 'burung'],
    hintText: 'Ayam tinggal di kandang kayu atau bambu dan mencari makan di halaman kandang.',
  },
  {
    id: 'hq-5',
    animalId: 'burung',
    questionText: 'Di manakah BURUNG membuat sarang dan tinggal?',
    optionAnimalIds: ['ikan', 'burung', 'sapi'],
    hintText: 'Burung tinggal tinggi di dahan pepohonan yang rindang dan di dalam sarang.',
  },
  {
    id: 'hq-6',
    animalId: 'kelinci',
    questionText: 'Di manakah KELINCI hidup dan bermain?',
    optionAnimalIds: ['ikan', 'burung', 'kelinci'],
    hintText: 'Kelinci hidup di darat, di dalam kandang dan kebun berumput hijau.',
  },
];

// Game 5 Questions: Cara Bergerak Hewan (Additional game requested in Section 7!)
export interface MovementOption {
  id: string;
  label: string;
  sublabel: string;
  photo: string;
  emojiBadge: string;
}

export interface MovementQuizQuestion {
  id: string;
  animalId: AnimalId;
  questionText: string;
  correctOptionId: string;
  options: MovementOption[];
  hintText: string;
}

export const MOVEMENT_QUIZ_QUESTIONS: MovementQuizQuestion[] = [
  {
    id: 'mq-1',
    animalId: 'ikan',
    questionText: 'Bagaimanakah cara IKAN bergerak di dalam air kolam?',
    correctOptionId: 'berenang',
    hintText: 'Di dalam air, ikan menggerakkan sirip dan ekornya untuk berenang!',
    options: [
      {
        id: 'berenang',
        label: 'Berenang',
        sublabel: 'Meluncur di dalam air dengan sirip & ekor',
        photo: getAnimalById('ikan').movement.photo,
        emojiBadge: '🌊',
      },
      {
        id: 'terbang',
        label: 'Terbang',
        sublabel: 'Mengepakkan sayap tinggi di udara',
        photo: getAnimalById('burung').movement.photo,
        emojiBadge: '☁️',
      },
      {
        id: 'melompat',
        label: 'Melompat di Rumput',
        sublabel: 'Meloncat dengan kaki di darat',
        photo: getAnimalById('kelinci').movement.photo,
        emojiBadge: '🌿',
      },
    ],
  },
  {
    id: 'mq-2',
    animalId: 'burung',
    questionText: 'Bagaimanakah cara BURUNG berpindah dari satu pohon ke pohon lain?',
    correctOptionId: 'terbang',
    hintText: 'Burung memiliki sepasang sayap untuk terbang di udara dan kaki untuk bertengger!',
    options: [
      {
        id: 'berenang',
        label: 'Berenang di Air',
        sublabel: 'Hidup dan bergerak di dalam air',
        photo: getAnimalById('ikan').movement.photo,
        emojiBadge: '💧',
      },
      {
        id: 'terbang',
        label: 'Terbang & Bertengger',
        sublabel: 'Terbang dengan sayap & bertengger di dahan',
        photo: getAnimalById('burung').movement.photo,
        emojiBadge: '🕊️',
      },
      {
        id: 'berjalan4',
        label: 'Berjalan dengan 4 Kaki',
        sublabel: 'Melangkah di padang rumput',
        photo: getAnimalById('sapi').movement.photo,
        emojiBadge: '🌾',
      },
    ],
  },
  {
    id: 'mq-3',
    animalId: 'kelinci',
    questionText: 'Bagaimanakah cara KELINCI bergerak lincah di kebun bunga?',
    correctOptionId: 'melompat',
    hintText: 'Kaki belakang kelinci panjang dan kuat sehingga kelinci pandai berjalan dan melompat!',
    options: [
      {
        id: 'melompat',
        label: 'Berjalan & Melompat',
        sublabel: 'Melompat lincah dengan kaki belakang kuat',
        photo: getAnimalById('kelinci').movement.photo,
        emojiBadge: '🐾',
      },
      {
        id: 'berenang',
        label: 'Berenang di Kolam',
        sublabel: 'Menggunakan sirip di dalam air',
        photo: getAnimalById('ikan').movement.photo,
        emojiBadge: '🌊',
      },
      {
        id: 'terbang',
        label: 'Terbang Tinggi',
        sublabel: 'Terbang di angkasa dengan sayap',
        photo: getAnimalById('burung').movement.photo,
        emojiBadge: '☁️',
      },
    ],
  },
  {
    id: 'mq-4',
    animalId: 'sapi',
    questionText: 'Bagaimanakah cara SAPI bergerak di kandang dan padang rumput?',
    correctOptionId: 'berjalan',
    hintText: 'Sapi memiliki empat kaki yang kokoh untuk berjalan di padang rumput.',
    options: [
      {
        id: 'terbang',
        label: 'Terbang di Udara',
        sublabel: 'Menggunakan sayap di langit',
        photo: getAnimalById('burung').movement.photo,
        emojiBadge: '☁️',
      },
      {
        id: 'berenang',
        label: 'Berenang di Sungai',
        sublabel: 'Menggunakan sirip dan ekor ikan',
        photo: getAnimalById('ikan').movement.photo,
        emojiBadge: '💧',
      },
      {
        id: 'berjalan',
        label: 'Berjalan',
        sublabel: 'Melangkah mantap dengan empat kakinya',
        photo: getAnimalById('sapi').movement.photo,
        emojiBadge: '🌾',
      },
    ],
  },
  {
    id: 'mq-5',
    animalId: 'ayam',
    questionText: 'Bagaimanakah cara AYAM bergerak di halaman kandang?',
    correctOptionId: 'ayam_gerak',
    hintText: 'Ayam punya dua kaki dan sepasang sayap untuk berjalan, berlari, dan mengepakkan sayap!',
    options: [
      {
        id: 'ayam_gerak',
        label: 'Berjalan, Berlari & Kepak Sayap',
        sublabel: 'Berjalan, berlari & mengepakkan sayap',
        photo: getAnimalById('ayam').movement.photo,
        emojiBadge: '🪶',
      },
      {
        id: 'berenang',
        label: 'Berenang di Dasar Air',
        sublabel: 'Berenang terus di dalam kolam ikan',
        photo: getAnimalById('ikan').movement.photo,
        emojiBadge: '🌊',
      },
      {
        id: 'melompat_kelinci',
        label: 'Melompat dengan 4 Kaki',
        sublabel: 'Meloncat seperti kelinci berbulu',
        photo: getAnimalById('kelinci').movement.photo,
        emojiBadge: '🌿',
      },
    ],
  },
  {
    id: 'mq-6',
    animalId: 'kucing',
    questionText: 'Bagaimanakah cara KUCING bergerak saat bermain di halaman rumah?',
    correctOptionId: 'kucing_gerak',
    hintText: 'Kucing sangat tangkas berjalan, berlari cepat, dan melompat dengan empat kakinya!',
    options: [
      {
        id: 'berenang',
        label: 'Berenang dengan Sirip',
        sublabel: 'Hidup di dalam air kolam',
        photo: getAnimalById('ikan').movement.photo,
        emojiBadge: '💧',
      },
      {
        id: 'kucing_gerak',
        label: 'Berjalan, Berlari & Melompat',
        sublabel: 'Bergerak lincah dengan empat kakinya',
        photo: getAnimalById('kucing').movement.photo,
        emojiBadge: '🐾',
      },
      {
        id: 'terbang',
        label: 'Terbang dengan Sayap',
        sublabel: 'Terbang tinggi di atas pohon besar',
        photo: getAnimalById('burung').movement.photo,
        emojiBadge: '🕊️',
      },
    ],
  },
];
