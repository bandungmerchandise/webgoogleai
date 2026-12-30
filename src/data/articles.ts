export type ArticleCategory =
  | 'Gelang Karet'
  | 'Gantungan Kunci Karet'
  | 'Pin Enamel'
  | 'Kaos & Apparel'
  | 'Event & Korporasi';

export interface ArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: ArticleTable;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ProductionPhotoPlaceholder {
  label: string;
  alt: string;
  caption?: string;
  /** Isi dengan path lokal seperti '/images/artikel/nama-foto.jpg' atau URL foto produksi asli. */
  imageUrl?: string;
}

export interface ArticleItem {
  slug: string;
  title: string;
  /** Judul singkat untuk kartu grafis cover default bertema #141414 & #F5FF25. */
  coverTitle?: string;
  category: ArticleCategory;
  /** Topik pendukung opsional (mis: "Panduan", "Tips Event", "Bahan & Sablon"). */
  tags?: string[];
  excerpt: string;
  tldr: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  /**
   * Biarkan kosong ('') untuk menampilkan kartu grafis/tipografi brand bdgmerch.
   * Ganti dengan foto produksi asli di folder public/images/artikel/, misalnya:
   * coverImage: '/images/artikel/gelang-karet-emboss-deboss.jpg'
   */
  coverImage?: string;
  coverAlt: string;
  sections: ArticleSection[];
  productionNoteTitle?: string;
  productionNoteEnabled?: boolean;
  productionNote: string;
  productionPhotoPlaceholder: ProductionPhotoPlaceholder;
  faqs: ArticleFaq[];
  relatedProduct: string;
  relatedCatalogCategory: 'all' | 'apparel' | 'rubber' | 'accessories' | 'bags' | 'headwear' | 'packaging';
  relatedSlugs: string[];
}

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  'Gelang Karet',
  'Gantungan Kunci Karet',
  'Pin Enamel',
  'Kaos & Apparel',
  'Event & Korporasi'
];

export const ARTICLES: ArticleItem[] = [
  {
    slug: 'perbedaan-gelang-karet-emboss-deboss-timbul',
    title: 'Perbedaan Gelang Karet Emboss, Deboss, dan Timbul untuk Event',
    coverTitle: 'Emboss vs Deboss Gelang Karet PVC',
    category: 'Gelang Karet',
    tags: ['Panduan', 'Teknik Cetak'],
    excerpt: 'Perbandingan teknik cetak emboss, deboss, dan timbul pada gelang karet PVC (MOQ 100 pcs) untuk event, konser, dan komunitas.',
    tldr: 'Gelang karet emboss atau timbul menonjolkan huruf dan logo ke atas permukaan gelang sehingga terasa jelas saat diraba. Gelang deboss mengukir desain ke dalam permukaan agar lebih terlindungi dari gesekan. Di bdgmerch Bandung, gelang karet PVC custom tersedia dengan MOQ 100 pcs untuk kebutuhan event, konser, dan komunitas di seluruh Indonesia.',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-30',
    readTime: '4 menit baca',
    coverImage: '', // Ganti ke '/images/artikel/gelang-karet-emboss-deboss.jpg' saat foto asli tersedia
    coverAlt: 'Ilustrasi panduan gelang karet custom PVC emboss, deboss, dan timbul untuk event produksi bdgmerch Bandung',
    sections: [
      {
        heading: 'Apa bedanya gelang karet emboss, deboss, dan timbul?',
        paragraphs: [
          'Istilah emboss dan huruf timbul merujuk pada teknik yang sama: permukaan teks atau logo berada lebih tinggi daripada badan gelang. Deboss merupakan kebalikannya, yaitu desain dibuat cekung ke dalam permukaan karet PVC dan dapat diisi tinta warna agar lebih kontras.'
        ],
        table: {
          caption: 'Perbandingan Teknik Cetak Gelang Karet PVC',
          headers: ['Aspek', 'Emboss / Timbul', 'Deboss (Cekung)', 'Deboss Isi Warna'],
          rows: [
            ['Posisi Desain', 'Menonjol ke atas permukaan gelang', 'Cekung ke dalam permukaan gelang', 'Cekung ke dalam lalu diisi tinta warna'],
            ['Tampilan Visual', 'Taktil dan tegas saat diraba', 'Minimalis tanpa tinta tambahan', 'Kontras tinggi dan mudah terbaca'],
            ['Ketahanan Gesekan', 'Cukup baik untuk pemakaian rutin', 'Lebih terlindungi dari gesekan', 'Tinta aman di dalam alur cekung'],
            ['Penggunaan Ideal', 'Branding komunitas berlogo tegas', 'Merchandise kasual minimalis', 'Tiket konser, festival, dan event']
          ]
        }
      },
      {
        heading: 'Teknik mana yang paling cocok untuk event dan konser?',
        paragraphs: [
          'Untuk tiket masuk konser atau festival yang perlu dibaca cepat dari jarak dekat, model deboss isi warna paling praktis karena kontras warnanya tinggi. Untuk souvenir komunitas dengan logo sederhana, emboss atau deboss polos memberikan kesan rapi dan tahan air.'
        ],
        bullets: [
          'Material: Rubber / PVC lentur dan tahan air.',
          'MOQ pemesanan: 100 pcs per desain.',
          'Gunakan huruf tebal dan ringkas agar tetap jelas di bidang gelang.'
        ]
      }
    ],
    productionNote: 'Dari pengalaman produksi sejak 2012, hindari font terlalu tipis atau teks terlalu panjang pada gelang karet PVC. Sebelum cetak massal, uji dulu komposisi teks dan kontras warna di Live Mockup Studio agar hasil emboss atau deboss terbaca tajam.',
    productionPhotoPlaceholder: {
      label: 'Simpan foto asli di public/images/artikel/gelang-karet-emboss-deboss.jpg lalu isi imageUrl',
      alt: 'Foto close-up gelang karet PVC emboss timbul dan deboss isi warna hasil produksi bdgmerch Bandung'
    },
    faqs: [
      {
        question: 'Berapa MOQ gelang karet custom di bdgmerch?',
        answer: 'Minimal order (MOQ) gelang karet / rubber wristband PVC di bdgmerch adalah 100 pcs.'
      },
      {
        question: 'Apakah emboss sama dengan huruf timbul?',
        answer: 'Ya, emboss dan huruf timbul merujuk pada teknik desain yang menonjol ke atas permukaan gelang karet.'
      },
      {
        question: 'Mana yang lebih tahan gesekan untuk pemakaian outdoor?',
        answer: 'Model deboss lebih terlindungi dari gesekan karena desain berada di dalam alur permukaan gelang.'
      }
    ],
    relatedProduct: 'Gelang Karet / Rubber Wristband PVC',
    relatedCatalogCategory: 'rubber',
    relatedSlugs: [
      'hard-enamel-vs-soft-enamel-pin-custom',
      'panduan-pesan-merchandise-custom-bandung'
    ]
  },
  {
    slug: 'hard-enamel-vs-soft-enamel-pin-custom',
    title: 'Hard Enamel vs Soft Enamel: Mana yang Lebih Cocok untuk Pin Custom?',
    coverTitle: 'Hard Enamel vs Soft Enamel Pin',
    category: 'Pin Enamel',
    tags: ['Panduan', 'Perbandingan Bahan'],
    excerpt: 'Perbandingan tekstur, tampilan visual, dan kecocokan Hard Enamel vs Soft Enamel pada pin logam cor untuk VIP, panitia, dan badge event.',
    tldr: 'Hard Enamel menghasilkan permukaan rata dan halus sejajar garis logam sehingga tampak rapi untuk badge VIP atau institusi. Soft Enamel mempertahankan bidang warna sedikit cekung agar garis logam terasa tegas dan berdimensi. Keduanya diproduksi bdgmerch dengan cor logam dan pewarnaan kuat anti luntur untuk kebutuhan VIP, panitia, dan badge event.',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-30',
    readTime: '4 menit baca',
    coverImage: '', // Ganti ke '/images/artikel/pin-enamel-hard-vs-soft.jpg' saat foto asli tersedia
    coverAlt: 'Ilustrasi panduan pin enamel logam cor hard enamel dan soft enamel anti luntur produksi bdgmerch Bandung',
    sections: [
      {
        heading: 'Apa perbedaan tekstur Hard Enamel dan Soft Enamel?',
        paragraphs: [
          'Perbedaan utama kedua teknik ini ada pada ketinggian cat terhadap garis pembatas logam (outline). Hard Enamel diisi rata hingga sejajar permukaan logam, sedangkan Soft Enamel menyisakan alur tipis sehingga tekstur logam terasa saat diraba.'
        ],
        table: {
          caption: 'Perbandingan Pin Logam Hard Enamel vs Soft Enamel',
          headers: ['Kriteria', 'Hard Enamel', 'Soft Enamel'],
          rows: [
            ['Tekstur Permukaan', 'Rata dan halus sejajar garis logam', 'Bertekstur dengan alur di antara garis logam'],
            ['Karakter Visual', 'Rapi, halus, dan formal', 'Tegas, berdimensi, dan kontras garis menonjol'],
            ['Pewarnaan', 'Pewarnaan kuat anti luntur', 'Pewarnaan kuat anti luntur'],
            ['Cocok Untuk', 'Badge VIP, korporasi, dan pin resmi', 'Panitia event, komunitas, dan ilustrasi']
          ]
        }
      },
      {
        heading: 'Kapan sebaiknya memilih Hard Enamel atau Soft Enamel?',
        paragraphs: [
          'Pilih Hard Enamel bila desain berupa logo resmi perusahaan, kampus, atau tanda pengenal tamu VIP yang mengutamakan kesan rapi. Pilih Soft Enamel bila desain memiliki detail ilustrasi tegas untuk panitia acara atau komunitas.'
        ],
        bullets: [
          'Proses cor logam menjaga presisi bentuk logo.',
          'Hindari gradasi foto karena enamel bekerja paling rapi dengan blok warna solid.',
          'Siapkan file logo berformat vektor atau resolusi tinggi saat konsultasi.'
        ]
      }
    ],
    productionNote: 'Sejak 2012 kami menyarankan garis pemisah logam antar warna dibuat tidak terlalu rapat pada desain pin ukuran kecil. Langkah ini mencegah warna saling bercampur saat pengisian enamel dan menjaga hasil tetap tajam.',
    productionPhotoPlaceholder: {
      label: 'Simpan foto asli di public/images/artikel/pin-enamel-hard-vs-soft.jpg lalu isi imageUrl',
      alt: 'Foto makro pin enamel logam cor hard enamel dan soft enamel berdampingan hasil produksi bdgmerch Bandung'
    },
    faqs: [
      {
        question: 'Apakah warna pin enamel logam mudah luntur?',
        answer: 'Tidak. Pin enamel logam bdgmerch menggunakan pewarnaan kuat anti luntur pada pilihan Hard maupun Soft Enamel.'
      },
      {
        question: 'Apakah desain logo dengan gradasi cocok untuk pin enamel?',
        answer: 'Pin enamel paling presisi untuk desain blok warna solid yang dibatasi garis logam.'
      },
      {
        question: 'Siapa yang biasanya memesan pin enamel logam di bdgmerch?',
        answer: 'Pin enamel logam banyak digunakan untuk tanda VIP, atribut panitia, badge event, kampus, dan korporasi.'
      }
    ],
    relatedProduct: 'Pin Enamel Logam',
    relatedCatalogCategory: 'accessories',
    relatedSlugs: [
      'perbedaan-gelang-karet-emboss-deboss-timbul',
      'ide-paket-merchandise-gathering-seminar'
    ]
  },
  {
    slug: 'cotton-combed-24s-vs-30s-kaos-custom',
    title: 'Cotton Combed 24s vs 30s: Cara Pilih Bahan Kaos Custom Event & Distro',
    coverTitle: 'Cotton Combed 24s vs 30s',
    category: 'Kaos & Apparel',
    tags: ['Bahan & Sablon', 'Panduan'],
    excerpt: 'Cara memilih ketebalan Cotton Combed 24s vs 30s untuk kaos custom dengan sablon Plastisol HD, jahitan rantai distro, dan estimasi 5–7 hari.',
    tldr: 'Cotton Combed 24s memiliki kain lebih tebal dan kokoh sehingga cocok untuk acara outdoor, warna terang, dan potongan oversized. Cotton Combed 30s lebih tipis, ringan, dan adem untuk pemakaian harian. Di bdgmerch Bandung, keduanya dipadukan sablon Plastisol HD dan jahitan rantai standar distro dengan estimasi produksi 5–7 hari.',
    publishedAt: '2026-12-14',
    updatedAt: '2026-12-30',
    readTime: '5 menit baca',
    coverImage: '', // Ganti ke '/images/artikel/kaos-combed-24s-vs-30s.jpg' saat foto asli tersedia
    coverAlt: 'Ilustrasi panduan kaos custom Cotton Combed 24s dan 30s sablon Plastisol HD produksi bdgmerch Bandung',
    sections: [
      {
        heading: 'Apa beda Cotton Combed 24s dan 30s saat dipakai?',
        paragraphs: [
          'Angka lebih kecil berarti benang lebih tebal. Cotton Combed 24s terasa lebih berisi saat dipakai dan tidak mudah menerawang pada warna terang. Cotton Combed 30s terasa lebih ringan dan sejuk untuk aktivitas luar ruang di cuaca panas.'
        ],
        table: {
          caption: 'Perbandingan Bahan Kaos Cotton Combed 24s vs 30s',
          headers: ['Aspek', 'Cotton Combed 24s', 'Cotton Combed 30s'],
          rows: [
            ['Ketebalan Kain', 'Sedang-tebal dan kokoh', 'Lebih tipis dan ringan'],
            ['Kenyamanan', 'Nyaman untuk outdoor & ruangan ber-AC', 'Sangat adem untuk cuaca panas'],
            ['Potongan Ideal', 'Reguler fit dan oversized', 'Reguler fit dan kaos harian'],
            ['Sablon & Jahit', 'Plastisol HD + jahitan rantai distro', 'Plastisol HD + jahitan rantai distro'],
            ['Estimasi Produksi', '5–7 hari', '5–7 hari']
          ]
        }
      },
      {
        heading: 'Kenapa sablon Plastisol HD dan jahitan rantai wajib diperhatikan?',
        paragraphs: [
          'Sablon Plastisol HD menghasilkan warna pekat dengan detail grafis tajam pada permukaan serat kapas. Jahitan rantai standar distro di bagian bahu menjaga kerapian kerah dan bahu agar tidak mudah melar setelah dicuci.'
        ],
        bullets: [
          'Pastikan rekap ukuran (S, M, L, XL, dst.) sudah final sebelum masuk produksi.',
          'Gunakan warna tinta sablon kontras dengan warna kain dasar.',
          'Estimasi produksi kaos custom bdgmerch adalah 5–7 hari setelah desain disetujui.'
        ]
      }
    ],
    productionNote: 'Pengalaman produksi konveksi sejak 2012 menunjukkan bahwa kaos putih atau krem jauh lebih aman memakai Cotton Combed 24s agar tidak menerawang. Untuk sablon Plastisol HD, pastikan ukuran cetak sesuai proporsi lebar dada terkecil dalam daftar ukuran pesanan.',
    productionPhotoPlaceholder: {
      label: 'Simpan foto asli di public/images/artikel/kaos-combed-24s-vs-30s.jpg lalu isi imageUrl',
      alt: 'Foto detail serat kain kaos Cotton Combed 24s dan 30s serta tekstur sablon Plastisol HD produksi bdgmerch Bandung'
    },
    faqs: [
      {
        question: 'Berapa lama estimasi produksi kaos custom di bdgmerch?',
        answer: 'Estimasi produksi kaos & custom apparel (Cotton Combed 24s/30s, sablon Plastisol HD, jahitan rantai distro) adalah 5–7 hari.'
      },
      {
        question: 'Untuk kaos putih polos berlogo, lebih cocok 24s atau 30s?',
        answer: 'Cotton Combed 24s lebih direkomendasikan untuk warna putih atau terang karena bahannya lebih tebal dan tidak mudah menerawang.'
      },
      {
        question: 'Apa keunggulan jahitan rantai standar distro?',
        answer: 'Jahitan rantai memperkuat sambungan bahu dan leher sehingga kaos lebih rapi dan awet dipakai.'
      }
    ],
    relatedProduct: 'Kaos & Custom Apparel',
    relatedCatalogCategory: 'apparel',
    relatedSlugs: [
      'panduan-pesan-merchandise-custom-bandung',
      'ide-paket-merchandise-gathering-seminar'
    ]
  },
  {
    slug: 'panduan-pesan-merchandise-custom-bandung',
    title: 'Panduan Pesan Merchandise Custom di Bandung untuk Kampus, Komunitas & Korporasi',
    coverTitle: 'Panduan Pesan Merchandise Custom Bandung',
    category: 'Event & Korporasi',
    tags: ['Panduan', 'Tips Event'],
    excerpt: 'Alur pesan merchandise custom di bdgmerch Bandung ke seluruh Indonesia, termasuk aturan layanan online, visit wajib janjian, dan jam operasional.',
    tldr: 'Pemesanan merchandise custom di bdgmerch (Bandung Merchandise) berjalan online lewat WhatsApp Business 081312211161 dengan pengiriman ke seluruh Indonesia dan garansi ganti baru 100%. Visit ke lokasi di daerah Terusan Logam Bandung wajib janjian terlebih dahulu via WhatsApp. Untuk meeting, bisa ketemuan di luar sesuai kesepakatan atau melalui video call.',
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-30',
    readTime: '5 menit baca',
    coverImage: '', // Ganti ke '/images/artikel/panduan-pesan-bdgmerch.jpg' saat foto asli tersedia
    coverAlt: 'Ilustrasi panduan pemesanan merchandise custom gelang karet, gantungan kunci karet, pin enamel, dan kaos di bdgmerch Bandung',
    sections: [
      {
        heading: 'Bagaimana alur pesan merchandise custom di bdgmerch?',
        paragraphs: [
          'Proses pemesanan dirancang ringkas agar panitia kampus, komunitas, maupun tim korporasi di dalam dan luar Bandung dapat menyelesaikan konfirmasi desain hingga pengiriman tanpa hambatan.'
        ],
        bullets: [
          'Pilih kategori produk utama dan siapkan jumlah kebutuhan.',
          'Kirim konsep atau logo ke WhatsApp 081312211161 atau email admin@bdgmerch.com.',
          'Manfaatkan Live Mockup Studio di website untuk simulasi visual awal.',
          'Setelah desain dan spesifikasi disetujui, produksi dimulai dengan garansi ganti baru 100% dan pengiriman ke seluruh Indonesia.'
        ],
        table: {
          caption: 'Ringkasan Spesifikasi 4 Produk Utama bdgmerch',
          headers: ['Produk Utama', 'Spesifikasi Inti', 'Cocok Untuk'],
          rows: [
            ['Gelang Karet / Rubber Wristband PVC', 'MOQ 100 pcs, emboss / deboss', 'Event, konser, dan komunitas'],
            ['Gantungan Kunci Karet 3D', 'Die-cut, ring putar anti karat, tebal dan elastis', 'Souvenir komunitas dan branding'],
            ['Pin Enamel Logam', 'Hard & Soft Enamel cor, pewarnaan anti luntur', 'VIP, panitia, dan badge event'],
            ['Kaos & Custom Apparel', 'Cotton Combed 24s/30s, Plastisol HD, estimasi 5–7 hari', 'Seragam event, kampus, komunitas, korporasi']
          ]
        }
      },
      {
        heading: 'Apakah bisa visit langsung atau meeting tatap muka?',
        paragraphs: [
          'bdgmerch menerapkan layanan online. Lokasi kami beralamat di Jl. Buana Sari VI No. 11, Kujangsari, Kec. Bandung Kidul, Kota Bandung, Jawa Barat 40267 (daerah Terusan Logam). Untuk visit ke lokasi wajib janjian terlebih dahulu via WhatsApp 081312211161.',
          'Untuk kebutuhan meeting, Anda bisa ketemuan di tempat lain (di luar) sesuai kesepakatan atau melalui video call pada jam operasional Senin–Jumat 09.00–17.00 WIB dan Sabtu 09.00–15.00 WIB (Minggu Tutup).'
        ]
      }
    ],
    productionNote: 'Sejak 2012, kunci kelancaran produksi untuk deadline event adalah mengunci file logo final, warna referensi, dan alamat pengiriman dalam satu ringkasan WhatsApp sejak awal. Ini menghindari revisi berulang menjelang jadwal produksi.',
    productionPhotoPlaceholder: {
      label: 'Simpan foto asli di public/images/artikel/qc-packing-bdgmerch.jpg lalu isi imageUrl',
      alt: 'Foto proses quality control dan pengemasan merchandise custom bdgmerch Bandung sebelum pengiriman ke seluruh Indonesia'
    },
    faqs: [
      {
        question: 'Apakah bdgmerch melayani pengiriman ke luar Bandung?',
        answer: 'Ya, bdgmerch melayani produksi dan pengiriman merchandise custom dari Bandung ke seluruh Indonesia.'
      },
      {
        question: 'Bagaimana aturan visit ke lokasi bdgmerch?',
        answer: 'Layanan bersifat online. Untuk visit ke lokasi wajib janjian terlebih dahulu via WhatsApp 081312211161, atau meeting di luar sesuai kesepakatan maupun lewat video call.'
      },
      {
        question: 'Kapan jam operasional bdgmerch?',
        answer: 'Senin–Jumat 09.00–17.00 WIB, Sabtu 09.00–15.00 WIB, dan Minggu Tutup.'
      }
    ],
    relatedProduct: 'Semua Produk Merchandise Custom',
    relatedCatalogCategory: 'all',
    relatedSlugs: [
      'cotton-combed-24s-vs-30s-kaos-custom',
      'ide-paket-merchandise-gathering-seminar'
    ]
  },
  {
    slug: 'ide-paket-merchandise-gathering-seminar',
    title: 'Ide Paket Merchandise Custom untuk Gathering Perusahaan & Seminar',
    coverTitle: 'Paket Merchandise Gathering & Seminar',
    category: 'Event & Korporasi',
    tags: ['Tips Event', 'Paket Acara'],
    excerpt: 'Kombinasi merchandise custom fungsional seperti kaos Cotton Combed, pin enamel VIP, gelang karet PVC, dan gantungan kunci karet 3D untuk acara korporasi.',
    tldr: 'Paket merchandise yang efektif untuk gathering perusahaan atau seminar menggabungkan atribut identitas acara seperti pin enamel logam atau gelang karet PVC dengan item pakai harian seperti kaos Cotton Combed 24s/30s dan gantungan kunci karet 3D. Seluruh kombinasi dapat diproduksi bdgmerch Bandung sejak 2012 dengan pengiriman ke seluruh Indonesia.',
    publishedAt: '2026-12-27',
    updatedAt: '2026-12-30',
    readTime: '4 menit baca',
    coverImage: '', // Ganti ke '/images/artikel/paket-merchandise-gathering.jpg' saat foto asli tersedia
    coverAlt: 'Ilustrasi paket merchandise custom event dan korporasi berisi kaos, gelang karet, pin enamel, dan gantungan kunci karet produksi bdgmerch',
    sections: [
      {
        heading: 'Kombinasi merchandise apa yang cocok untuk gathering dan seminar?',
        paragraphs: [
          'Padukan satu atribut penanda acara agar identifikasi peserta cepat, dengan satu souvenir fungsional yang awet dipakai setelah acara selesai. Berikut kombinasi yang umum diterapkan untuk berbagai skala acara.'
        ],
        table: {
          caption: 'Kombinasi Paket Merchandise Berdasarkan Jenis Acara',
          headers: ['Jenis Acara', 'Kombinasi Produk', 'Fungsi Utama'],
          rows: [
            ['Gathering Perusahaan', 'Kaos Cotton Combed 24s/30s + Gantungan Kunci Karet 3D', 'Seragam peserta dan souvenir fungsional'],
            ['Seminar & Konferensi', 'Pin Enamel Logam + Gelang Karet PVC (MOQ 100 pcs)', 'Penanda akses VIP/panitia dan identitas peserta'],
            ['Festival & Komunitas', 'Gelang Karet PVC + Kaos Plastisol HD + Keychain 3D', 'Akses masuk event dan koleksi merchandise'],
            ['Aktivitas Branding', 'Gantungan Kunci Karet 3D + Pin Enamel Logam', 'Souvenir ringkas yang mudah dibawa']
          ]
        }
      },
      {
        heading: 'Hal apa yang perlu disiapkan tim acara sebelum memesan?',
        paragraphs: [
          'Siapkan daftar item, perkiraan jumlah per peran (VIP, panitia, peserta), serta logo versi siap cetak. Untuk kaos custom, estimasi produksi adalah 5–7 hari. bdgmerch telah melayani kebutuhan berbagai instansi dan merek termasuk Bank BJB, Telkomsel, Eiger Adventure, Pertamina, ITB Bandung, BCA, dan Grab Indonesia.'
        ],
        bullets: [
          'Pisahkan desain atau warna atribut VIP, panitia, dan peserta bila perlu.',
          'Kunci rekap ukuran kaos sebelum jadwal produksi dimulai.',
          'Diskusikan kebutuhan paket lewat WhatsApp 081312211161 atau video call.'
        ]
      }
    ],
    productionNote: 'Sejak 2012, pengadaan paket multi-item paling efisien bila seluruh desain memakai satu panduan warna utama. Dengan koordinasi terpusat lewat satu jalur WhatsApp Business, keseragaman warna antara kaos, pin, gelang, dan gantungan kunci jauh lebih terjaga.',
    productionPhotoPlaceholder: {
      label: 'Simpan foto asli di public/images/artikel/paket-merchandise-gathering.jpg lalu isi imageUrl',
      alt: 'Foto flat-lay paket merchandise custom berisi kaos, gelang karet, pin enamel, dan gantungan kunci karet 3D produksi bdgmerch'
    },
    faqs: [
      {
        question: 'Bisakah memesan kombinasi beberapa produk dalam satu pesanan?',
        answer: 'Ya, Anda dapat memesan kombinasi gelang karet PVC, gantungan kunci karet 3D, pin enamel logam, dan kaos custom dalam satu koordinasi WhatsApp.'
      },
      {
        question: 'Bagaimana cara menjadwalkan diskusi kebutuhan acara kantor?',
        answer: 'Hubungi WhatsApp 081312211161 atau email admin@bdgmerch.com pada jam operasional. Diskusi dapat dilakukan online melalui video call atau meeting di luar sesuai kesepakatan.'
      },
      {
        question: 'Apakah bdgmerch memberi garansi untuk produk paket acara?',
        answer: 'Ya, pemesanan di bdgmerch dilengkapi garansi ganti baru 100% sesuai ketentuan produksi.'
      }
    ],
    relatedProduct: 'Paket Merchandise Event & Korporasi',
    relatedCatalogCategory: 'packaging',
    relatedSlugs: [
      'panduan-pesan-merchandise-custom-bandung',
      'cotton-combed-24s-vs-30s-kaos-custom',
      'hard-enamel-vs-soft-enamel-pin-custom'
    ]
  }
];

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(article: ArticleItem, limit = 3): ArticleItem[] {
  const mapped = article.relatedSlugs
    .map((s) => ARTICLES.find((a) => a.slug === s))
    .filter((a): a is ArticleItem => Boolean(a && a.slug !== article.slug));
  if (mapped.length >= limit) return mapped.slice(0, limit);
  const rest = ARTICLES.filter(
    (a) => a.slug !== article.slug && !mapped.some((m) => m.slug === a.slug)
  );
  return [...mapped, ...rest].slice(0, limit);
}

export function formatIndonesianDate(isoDate: string): string {
  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const year = parts[0];
  const monthIdx = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);
  if (isNaN(monthIdx) || isNaN(day) || !months[monthIdx]) return isoDate;
  return `${day} ${months[monthIdx]} ${year}`;
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}
