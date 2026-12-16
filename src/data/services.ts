export type DurationMinutes = 90 | 120;

export interface MassageService {
  id: string;
  code: string;
  name: string;
  tagline: string;
  description: string;
  benefits: string[];
  price90: number;
  price120: number;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface CoverageRegion {
  region: string;
  cities: string[];
  eta: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  city: string;
  treatment: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRAND_NAME = 'Azhari Home Service Massage';
export const WHATSAPP_DISPLAY = '0888-9024-736';
export const WHATSAPP_RAW = '08889024736';
export const OFFICE_ADDRESS =
  'Jl. Kebon Sirih Barat I No.115, RT.7/RW.2, Kb. Sirih, Kec. Menteng, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10340';
export const OPERATING_HOURS = 'Buka 24 Jam / 7 Hari';

export const MASSAGE_SERVICES: MassageService[] = [
  {
    id: 'full-body-massage',
    code: '01',
    name: 'Full Body Massage',
    tagline: 'Relaksasi menyeluruh · Tekanan terukur',
    description:
      'Pijatan seluruh tubuh dengan teknik swedia dan urut tradisional untuk melemaskan otot kaku, melancarkan peredaran darah, dan memulihkan kualitas tidur.',
    benefits: [
      'Meredakan nyeri punggung, bahu, dan leher',
      'Mengurangi kelelahan setelah aktivitas padat',
      'Termasuk minyak aromaterapi hangat alami',
    ],
    price90: 253500,
    price120: 321100,
    image: '/src/assets/images/service_full_body_1797400170479.jpg',
    imageAlt: 'Terapis melakukan Full Body Massage di kamar tidur yang nyaman',
    featured: true,
  },
  {
    id: 'refleksi',
    code: '02',
    name: 'Refleksi Kaki & Tangan',
    tagline: 'Titik akupresur · Pemulihan energi',
    description:
      'Terapi penekanan titik-titik saraf pada telapak kaki, betis, dan lengan untuk merangsang fungsi organ tubuh sekaligus menghilangkan rasa pegal menumpuk.',
    benefits: [
      'Melancarkan sirkulasi darah area kaki',
      'Mengurangi ketegangan otot betis dan tumit',
      'Membantu tubuh terasa ringan kembali',
    ],
    price90: 253500,
    price120: 321100,
    image: '/src/assets/images/service_reflexology_1797400170977.jpg',
    imageAlt: 'Terapi refleksi kaki dengan handuk bersih dan minuman jahe hangat',
  },
  {
    id: 'full-body-totok-wajah',
    code: '03',
    name: 'Full Body + Totok Wajah',
    tagline: 'Pijat tubuh · Akupresur wajah segar',
    description:
      'Perpaduan pijat seluruh badan dengan totok aura di titik akupresur wajah untuk meredakan sakit kepala ringan, ketegangan rahang, dan menyegarkan kulit.',
    benefits: [
      'Meredakan migrain dan mata lelah akibat layar',
      'Melancarkan aliran darah area wajah dan kepala',
      'Efek relaksasi ganda dari ujung kepala hingga kaki',
    ],
    price90: 270400,
    price120: 338000,
    image: '/src/assets/images/service_facial_acupressure_1797400170898.jpg',
    imageAlt: 'Perawatan totok wajah dan pijat kepala yang menenangkan',
  },
  {
    id: 'full-body-refleksi',
    code: '04',
    name: 'Full Body + Refleksi',
    tagline: 'Paket terlaris · Tubuh & titik saraf',
    description:
      'Kombinasi menyeluruh antara pijat relaksasi seluruh tubuh dan terapi refleksi kaki intensif untuk pemulihan stamina secara total di rumah Anda.',
    benefits: [
      'Menangani pegal punggung sekaligus kaki lelah',
      'Durasi seimbang untuk otot atas dan bawah',
      'Pilihan terfavorit untuk pemulihan akhir pekan',
    ],
    price90: 270400,
    price120: 338000,
  },
  {
    id: 'full-body-kerokan',
    code: '05',
    name: 'Full Body + Kerokan',
    tagline: 'Tradisional hangat · Redakan masuk angin',
    description:
      'Terapi pijat seluruh badan dilanjutkan kerokan higienis menggunakan minyak hangat dan alat steril untuk membantu meredakan meriang serta masuk angin.',
    benefits: [
      'Mengembalikan kehangatan tubuh secara alami',
      'Mengurangi perut kembung dan pegal linu',
      'Peralatan steril sekali pakai untuk tiap pelanggan',
    ],
    price90: 270400,
    price120: 338000,
  },
  {
    id: 'full-body-bekam',
    code: '06',
    name: 'Full Body + Bekam',
    tagline: 'Terapi komprehensif · Alat bekam steril',
    description:
      'Paket relaksasi tubuh penuh yang dilengkapi terapi bekam kering atau basah sesuai kebutuhan dengan jarum dan kop baru berstandar kebersihan medis.',
    benefits: [
      'Membantu mengurangi ketegangan otot kronis',
      'Prosedur higienis dengan peralatan tersegel baru',
      'Ditangani oleh terapis terlatih dan bersertifikat',
    ],
    price90: 473200,
    price120: 523900,
  },
];

export const COVERAGE_REGIONS: CoverageRegion[] = [
  {
    region: 'Jabodetabek',
    cities: ['Jakarta Selatan', 'Jakarta Pusat', 'Jakarta Barat', 'Jakarta Timur', 'Jakarta Utara', 'Bogor', 'Depok', 'Tangerang', 'Bekasi'],
    eta: 'Tiba 45–60 menit',
  },
  {
    region: 'Jawa Barat & Jawa Tengah',
    cities: ['Bandung', 'Cimahi', 'Semarang', 'Solo', 'Yogyakarta'],
    eta: 'Tiba 45–75 menit',
  },
  {
    region: 'Jawa Timur, Sumatra & Bali',
    cities: ['Surabaya', 'Sidoarjo', 'Medan', 'Denpasar', 'Canggu', 'Seminyak', 'Ubud'],
    eta: 'Tiba 45–75 menit',
  },
];

export const ALL_CITIES = COVERAGE_REGIONS.flatMap((item) => item.cities);

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Rendra Pratama',
    role: 'Manajer Operasional Logistik',
    city: 'Jakarta Pusat',
    treatment: 'Full Body + Refleksi 120 Menit',
    quote:
      'Setelah lembur hingga tengah malam, saya pesan lewat Azhari Home Service Massage pukul 23.30. Konfirmasi WhatsApp keluar kurang dari tiga menit dan terapis tiba tepat waktu dengan peralatan lengkap.',
  },
  {
    id: 't2',
    name: 'Nadia Kusuma',
    role: 'Arsitek Interior',
    city: 'Bandung',
    treatment: 'Full Body + Totok Wajah 90 Menit',
    quote:
      'Tidak perlu macet ke luar rumah. Terapis wanita yang datang sangat sopan, menjaga privasi ruang keluarga, dan tekanan totok wajahnya langsung membuat kepala terasa jauh lebih ringan.',
  },
  {
    id: 't3',
    name: 'Hendra Wijaya',
    role: 'Konsultan Properti',
    city: 'Surabaya',
    treatment: 'Full Body Massage 120 Menit',
    quote:
      'Tarif yang tertera di website benar-benar final tanpa tambahan ongkos jalan. Pijatannya konsisten hingga menit terakhir dan langsung membantu saya tidur nyenyak.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Apakah tarif sudah termasuk biaya transportasi terapis?',
    answer:
      'Ya. Seluruh tarif yang tertera di Azhari Home Service Massage sudah bersifat bersih (all-in), mencakup jasa terapi, perlengkapan pijat, minyak aromaterapi, alas, dan gratis biaya transportasi ke rumah, apartemen, hotel, atau kos di area jangkauan.',
  },
  {
    id: 'faq-2',
    question: 'Bagaimana mekanisme konfirmasi instan WhatsApp bekerja?',
    answer:
      'Begitu Anda mengisi form pemesanan dan menekan tombol konfirmasi, sistem Azhari Home Service Massage langsung menerbitkan kode booking unik beserta rincian tarif transparan dan menyiapkan pesan WhatsApp terstruktur ke nomor resmi 0888-9024-736 agar admin segera menugaskan terapis terdekat.',
  },
  {
    id: 'faq-3',
    question: 'Bisakah memilih jenis kelamin terapis sesuai kenyamanan?',
    answer:
      'Tentu. Pada form pemesanan Anda dapat memilih preferensi terapis Wanita, Pria, atau Bebas (tercepat tersedia). Kami menjaga standar profesionalitas, kesopanan, dan kode etik ketat dalam setiap kunjungan.',
  },
  {
    id: 'faq-4',
    question: 'Apa saja yang perlu disiapkan pelanggan di lokasi?',
    answer:
      'Anda cukup menyiapkan ruangan atau tempat berbaring yang nyaman seperti kasur, sofa, atau matras. Terapis Azhari Home Service Massage membawa sendiri minyak urut berkualitas, kain penutup bersih, serta perlengkapan pendukung sesuai paket pilihan.',
  },
  {
    id: 'faq-5',
    question: 'Berapa jam operasional layanan Azhari Home Service Massage?',
    answer:
      'Layanan kami buka penuh 24 jam sehari, 7 hari seminggu (24/7), termasuk akhir pekan dan hari libur nasional. Pemesanan terkonfirmasi instan melalui WhatsApp 0888-9024-736.',
  },
];
