/**
 * Konfigurasi & Data Konten "Jelajah Desa"
 * Edit file ini untuk menyesuaikan nama desa, nomor WhatsApp,
 * daftar destinasi, produk UMKM, agenda acara, galeri, dan testimoni.
 */

window.JELAJAH_DESA_DATA = {
  village: {
    brandName: "Jelajah Desa Kobar",
    villageName: "Desa Wisata Sukamaju",
    locationShort: "Kec. Lembah Asri, Kab. Harmoni",
    addressFull:
      "Jl. Raya Lembah Asri No. 18, Desa Sukamaju, Kec. Lembah Asri, Kab. Harmoni 55582",
    whatsappNumber: "6281234567890", // Format internasional tanpa '+' atau '0' di depan
    email: "halo@jelajahdesa-sukamaju.id",
    openingHours: "Setiap hari, 07.00 – 17.30 WIB",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    tiktok: "https://tiktok.com",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=Desa+Wisata+Indonesia&output=embed",
    mapsDirectUrl: "https://maps.google.com/?q=Desa+Wisata+Indonesia",
  },

  destinations: [
    {
      id: "air-terjun-tirta-asri",
      name: "Air Terjun Tirta Asri",
      category: "Alam",
      image: "./assets/images/dest-waterfall.jpg",
      alt: "Air Terjun Tirta Asri dikelilingi hutan tropis hijau dan jembatan bambu alami",
      description:
        "Air terjun bertingkat dengan kolam alami sejernih kristal, jembatan bambu fotogenik, dan jalur trekking ramah keluarga di tengah hutan pinus.",
      hours: "07.00 – 17.00 WIB",
      price: "Rp 15.000",
      badge: "Favorit Wisatawan",
      location: "Dusun Krajan Timur",
    },
    {
      id: "pendopo-budaya-lestari",
      name: "Pendopo Budaya & Sanggar Batik",
      category: "Budaya",
      image: "./assets/images/dest-heritage.jpg",
      alt: "Pengrajin lokal membatik dan menganyam bambu di Pendopo Budaya Desa",
      description:
        "Belajar langsung membatik tulis motif flora desa, menganyam kerajinan bambu, serta menyaksikan pertunjukan gamelan dan tari tradisional.",
      hours: "08.30 – 16.30 WIB",
      price: "Rp 25.000",
      badge: "Workshop Interaktif",
      location: "Balai Budaya Dusun Tengah",
    },
    {
      id: "kebun-agrowisata-organik",
      name: "Kebun Agrowisata & Kopi Lereng",
      category: "Edukasi",
      image: "./assets/images/dest-farm.jpg",
      alt: "Kebun agrowisata organik dan jalur bambu menghadap perbukitan hijau desa",
      description:
        "Wisata petik sayur organik, edukasi pengolahan kopi sangrai tradisional dari kebun ke cangkir, lengkap dengan dek pandang matahari terbit.",
      hours: "06.30 – 17.30 WIB",
      price: "Rp 20.000",
      badge: "Ramah Anak",
      location: "Bukit Harapan",
    },
    {
      id: "terasering-lembah-hijau",
      name: "Terasering Lembah Hijau & Joglo Senja",
      category: "Alam",
      image: "./assets/images/hero-village.jpg",
      alt: "Hamparan sawah terasering hijau dengan pendopo joglo saat matahari terbit",
      description:
        "Panorama sawah terasering berlatar perbukitan berkabut yang memukau, dilengkapi rute bersepeda santai dan joglo tempat menikmati jajanan sore.",
      hours: "05.30 – 18.00 WIB",
      price: "Rp 10.000",
      badge: "Spot Sunrise",
      location: "Kawasan Pematang Indah",
    },
    {
      id: "kampung-anyaman-bambu",
      name: "Kampung Pengrajin Anyaman Bambu",
      category: "Budaya",
      image: "./assets/images/dest-heritage.jpg",
      alt: "Proses pembuatan kerajinan anyaman bambu oleh pengrajin desa",
      description:
        "Jelajahi rumah produksi pengrajin turun-temurun yang menyulap bambu lokal menjadi besek, kap lampu, hingga dekorasi interior estetik.",
      hours: "09.00 – 16.00 WIB",
      price: "Gratis / Donasi",
      badge: "Kearifan Lokal",
      location: "Dusun Bambu Jaya",
    },
    {
      id: "sekolah-alam-kompos",
      name: "Taman Edukasi Pertanian & Jamu",
      category: "Edukasi",
      image: "./assets/images/umkm-culinary.jpg",
      alt: "Minuman jamu herbal dan hasil olahan tanaman obat tradisional desa",
      description:
        "Program kunjungan edukasi mengenal tanaman obat keluarga (TOGA), meracik wedang rempah sehat, serta praktik pertanian berkelanjutan.",
      hours: "08.00 – 15.30 WIB",
      price: "Rp 30.000",
      badge: "Paket Sekolah",
      location: "Zona Hijau RT 04",
    },
  ],

  umkmProducts: [
    {
      id: "kopi-lereng-desa",
      name: "Kopi Robusta Sangrai Lereng Desa (250g)",
      category: "Minuman & Kopi",
      maker: "Kelompok Tani Harapan",
      price: "Rp 48.000",
      image: "./assets/images/umkm-culinary.jpg",
      alt: "Kemasan kopi sangrai khas lereng desa di atas meja kayu jati",
      description:
        "Biji kopi petik merah pilihan yang disangrai secara tradisional, menghasilkan aroma karamel hangat dan rasa seimbang.",
    },
    {
      id: "paket-kuliner-nasi-liwet",
      name: "Paket Bancakan Nasi Liwet Daun Pisang",
      category: "Kuliner Khas",
      maker: "Dapur Ibu PKK Sukamaju",
      price: "Rp 35.000 / porsi",
      image: "./assets/images/umkm-culinary.jpg",
      alt: "Sajian nasi liwet daun pisang dengan lauk tradisional dan sambal desa",
      description:
        "Hidangan hangat nasi liwet gurih, ayam kampung panggang rempah, urap segar dari kebun desa, dan wedang jahe serai.",
    },
    {
      id: "kain-batik-ecoprint",
      name: "Selendang & Kain Batik Ecoprint Daun Jati",
      category: "Kriya & Fashion",
      maker: "Sanggar Sekar Asri",
      price: "Rp 165.000",
      image: "./assets/images/dest-heritage.jpg",
      alt: "Kain batik tulis dan ecoprint motif daun alami karya pengrajin desa",
      description:
        "Pewarnaan alami dari daun jati, kunyit, dan kulit kayu secang. Setiap helai memiliki motif unik yang ramah lingkungan.",
    },
    {
      id: "keranjang-anyaman-bambu",
      name: "Set Hantaran Anyaman Bambu Premium",
      category: "Kerajinan Tangan",
      maker: "Karya Bambu Lestari",
      price: "Rp 85.000",
      image: "./assets/images/dest-heritage.jpg",
      alt: "Anyaman bambu halus untuk hampers dan dekorasi rumah",
      description:
        "Dianyam rapat dengan finishing natural anti-jamur. Cocok sebagai wadah hampers elegan, buah tangan, atau dekorasi ruang tamu.",
    },
  ],

  events: [
    {
      month: "MEI",
      day: "18",
      title: "Festival Panen Raya & Kirab Budaya",
      time: "08.00 – 16.00 WIB",
      location: "Lapangan Utama & Terasering Desa",
      description:
        "Pawai gunungan hasil bumi, pentas tari kolosal warga, bazar 40+ UMKM, dan makan bersama di pematang sawah.",
      tag: "Acara Tahunan",
    },
    {
      month: "JUN",
      day: "07",
      title: "Kelas Membatik Alam & Seduh Kopi Desa",
      time: "09.00 – 13.00 WIB",
      location: "Pendopo Budaya Lestari",
      description:
        "Workshop akhir pekan bersama maestro batik desa, dilengkapi sesi mencicipi kopi panen terbaru dari petani lokal.",
      tag: "Workshop Akhir Pekan",
    },
    {
      month: "AGU",
      day: "17",
      title: "Jelajah Trail Lembah Asri & Lampion Senja",
      time: "06.00 – 21.00 WIB",
      location: "Air Terjun Tirta Asri – Bukit Harapan",
      description:
        "Fun trail menyusuri 3 destinasi alam terbaik desa di pagi hari, ditutup bazar kuliner malam dan pelepasan lampion ramah lingkungan.",
      tag: "Olahraga & Wisata",
    },
  ],

  gallery: [
    {
      src: "./assets/images/hero-village.jpg",
      alt: "Pagi berkabut di terasering sawah dan Joglo Desa Sukamaju",
      caption: "Sunrise Emas di Terasering Lembah Hijau",
      category: "Panorama",
    },
    {
      src: "./assets/images/dest-waterfall.jpg",
      alt: "Air Terjun Tirta Asri dengan jembatan bambu alami",
      caption: "Kesegaran Alami Air Terjun Tirta Asri",
      category: "Wisata Alam",
    },
    {
      src: "./assets/images/dest-heritage.jpg",
      alt: "Pengrajin membatik dan menganyam bambu di pendopo desa",
      caption: "Pelestarian Batik & Kriya Bambu di Pendopo",
      category: "Budaya",
    },
    {
      src: "./assets/images/dest-farm.jpg",
      alt: "Pengunjung menikmati jalur bambu di kebun agrowisata organik",
      caption: "Menyusuri Kebun Agrowisata & Kopi Lereng",
      category: "Agrowisata",
    },
    {
      src: "./assets/images/umkm-culinary.jpg",
      alt: "Hidangan kuliner tradisional dan kopi sangrai khas UMKM desa",
      caption: "Cita Rasa Autentik Kuliner & Produk UMKM",
      category: "Kuliner",
    },
    {
      src: "./assets/images/hero-village.jpg",
      alt: "Suasana senja hangat di kawasan pendopo joglo desa",
      caption: "Harmoni Alam dan Kehangatan Warga Desa",
      category: "Homestay",
    },
  ],

  testimonials: [
    {
      name: "Nadia Kusuma",
      origin: "Wisatawan dari Jakarta",
      rating: 5,
      quote:
        "Bangun pagi menghadap terasering berkabut, sarapan nasi liwet hangat, lalu belajar membatik langsung bersama warga. Pengalaman liburan paling menenangkan tahun ini!",
    },
    {
      name: "Bima Pratama",
      origin: "Komunitas Sepeda & Fotografi",
      rating: 5,
      quote:
        "Rute ke Air Terjun Tirta Asri tertata rapi dan bersih sekali. Masyarakatnya super ramah, dan kopi sangrai dari kebun lereng wajib dibawa pulang sebagai oleh-oleh.",
    },
    {
      name: "Rina Wulandari",
      origin: "Guru Pendamping Study Tour",
      rating: 5,
      quote:
        "Anak-anak sangat antusias ikut kelas edukasi pertanian organik dan meracik jamu tradisional. Informasi wisata dan pemesanan paket lewat WhatsApp juga sangat cepat.",
    },
  ],
};
