import kucingImg from '../assets/animals/kucing.jpg';
import ikanImg from '../assets/animals/ikan.jpg';
import sapiImg from '../assets/animals/sapi.jpg';
import ayamImg from '../assets/animals/ayam.jpg';
import burungImg from '../assets/animals/burung.jpg';
import kelinciImg from '../assets/animals/kelinci.jpg';
import desaPanoramaImg from '../assets/desa-panorama.jpg';
import pemanduImg from '../assets/pemandu.jpg';

export type AnimalId = 'kucing' | 'ikan' | 'sapi' | 'ayam' | 'burung' | 'kelinci';

export interface BodyPartItem {
  id: string;
  name: string;
  speechTitle: string;
  description: string;
  x: number; // Hotspot dot X% on animal photo
  y: number; // Hotspot dot Y% on animal photo
  labelX: number; // Callout badge X%
  labelY: number; // Callout badge Y%
  zoomScale?: number;
}

export interface AnimalData {
  id: AnimalId;
  name: string;
  locationName: string;
  locationShort: string;
  mapPosition: { x: number; y: number }; // % on desa-panorama.jpg
  accentColor: string;
  badgeBg: string;
  buttonBg: string;
  photo: string;
  aspectClass: string; // 'aspect-square' or 'aspect-[4/3]'
  idleAnimClass: string;
  moveAnimClass: string;
  guideIntro: string;
  soundInfo: {
    hasDistinctHumanAudibleSound: boolean;
    soundLabel: string;
    description: string;
    speechText: string;
    extraButtons?: { label: string; variant: 'petok' | 'kukuruyuk'; speech: string }[];
  };
  bodyPartsListText: string;
  bodyParts: BodyPartItem[];
  food: {
    title: string;
    shortLabel: string;
    description: string;
    photo: string;
    speechText: string;
  };
  habitat: {
    title: string;
    shortLabel: string;
    description: string;
    photo: string;
    speechText: string;
  };
  movement: {
    title: string;
    shortLabel: string;
    actions: string[];
    description: string;
    photo: string;
    speechText: string;
  };
}

export const ASSETS = {
  desaPanorama: desaPanoramaImg,
  pemandu: pemanduImg,
};

export const ANIMALS: AnimalData[] = [
  {
    id: 'kucing',
    name: 'KUCING',
    locationName: 'Halaman Rumah',
    locationShort: 'Halaman Rumah',
    mapPosition: { x: 45, y: 54 },
    accentColor: '#f97316', // Oranye cerah
    badgeBg: 'bg-orange-500',
    buttonBg: 'bg-orange-500 hover:bg-orange-600 border-orange-700',
    photo: kucingImg,
    aspectClass: 'aspect-square',
    idleAnimClass: 'animate-animal-breathe',
    moveAnimClass: 'animate-animal-hop',
    guideIntro:
      'Halo teman-teman! Di halaman rumah desa, kita bertemu Kucing yang lucu dan jinak. Yuk kita kenali bagian tubuh, suara, makanan, tempat hidup, dan cara bergeraknya!',
    soundInfo: {
      hasDistinctHumanAudibleSound: true,
      soundLabel: 'Meong - Meong!',
      description: 'Kucing bersuara "Meong-meong" saat menyapa, bermain, atau meminta makanan.',
      speechText: 'Suara kucing adalah meong, meong!',
    },
    bodyPartsListText: 'Kepala, mata, telinga, hidung, mulut, badan, kaki, dan ekor.',
    bodyParts: [
      {
        id: 'kepala',
        name: 'Kepala',
        speechTitle: 'Kepala. Ini adalah kepala kucing.',
        description: 'Pada kepala kucing terdapat mata, telinga, hidung, mulut, dan kumis peraba.',
        x: 22,
        y: 35,
        labelX: 16,
        labelY: 15,
        zoomScale: 320,
      },
      {
        id: 'telinga',
        name: 'Telinga',
        speechTitle: 'Telinga. Ini adalah telinga kucing.',
        description: 'Telinga kucing berbentuk segitiga tegak dan sangat peka mendengar suara.',
        x: 30,
        y: 33,
        labelX: 44,
        labelY: 15,
        zoomScale: 380,
      },
      {
        id: 'mata',
        name: 'Mata',
        speechTitle: 'Mata. Ini adalah mata kucing.',
        description: 'Mata kucing tajam dan dapat melihat dengan jelas meskipun di tempat agak gelap.',
        x: 26,
        y: 41,
        labelX: 10,
        labelY: 32,
        zoomScale: 420,
      },
      {
        id: 'hidung',
        name: 'Hidung',
        speechTitle: 'Hidung. Ini adalah hidung kucing.',
        description: 'Hidung kucing berwarna merah muda untuk mencium aroma ikan dan makanan.',
        x: 21.5,
        y: 45.5,
        labelX: 10,
        labelY: 47,
        zoomScale: 440,
      },
      {
        id: 'mulut',
        name: 'Mulut',
        speechTitle: 'Mulut. Ini adalah mulut kucing.',
        description: 'Mulut kucing digunakan untuk makan ikan, minum air, dan bersuara meong.',
        x: 22,
        y: 48.5,
        labelX: 12,
        labelY: 63,
        zoomScale: 420,
      },
      {
        id: 'badan',
        name: 'Badan',
        speechTitle: 'Badan. Ini adalah badan kucing.',
        description: 'Badan kucing lentur dan diselimuti bulu yang halus serta hangat.',
        x: 55,
        y: 50,
        labelX: 62,
        labelY: 23,
        zoomScale: 260,
      },
      {
        id: 'kaki',
        name: 'Kaki',
        speechTitle: 'Kaki. Ini adalah kaki kucing.',
        description: 'Kucing memiliki empat kaki untuk berjalan pelan, berlari cepat, dan melompat.',
        x: 37,
        y: 78,
        labelX: 38,
        labelY: 91,
        zoomScale: 320,
      },
      {
        id: 'ekor',
        name: 'Ekor',
        speechTitle: 'Ekor. Ini adalah ekor kucing.',
        description: 'Ekor kucing yang panjang membantu menjaga keseimbangan tubuh saat melompat.',
        x: 88,
        y: 24,
        labelX: 84,
        labelY: 11,
        zoomScale: 300,
      },
    ],
    food: {
      title: 'Ikan dan Makanan Kucing',
      shortLabel: 'Ikan & Makanan Kucing',
      description: 'Kucing suka makan ikan segar, ikan matang, dan makanan khusus kucing yang bergizi.',
      photo:
        'https://images.pexels.com/photos/39118581/pexels-photo-39118581.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      speechText: 'Makanan kucing adalah ikan dan makanan kucing.',
    },
    habitat: {
      title: 'Rumah atau Lingkungan Darat',
      shortLabel: 'Rumah & Lingkungan Darat',
      description: 'Kucing tinggal di darat, terutama di rumah dan halaman rumah bersama manusia.',
      photo:
        'https://images.pexels.com/photos/27567060/pexels-photo-27567060.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      speechText: 'Tempat hidup kucing adalah di rumah atau lingkungan darat.',
    },
    movement: {
      title: 'Berjalan, Berlari, dan Melompat',
      shortLabel: 'Berjalan, Berlari & Melompat',
      actions: ['Berjalan', 'Berlari', 'Melompat'],
      description: 'Dengan empat kakinya yang lincah, kucing bergerak dengan berjalan, berlari, dan melompat.',
      photo:
        'https://images.pexels.com/photos/39705288/pexels-photo-39705288.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      speechText: 'Cara bergerak kucing adalah berjalan, berlari, dan melompat.',
    },
  },

  {
    id: 'ikan',
    name: 'IKAN',
    locationName: 'Kolam Ikan',
    locationShort: 'Kolam Ikan',
    mapPosition: { x: 57, y: 74 },
    accentColor: '#0284c7', // Biru air cerah
    badgeBg: 'bg-sky-600',
    buttonBg: 'bg-sky-600 hover:bg-sky-700 border-sky-800',
    photo: ikanImg,
    aspectClass: 'aspect-square',
    idleAnimClass: 'animate-animal-swim',
    moveAnimClass: 'animate-animal-swim',
    guideIntro:
      'Lihat air kolam yang jernih ini! Di dalam kolam desa ada Ikan berwarna oranye keemasan yang lincah berenang. Ayo kita pelajari bersama!',
    soundInfo: {
      hasDistinctHumanAudibleSound: false,
      soundLabel: 'Tidak Bersuara Khas di Udara',
      description:
        'Ikan hidup di dalam air dan tidak memiliki suara khas yang biasa terdengar oleh telinga manusia. Kita hanya mendengar gemericik air kolam saat ikan berenang.',
      speechText:
        'Ikan hidup di air dan tidak memiliki suara khas yang biasa terdengar manusia.',
    },
    bodyPartsListText: 'Kepala, mata, mulut, badan, sirip, dan ekor.',
    bodyParts: [
      {
        id: 'kepala',
        name: 'Kepala',
        speechTitle: 'Kepala. Ini adalah kepala ikan.',
        description: 'Pada kepala ikan terdapat mata, mulut, dan tutup insang untuk bernapas di air.',
        x: 22,
        y: 44,
        labelX: 24,
        labelY: 20,
        zoomScale: 330,
      },
      {
        id: 'mata',
        name: 'Mata',
        speechTitle: 'Mata. Ini adalah mata ikan.',
        description: 'Mata ikan berbentuk bulat untuk melihat makanan dan keadaan di dalam air.',
        x: 16.5,
        y: 49.5,
        labelX: 13,
        labelY: 34,
        zoomScale: 420,
      },
      {
        id: 'mulut',
        name: 'Mulut',
        speechTitle: 'Mulut. Ini adalah mulut ikan.',
        description: 'Mulut ikan di bagian ujung depan digunakan untuk menangkap pelet makanan dan aliran air.',
        x: 9.5,
        y: 52,
        labelX: 15,
        labelY: 72,
        zoomScale: 420,
      },
      {
        id: 'sirip',
        name: 'Sirip',
        speechTitle: 'Sirip. Ini adalah sirip ikan.',
        description: 'Sirip ikan berfungsi menjaga keseimbangan dan mengatur arah gerak saat berenang.',
        x: 50,
        y: 33,
        labelX: 55,
        labelY: 14,
        zoomScale: 320,
      },
      {
        id: 'badan',
        name: 'Badan',
        speechTitle: 'Badan. Ini adalah badan ikan.',
        description: 'Badan ikan ramping dan ditutupi sisik berkilau agar mudah meluncur di dalam air.',
        x: 45,
        y: 50,
        labelX: 48,
        labelY: 83,
        zoomScale: 260,
      },
      {
        id: 'ekor',
        name: 'Ekor',
        speechTitle: 'Ekor. Ini adalah ekor ikan.',
        description: 'Ekor ikan dikibaskan ke kanan dan ke kiri untuk mendorong tubuh maju saat berenang.',
        x: 84,
        y: 50,
        labelX: 83,
        labelY: 23,
        zoomScale: 300,
      },
    ],
    food: {
      title: 'Pelet atau Makanan Ikan',
      shortLabel: 'Pelet Ikan',
      description: 'Ikan di kolam desa diberi makan butiran pelet atau makanan khusus ikan yang mengapung di air.',
      photo:
        'https://images.pexels.com/photos/36186523/pexels-photo-36186523.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      speechText: 'Makanan ikan adalah pelet atau makanan ikan.',
    },
    habitat: {
      title: 'Air, Kolam, atau Sungai',
      shortLabel: 'Air, Kolam & Sungai',
      description: 'Ikan hidup di lingkungan perairan seperti kolam ikan desa, sungai, danau, atau akuarium.',
      photo:
        'https://images.pexels.com/photos/32072434/pexels-photo-32072434.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      speechText: 'Tempat hidup ikan adalah di air, kolam, atau sungai.',
    },
    movement: {
      title: 'Berenang',
      shortLabel: 'Berenang di Air',
      actions: ['Berenang'],
      description: 'Ikan bergerak dengan cara berenang di dalam air menggunakan sirip dan ekornya.',
      photo:
        'https://images.pexels.com/photos/9580802/pexels-photo-9580802.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      speechText: 'Cara bergerak ikan adalah berenang di dalam air.',
    },
  },

  {
    id: 'sapi',
    name: 'SAPI',
    locationName: 'Padang Rumput / Kandang',
    locationShort: 'Padang Rumput & Kandang',
    mapPosition: { x: 16, y: 63 },
    accentColor: '#b45309', // Cokelat keemasan hangat
    badgeBg: 'bg-amber-700',
    buttonBg: 'bg-amber-700 hover:bg-amber-800 border-amber-900',
    photo: sapiImg,
    aspectClass: 'aspect-square',
    idleAnimClass: 'animate-animal-breathe',
    moveAnimClass: 'animate-animal-walk',
    guideIntro:
      'Wah, di padang rumput dekat kandang ada Sapi yang bertubuh besar dan sehat! Sapi sedang menikmati rumput hijau segar. Yuk kita kenali bagian tubuhnya!',
    soundInfo: {
      hasDistinctHumanAudibleSound: true,
      soundLabel: 'Moooo!',
      description: 'Sapi mengeluarkan suara berat dan panjang "Moooo!" dari kandang maupun padang rumput.',
      speechText: 'Suara sapi adalah Moooo!',
    },
    bodyPartsListText: 'Kepala, mata, telinga, tanduk, badan, kaki, dan ekor.',
    bodyParts: [
      {
        id: 'tanduk',
        name: 'Tanduk',
        speechTitle: 'Tanduk. Ini adalah tanduk sapi.',
        description: 'Tanduk sapi tumbuh kuat dan melengkung di bagian atas kepala sapi.',
        x: 25.5,
        y: 31,
        labelX: 28,
        labelY: 13,
        zoomScale: 370,
      },
      {
        id: 'kepala',
        name: 'Kepala',
        speechTitle: 'Kepala. Ini adalah kepala sapi.',
        description: 'Pada kepala sapi terdapat tanduk, mata, telinga, serta moncong hidung dan mulut.',
        x: 16,
        y: 41,
        labelX: 12,
        labelY: 23,
        zoomScale: 320,
      },
      {
        id: 'mata',
        name: 'Mata',
        speechTitle: 'Mata. Ini adalah mata sapi.',
        description: 'Mata sapi besar dan teduh untuk melihat keadaan di sekitar padang rumput.',
        x: 21,
        y: 39.5,
        labelX: 12,
        labelY: 57,
        zoomScale: 420,
      },
      {
        id: 'telinga',
        name: 'Telinga',
        speechTitle: 'Telinga. Ini adalah telinga sapi.',
        description: 'Telinga sapi berada di samping kepala dan dapat bergerak mendengar suara.',
        x: 28.5,
        y: 36,
        labelX: 46,
        labelY: 18,
        zoomScale: 380,
      },
      {
        id: 'badan',
        name: 'Badan',
        speechTitle: 'Badan. Ini adalah badan sapi.',
        description: 'Badan sapi berukuran besar, kuat, dan menghasilkan susu serta daging yang bermanfaat.',
        x: 56,
        y: 49,
        labelX: 65,
        labelY: 22,
        zoomScale: 240,
      },
      {
        id: 'kaki',
        name: 'Kaki',
        speechTitle: 'Kaki. Ini adalah kaki sapi.',
        description: 'Sapi memiliki empat kaki kokoh berkuku belah untuk menopang tubuh dan berjalan.',
        x: 43,
        y: 76,
        labelX: 43,
        labelY: 91,
        zoomScale: 300,
      },
      {
        id: 'ekor',
        name: 'Ekor',
        speechTitle: 'Ekor. Ini adalah ekor sapi.',
        description: 'Ekor sapi panjang berujung rambut tebal untuk mengibas lalat dan serangga.',
        x: 89,
        y: 60,
        labelX: 85,
        labelY: 27,
        zoomScale: 290,
      },
    ],
    food: {
      title: 'Rumput Segar',
      shortLabel: 'Rumput Hijau',
      description: 'Sapi adalah hewan pemakan tumbuhan yang sangat menyukai rumput hijau segar dan dedaunan.',
      photo:
        'https://images.pexels.com/photos/16101561/pexels-photo-16101561.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      speechText: 'Makanan sapi adalah rumput hijau yang segar.',
    },
    habitat: {
      title: 'Kandang dan Padang Rumput',
      shortLabel: 'Kandang & Padang Rumput',
      description: 'Sapi dipelihara peternak desa di dalam kandang yang bersih dan digembalakan di padang rumput.',
      photo:
        'https://images.pexels.com/photos/17413267/pexels-photo-17413267.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      speechText: 'Tempat hidup sapi adalah di kandang dan padang rumput.',
    },
    movement: {
      title: 'Berjalan',
      shortLabel: 'Berjalan dengan 4 Kaki',
      actions: ['Berjalan'],
      description: 'Sapi bergerak dengan cara berjalan mantap menggunakan keempat kakinya yang kuat.',
      photo: sapiImg,
      speechText: 'Cara bergerak sapi adalah berjalan dengan keempat kakinya.',
    },
  },

  {
    id: 'ayam',
    name: 'AYAM',
    locationName: 'Halaman Kandang',
    locationShort: 'Halaman Kandang',
    mapPosition: { x: 29, y: 82 },
    accentColor: '#dc2626', // Merah cerah kontras
    badgeBg: 'bg-red-600',
    buttonBg: 'bg-red-600 hover:bg-red-700 border-red-800',
    photo: ayamImg,
    aspectClass: 'aspect-[4/3]',
    idleAnimClass: 'animate-animal-breathe',
    moveAnimClass: 'animate-animal-flap',
    guideIntro:
      'Di halaman kandang bambu ini kita menemukan Ayam kampung yang gagah! Setiap pagi ayam berkokok membangunkan warga desa. Yuk kita amati!',
    soundInfo: {
      hasDistinctHumanAudibleSound: true,
      soundLabel: 'Petok-petok & Kukuruyuk!',
      description:
        'Ayam betina bersuara "Petok-petok!", sedangkan ayam jantan berkokok nyaring "Kukuruyuk!" terutama di pagi hari.',
      speechText: 'Suara ayam adalah petok-petok, dan ayam jantan berkokok kukuruyuk!',
      extraButtons: [
        { label: 'Suara Petok-petok', variant: 'petok', speech: 'Suara ayam: petok, petok!' },
        { label: 'Suara Kukuruyuk', variant: 'kukuruyuk', speech: 'Suara ayam jantan: kukuruyuk!' },
      ],
    },
    bodyPartsListText: 'Kepala, mata, paruh, sayap, badan, kaki, dan ekor.',
    bodyParts: [
      {
        id: 'kepala',
        name: 'Kepala',
        speechTitle: 'Kepala. Ini adalah kepala ayam.',
        description: 'Di atas kepala ayam terdapat jengger berwarna merah cerah.',
        x: 29,
        y: 15,
        labelX: 46,
        labelY: 10,
        zoomScale: 360,
      },
      {
        id: 'mata',
        name: 'Mata',
        speechTitle: 'Mata. Ini adalah mata ayam.',
        description: 'Mata ayam berada di sisi kepala untuk melihat biji jagung di tanah.',
        x: 29.5,
        y: 20,
        labelX: 15,
        labelY: 12,
        zoomScale: 420,
      },
      {
        id: 'paruh',
        name: 'Paruh',
        speechTitle: 'Paruh. Ini adalah paruh ayam.',
        description: 'Paruh ayam keras dan runcing untuk mematuk jagung serta biji-bijian.',
        x: 24,
        y: 22.5,
        labelX: 13,
        labelY: 29,
        zoomScale: 420,
      },
      {
        id: 'badan',
        name: 'Badan',
        speechTitle: 'Badan. Ini adalah badan ayam.',
        description: 'Badan ayam diselimuti bulu berwarna indah agar tetap hangat.',
        x: 34,
        y: 47,
        labelX: 15,
        labelY: 53,
        zoomScale: 280,
      },
      {
        id: 'sayap',
        name: 'Sayap',
        speechTitle: 'Sayap. Ini adalah sayap ayam.',
        description: 'Sayap ayam berada di sisi badan dan dapat dikepakkan saat melompat rendah.',
        x: 47,
        y: 55,
        labelX: 56,
        labelY: 24,
        zoomScale: 300,
      },
      {
        id: 'kaki',
        name: 'Kaki',
        speechTitle: 'Kaki. Ini adalah kaki ayam.',
        description: 'Ayam memiliki dua kaki bercakar untuk berjalan, berlari, dan mengais tanah.',
        x: 53.5,
        y: 83,
        labelX: 30,
        labelY: 89,
        zoomScale: 310,
      },
      {
        id: 'ekor',
        name: 'Ekor',
        speechTitle: 'Ekor. Ini adalah ekor ayam.',
        description: 'Bulu ekor ayam jantan panjang dan melengkung indah berkilau.',
        x: 78,
        y: 43,
        labelX: 83,
        labelY: 15,
        zoomScale: 270,
      },
    ],
    food: {
      title: 'Jagung dan Biji-bijian',
      shortLabel: 'Jagung & Biji-bijian',
      description: 'Ayam suka mematuk butiran jagung kuning, beras, dedak, dan biji-bijian di halaman.',
      photo:
        'https://images.pexels.com/photos/17442637/pexels-photo-17442637.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      speechText: 'Makanan ayam adalah jagung dan biji-bijian.',
    },
    habitat: {
      title: 'Kandang dan Halaman',
      shortLabel: 'Kandang & Halaman',
      description: 'Ayam tinggal di kandang ayam saat malam hari dan mencari makan di halaman desa saat siang hari.',
      photo:
        'https://images.pexels.com/photos/8244158/pexels-photo-8244158.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      speechText: 'Tempat hidup ayam adalah di kandang dan halaman.',
    },
    movement: {
      title: 'Berjalan, Berlari, dan Mengepakkan Sayap',
      shortLabel: 'Berjalan, Berlari & Kepak Sayap',
      actions: ['Berjalan', 'Berlari', 'Mengepakkan Sayap'],
      description: 'Ayam bergerak dengan berjalan, berlari cepat dengan dua kakinya, serta mengepakkan sayap.',
      photo:
        'https://images.pexels.com/photos/39924432/pexels-photo-39924432.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      speechText: 'Cara bergerak ayam adalah berjalan, berlari, dan mengepakkan sayap.',
    },
  },

  {
    id: 'burung',
    name: 'BURUNG',
    locationName: 'Pohon Besar',
    locationShort: 'Pohon Besar',
    mapPosition: { x: 69, y: 34 },
    accentColor: '#16a34a', // Hijau daun segar
    badgeBg: 'bg-green-600',
    buttonBg: 'bg-green-600 hover:bg-green-700 border-green-800',
    photo: burungImg,
    aspectClass: 'aspect-[4/3]',
    idleAnimClass: 'animate-animal-breathe',
    moveAnimClass: 'animate-animal-fly',
    guideIntro:
      'Coba dengarkan suara merdu di atas Pohon Besar itu! Ada Burung bersayap indah yang sedang bertengger di dahan. Yuk kita kenali!',
    soundInfo: {
      hasDistinctHumanAudibleSound: true,
      soundLabel: 'Cuit-cuit! (Kicauan Burung)',
      description: 'Burung berkicau merdu "Cuit-cuit!" di atas pepohonan desa terutama pada pagi dan sore hari.',
      speechText: 'Suara burung adalah cuit-cuit atau kicauan burung yang merdu!',
    },
    bodyPartsListText: 'Kepala, mata, paruh, sayap, badan, kaki, dan ekor.',
    bodyParts: [
      {
        id: 'kepala',
        name: 'Kepala',
        speechTitle: 'Kepala. Ini adalah kepala burung.',
        description: 'Kepala burung mungil dan lincah menoleh untuk mengamati sekitar pohon.',
        x: 49,
        y: 25,
        labelX: 54,
        labelY: 10,
        zoomScale: 370,
      },
      {
        id: 'mata',
        name: 'Mata',
        speechTitle: 'Mata. Ini adalah mata burung.',
        description: 'Mata burung tajam melihat buah-buahan matang dan biji-bijian dari kejauhan.',
        x: 46.8,
        y: 29,
        labelX: 28,
        labelY: 13,
        zoomScale: 430,
      },
      {
        id: 'paruh',
        name: 'Paruh',
        speechTitle: 'Paruh. Ini adalah paruh burung.',
        description: 'Paruh burung digunakan untuk mengambil biji-bijian, buah, dan menyusun sarang.',
        x: 39.5,
        y: 30,
        labelX: 16,
        labelY: 31,
        zoomScale: 420,
      },
      {
        id: 'badan',
        name: 'Badan',
        speechTitle: 'Badan. Ini adalah badan burung.',
        description: 'Badan burung ringan dan ditutupi bulu halus berwarna kuning kehijauan.',
        x: 48,
        y: 50,
        labelX: 20,
        labelY: 53,
        zoomScale: 300,
      },
      {
        id: 'sayap',
        name: 'Sayap',
        speechTitle: 'Sayap. Ini adalah sayap burung.',
        description: 'Burung mengepakkan sepasang sayapnya untuk terbang tinggi di langit desa.',
        x: 61,
        y: 48,
        labelX: 83,
        labelY: 27,
        zoomScale: 310,
      },
      {
        id: 'kaki',
        name: 'Kaki',
        speechTitle: 'Kaki. Ini adalah kaki burung.',
        description: 'Jari kaki burung mencengkeram ranting pohon dengan kuat saat bertengger.',
        x: 52,
        y: 69,
        labelX: 35,
        labelY: 88,
        zoomScale: 360,
      },
      {
        id: 'ekor',
        name: 'Ekor',
        speechTitle: 'Ekor. Ini adalah ekor burung.',
        description: 'Ekor burung membantu mengemudikan arah dan menjaga keseimbangan ketika terbang.',
        x: 81,
        y: 76,
        labelX: 85,
        labelY: 56,
        zoomScale: 320,
      },
    ],
    food: {
      title: 'Biji-bijian dan Buah-buahan',
      shortLabel: 'Biji-bijian & Buah',
      description: 'Sesuai jenisnya, burung pemakan tumbuhan menyukai biji-bijian serta buah-buahan segar di pohon.',
      photo:
        'https://images.pexels.com/photos/9901533/pexels-photo-9901533.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      speechText: 'Makanan burung adalah biji-bijian atau buah-buahan.',
    },
    habitat: {
      title: 'Pepohonan dan Sarang',
      shortLabel: 'Pepohonan & Sarang',
      description: 'Burung hidup di dahan pepohonan yang rindang dan membuat sarang dari ranting serta daun kering.',
      photo:
        'https://images.pexels.com/photos/14199335/pexels-photo-14199335.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      speechText: 'Tempat hidup burung adalah di pepohonan dan sarang.',
    },
    movement: {
      title: 'Terbang dan Bertengger',
      shortLabel: 'Terbang & Bertengger',
      actions: ['Terbang', 'Bertengger'],
      description: 'Burung terbang di udara menggunakan sayapnya dan bertengger di dahan pohon dengan kakinya.',
      photo:
        'https://images.pexels.com/photos/38088483/pexels-photo-38088483.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      speechText: 'Cara bergerak burung adalah terbang dan bertengger di dahan pohon.',
    },
  },

  {
    id: 'kelinci',
    name: 'KELINCI',
    locationName: 'Kebun Bunga dan Rumput',
    locationShort: 'Kebun Bunga & Rumput',
    mapPosition: { x: 47, y: 86 },
    accentColor: '#9333ea', // Ungu cerah kontras
    badgeBg: 'bg-purple-600',
    buttonBg: 'bg-purple-600 hover:bg-purple-700 border-purple-800',
    photo: kelinciImg,
    aspectClass: 'aspect-square',
    idleAnimClass: 'animate-animal-breathe',
    moveAnimClass: 'animate-animal-hop',
    guideIntro:
      'Lihat di dekat Kebun Bunga dan Rumput hijau! Ada Kelinci bertelinga panjang dengan bulu lembut yang suka melompat-lompat. Ayo kita kenali!',
    soundInfo: {
      hasDistinctHumanAudibleSound: false,
      soundLabel: 'Tenang / Decitan Lembut',
      description:
        'Kelinci umumnya adalah hewan yang tenang dan tidak bersuara keras. Sesekali kelinci hanya mengeluarkan suara decitan lembut yang pelan.',
      speechText:
        'Kelinci umumnya tenang dan tidak bersuara keras, terkadang mengeluarkan suara decitan lembut.',
    },
    bodyPartsListText:
      'Kepala, mata, telinga panjang, hidung, mulut, badan, kaki depan, kaki belakang, dan ekor.',
    bodyParts: [
      {
        id: 'telinga_panjang',
        name: 'Telinga Panjang',
        speechTitle: 'Telinga. Ini adalah telinga kelinci.',
        description: 'Kelinci memiliki sepasang telinga panjang yang tegak untuk mendengar suara dengan sangat baik.',
        x: 42,
        y: 25,
        labelX: 49,
        labelY: 11,
        zoomScale: 310,
      },
      {
        id: 'kepala',
        name: 'Kepala',
        speechTitle: 'Kepala. Ini adalah kepala kelinci.',
        description: 'Pada kepala kelinci terdapat telinga panjang, mata bulat, hidung mungil, dan mulut.',
        x: 28,
        y: 33,
        labelX: 18,
        labelY: 15,
        zoomScale: 330,
      },
      {
        id: 'mata',
        name: 'Mata',
        speechTitle: 'Mata. Ini adalah mata kelinci.',
        description: 'Mata kelinci bulat dan jernih di sisi kepala untuk melihat ke berbagai arah.',
        x: 32.8,
        y: 37.5,
        labelX: 11,
        labelY: 30,
        zoomScale: 420,
      },
      {
        id: 'hidung',
        name: 'Hidung',
        speechTitle: 'Hidung. Ini adalah hidung kelinci.',
        description: 'Hidung kelinci sering bergerak-gerak lucu saat mencium bau sayuran segar.',
        x: 21.8,
        y: 45.5,
        labelX: 11,
        labelY: 46,
        zoomScale: 440,
      },
      {
        id: 'mulut',
        name: 'Mulut',
        speechTitle: 'Mulut. Ini adalah mulut kelinci.',
        description: 'Mulut kelinci memiliki gigi seri untuk mengerat wortel, sayuran, dan rumput.',
        x: 22.5,
        y: 49.5,
        labelX: 12,
        labelY: 62,
        zoomScale: 420,
      },
      {
        id: 'badan',
        name: 'Badan',
        speechTitle: 'Badan. Ini adalah badan kelinci.',
        description: 'Badan kelinci bulat menggemaskan dan ditutupi bulu yang sangat halus.',
        x: 62,
        y: 52,
        labelX: 74,
        labelY: 25,
        zoomScale: 260,
      },
      {
        id: 'kaki_depan',
        name: 'Kaki Depan',
        speechTitle: 'Kaki Depan. Ini adalah kaki depan kelinci.',
        description: 'Kaki depan kelinci berukuran lebih pendek untuk menumpu tubuh saat mendarat dan berjalan.',
        x: 39.5,
        y: 78,
        labelX: 28,
        labelY: 91,
        zoomScale: 330,
      },
      {
        id: 'kaki_belakang',
        name: 'Kaki Belakang',
        speechTitle: 'Kaki Belakang. Ini adalah kaki belakang kelinci.',
        description: 'Kaki belakang kelinci lebih panjang dan kuat untuk menolak tanah saat melompat jauh!',
        x: 65,
        y: 82.5,
        labelX: 64,
        labelY: 92,
        zoomScale: 310,
      },
      {
        id: 'ekor',
        name: 'Ekor',
        speechTitle: 'Ekor. Ini adalah ekor kelinci.',
        description: 'Ekor kelinci pendek, bulat seperti bola kapas putih di bagian belakang tubuhnya.',
        x: 89.5,
        y: 71.5,
        labelX: 88,
        labelY: 47,
        zoomScale: 370,
      },
    ],
    food: {
      title: 'Rumput, Sayuran, dan Hijauan',
      shortLabel: 'Rumput & Sayuran',
      description: 'Kelinci sangat menyukai sayuran segar seperti wortel, kangkung, sawi, serta rumput hijauan.',
      photo:
        'https://images.pexels.com/photos/37408656/pexels-photo-37408656.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      speechText: 'Makanan kelinci adalah rumput, sayuran, dan hijauan.',
    },
    habitat: {
      title: 'Kandang dan Lingkungan Darat',
      shortLabel: 'Kandang & Kebun Darat',
      description: 'Kelinci hidup di darat, baik di dalam kandang yang nyaman maupun di halaman kebun berumput.',
      photo:
        'https://images.pexels.com/photos/1131453/pexels-photo-1131453.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      speechText: 'Tempat hidup kelinci adalah di kandang dan lingkungan darat.',
    },
    movement: {
      title: 'Berjalan dan Melompat',
      shortLabel: 'Berjalan & Melompat',
      actions: ['Berjalan', 'Melompat'],
      description: 'Kelinci bergerak lincah dengan berjalan pelan dan melompat menggunakan kaki belakangnya yang kuat.',
      photo:
        'https://images.pexels.com/photos/31718390/pexels-photo-31718390.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      speechText: 'Cara bergerak kelinci adalah berjalan dan melompat.',
    },
  },
];

export const getAnimalById = (id: AnimalId): AnimalData => {
  return ANIMALS.find((a) => a.id === id) || ANIMALS[0];
};
