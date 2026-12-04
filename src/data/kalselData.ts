import { Destination } from '@/types';
import type { MapPoint } from './mapData';

export const KALSEL_DESTINATIONS: Destination[] = [
  {
    "id": "pasar-terapung-muara-kuin",
    "name": "Pasar Terapung Muara Kuin",
    "tagline": "Pasar Tradisional Atas Perahu Legendaris di Muara Sungai Barito",
    "location": "Kuin Utara, Kota Banjarmasin, Kalimantan Selatan",
    "district": "Kota Banjarmasin",
    "categories": [
      "Wisata Budaya & Sungai",
      "Pasar Terapung",
      "Kuliner Tradisional"
    ],
    "rating": 4.8,
    "image": "/images/destinasi/pasar-terapung-muara-kuin.jpg",
    "gallery": [
      "/images/destinasi/pasar-terapung-muara-kuin.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=jT2NV32TEgc",
    "gmapsUrl": "https://maps.google.com/?q=-3.2892,114.5586",
    "packSize": "4.8 MB",
    "packSizeBytes": 5033164,
    "overview": "Pasar tradisional ikonik berusia ratusan tahun di pertemuan Sungai Kuin dan Sungai Barito. Para pedagang perempuan (acil jukung) menjajakan hasil kebun dan kuliner Banjar di atas perahu kayu sejak subuh.",
    "signalStatus": {
      "telkomsel": "4G Stabil di seluruh area Sungai Kuin & Banjarmasin.",
      "others": "4G Stabil (XL, Indosat, Tri).",
      "fieldSummary": "Sinyal seluler lancar sepanjang susur sungai kota.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 150000,
      "recommendedCashFormatted": "Rp 150.000 / orang",
      "lastAtmLocation": "Siring Sungai Martapura & Pusat Kota Banjarmasin",
      "atmDistanceKm": 3,
      "notes": "Sinyal seluler lancar sepanjang susur sungai kota."
    },
    "logistics": {
      "kelotokCharterPerDay": 350000,
      "kelotokFormatted": "Rp 350.000 (Sewa kelotok PP dari Siring Tendean)",
      "simaksiDomestic": 0,
      "simaksiFormatted": "Gratis (Hanya biaya sewa kelotok)",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Sepanjang Tahun (Terbaik Subuh 05.30 - 07.30 WITA)"
    },
    "activities": [
      {
        "name": "Susur Sungai Subuh",
        "desc": "Berangkat naik kelotok dari Siring Tendean pukul 05.30 WITA menyaksikan transaksi barter dan jual-beli di atas perahu.",
        "icon": "directions_boat",
        "timing": "05.30 - 07.30 WITA"
      },
      {
        "name": "Sarapan Soto Banjar & Kue Tradisional",
        "desc": "Menikmati wadai khas Banjar dan soto hangat langsung di atas perahu jukung.",
        "icon": "restaurant",
        "timing": "06.00 - 08.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Polairud Polresta Banjarmasin",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 511 3352222",
        "notes": "Wilayah Kota Banjarmasin"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "siring-menara-pandang-banjarmasin",
    "name": "Siring Sungai Martapura & Menara Pandang",
    "tagline": "Ikon Tepi Sungai Kota Seribu Sungai & Patung Bekantan",
    "location": "Jl. Kapten Piere Tendean, Kota Banjarmasin, Kalimantan Selatan",
    "district": "Kota Banjarmasin",
    "categories": [
      "Wisata Kota & Sungai",
      "Landmark Ikonik",
      "Kuliner"
    ],
    "rating": 4.7,
    "image": "/images/destinasi/siring-menara-pandang-banjarmasin.jpg",
    "gallery": [
      "/images/destinasi/siring-menara-pandang-banjarmasin.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=t-dwoMGcLtc",
    "gmapsUrl": "https://maps.google.com/?q=-3.3175,114.5931",
    "packSize": "4.8 MB",
    "packSizeBytes": 5033164,
    "overview": "Ruang publik tepi Sungai Martapura yang menjadi jantung wisata Kota Banjarmasin. Dilengkapi Menara Pandang 4 lantai, Patung Maskot Bekantan setinggi 6,5 meter, serta dermaga keberangkatan susur sungai kelotok.",
    "signalStatus": {
      "telkomsel": "4G Sangat Cepat (Full bar di pusat kota).",
      "others": "4G Sangat Cepat semua operator.",
      "fieldSummary": "Koneksi internet penuh tanpa hambatan.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": false,
      "recommendedCash": 100000,
      "recommendedCashFormatted": "Rp 100.000 / orang",
      "lastAtmLocation": "ATM Center Jl. Piere Tendean & Pasar Sudimampir",
      "atmDistanceKm": 0.5,
      "notes": "Koneksi internet penuh tanpa hambatan."
    },
    "logistics": {
      "kelotokCharterPerDay": 50000,
      "kelotokFormatted": "Rp 10.000 / orang (Kelotok wisata Siring)",
      "simaksiDomestic": 0,
      "simaksiFormatted": "Gratis (Menara Pandang gratis)",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Sepanjang Tahun (Pagi & Sore Hari)"
    },
    "activities": [
      {
        "name": "Naik Menara Pandang",
        "desc": "Menikmati panorama 360 derajat Kota Banjarmasin dan lalu lintas kelotok di Sungai Martapura.",
        "icon": "visibility",
        "timing": "08.00 - 21.00 WITA"
      },
      {
        "name": "Foto di Patung Bekantan & Pasar Terapung Siring",
        "desc": "Berfoto di maskot Bekantan serta menikmati Pasar Terapung akhir pekan di Siring.",
        "icon": "photo_camera",
        "timing": "Sabtu - Minggu Pagi"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Dinas Pariwisata Kota Banjarmasin",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 511 3252432",
        "notes": "Wilayah Kota Banjarmasin"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "pulau-kembang",
    "name": "Taman Wisata Alam Pulau Kembang",
    "tagline": "Suaka Monyet Ekor Panjang & Bekantan di Tengah Sungai Barito",
    "location": "Kecamatan Alalak / Sungai Barito, Banjarmasin, Kalimantan Selatan",
    "district": "Kota Banjarmasin",
    "categories": [
      "Wisata Alam & Konservasi",
      "Satwa Endemik",
      "Susur Sungai"
    ],
    "rating": 4.6,
    "image": "/images/destinasi/pulau-kembang.jpg",
    "gallery": [
      "/images/destinasi/pulau-kembang.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=aGkLoxPW93o",
    "gmapsUrl": "https://maps.google.com/?q=-3.2974,114.5396",
    "packSize": "4.8 MB",
    "packSizeBytes": 5033164,
    "overview": "Pulau delta di tengah Sungai Barito seluas 60 hektar yang ditetapkan sebagai hutan wisata dan habitat alami kera ekor panjang serta bekantan langka (Nasalis larvatus) yang dapat dicapai dengan kelotok.",
    "signalStatus": {
      "telkomsel": "4G Cukup Stabil (Telkomsel 4G di tepian pulau).",
      "others": "3G / 4G Lemah di tengah hutan pulau.",
      "fieldSummary": "Sinyal cukup baik untuk pembayaran digital di dermaga masuk.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 150000,
      "recommendedCashFormatted": "Rp 150.000 / orang",
      "lastAtmLocation": "Pelabuhan Banjar Raya & Pusat Kota Banjarmasin",
      "atmDistanceKm": 5,
      "notes": "Sinyal cukup baik untuk pembayaran digital di dermaga masuk."
    },
    "logistics": {
      "kelotokCharterPerDay": 300000,
      "kelotokFormatted": "Rp 300.000 (Charter kelotok PP dari Siring)",
      "simaksiDomestic": 15000,
      "simaksiFormatted": "Rp 15.000 / orang (Tiket BKSDA Kalsel)",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Sepanjang Tahun (Pagi & Sore)"
    },
    "activities": [
      {
        "name": "Pengamatan Bekantan & Kera",
        "desc": "Menelusuri titian kayu ulin mengamati bekantan berhidung panjang dan kera ekor panjang.",
        "icon": "nature_people",
        "timing": "08.00 - 16.00 WITA"
      },
      {
        "name": "Ziarah Altar Keramat Pulau Kembang",
        "desc": "Melihat tradisi budaya penghormatan masyarakat Tionghoa-Banjar di tengah pulau.",
        "icon": "temple_buddhist",
        "timing": "09.00 - 15.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "BKSDA Kalimantan Selatan",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 511 4772017",
        "notes": "Wilayah Kota Banjarmasin"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "masjid-sultan-suriansyah",
    "name": "Masjid Sultan Suriansyah",
    "tagline": "Masjid Bersejarah Tertua di Kalimantan Selatan Abad ke-16",
    "location": "Jl. Kuin Utara, Banjarmasin Utara, Kota Banjarmasin, Kalimantan Selatan",
    "district": "Kota Banjarmasin",
    "categories": [
      "Wisata Religi & Sejarah",
      "Arsitektur Tradisional",
      "Cagar Budaya"
    ],
    "rating": 4.9,
    "image": "/images/destinasi/masjid-sultan-suriansyah.jpg",
    "gallery": [
      "/images/destinasi/masjid-sultan-suriansyah.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=QrZNQ8KMyuU",
    "gmapsUrl": "https://maps.google.com/?q=-3.2939,114.5653",
    "packSize": "4.8 MB",
    "packSizeBytes": 5033164,
    "overview": "Masjid tertua di Kalimantan Selatan yang dibangun pada masa pemerintahan Sultan Suriansyah (1526–1550), raja pertama Kerajaan Banjar yang memeluk Islam. Menggabungkan arsitektur panggung Banjar beratap tumpang dengan ukiran kayu ulin khas.",
    "signalStatus": {
      "telkomsel": "4G Stabil di seluruh kawasan Kuin Utara.",
      "others": "4G Stabil semua operator.",
      "fieldSummary": "Koneksi internet lancar dan stabil.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": false,
      "recommendedCash": 100000,
      "recommendedCashFormatted": "Rp 100.000 / orang",
      "lastAtmLocation": "Jl. Hasan Basri / Kayutangi Banjarmasin",
      "atmDistanceKm": 2.5,
      "notes": "Koneksi internet lancar dan stabil."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Akses darat roda 2/4 atau kelotok dari Sungai Kuin",
      "simaksiDomestic": 0,
      "simaksiFormatted": "Gratis (Infaq sukarela)",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Sepanjang Tahun"
    },
    "activities": [
      {
        "name": "Ziarah & Wisata Sejarah Kerajaan Banjar",
        "desc": "Menyaksikan mimbar ukir kuno dan struktur tiang kayu ulin berusia hampir lima abad.",
        "icon": "mosque",
        "timing": "08.00 - 18.00 WITA"
      },
      {
        "name": "Mengunjungi Kompleks Makam Sultan Suriansyah",
        "desc": "Berziarah ke makam pendiri Kesultanan Banjar yang berada di dekat masjid.",
        "icon": "history_edu",
        "timing": "08.00 - 17.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pengurus Cagar Budaya Masjid Suriansyah",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 511 3304111",
        "notes": "Wilayah Kota Banjarmasin"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "museum-wasaka",
    "name": "Museum Wasaka (Waja Sampai Kaputing)",
    "tagline": "Museum Perjuangan Kemerdekaan Rakyat Kalimantan Selatan",
    "location": "Jl. Kampung Kenanga Ulu, Sungai Jingah, Banjarmasin, Kalimantan Selatan",
    "district": "Kota Banjarmasin",
    "categories": [
      "Wisata Sejarah",
      "Museum & Edukasi",
      "Arsitektur Banjar"
    ],
    "rating": 4.7,
    "image": "/images/destinasi/museum-wasaka.jpg",
    "gallery": [
      "/images/destinasi/museum-wasaka.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=q5na0T0HdWI",
    "gmapsUrl": "https://maps.google.com/?q=-3.3016,114.6025",
    "packSize": "4.8 MB",
    "packSizeBytes": 5033164,
    "overview": "Menempati rumah adat Banjar Bubungan Tinggi berusia lebih dari 200 tahun di tepi Sungai Martapura. Menyimpan ratusan koleksi senjata tradisional, mandau, pakaian pejuang, hingga mesin ketik bersejarah perjuangan rakyat Kalsel.",
    "signalStatus": {
      "telkomsel": "4G Penuh di area Sungai Jingah.",
      "others": "4G Stabil semua operator.",
      "fieldSummary": "Sinyal internet sangat baik.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": false,
      "recommendedCash": 50000,
      "recommendedCashFormatted": "Rp 50.000 / orang",
      "lastAtmLocation": "Jl. Veteran / Sungai Jingah Banjarmasin",
      "atmDistanceKm": 1.5,
      "notes": "Sinyal internet sangat baik."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Akses darat maupun dermaga kelotok Sungai Jingah",
      "simaksiDomestic": 0,
      "simaksiFormatted": "Gratis",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Selasa - Minggu (08.30 - 15.00 WITA)"
    },
    "activities": [
      {
        "name": "Eksplorasi Koleksi Perjuangan",
        "desc": "Melihat diorama perjuangan Brigjen Hasan Basry dan senjata pejuang Banjar.",
        "icon": "museum",
        "timing": "09.00 - 14.00 WITA"
      },
      {
        "name": "Apresiasi Arsitektur Rumah Bubungan Tinggi",
        "desc": "Mengamati detail ornamen kayu ulin rumah panggung tradisional Banjar.",
        "icon": "architecture",
        "timing": "09.00 - 15.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "UPTD Museum Wasaka Kalsel",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 511 3251011",
        "notes": "Wilayah Kota Banjarmasin"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "kampung-sasirangan",
    "name": "Kampoeng Sasirangan Banjarmasin",
    "tagline": "Sentra Kain Batik Khas Suku Banjar & Kerajinan Tangan",
    "location": "Seberang Mesjid, Banjarmasin Tengah, Kota Banjarmasin, Kalimantan Selatan",
    "district": "Kota Banjarmasin",
    "categories": [
      "Wisata Belanja & Budaya",
      "UMKM Kreatif",
      "Edukasi Kriya"
    ],
    "rating": 4.7,
    "image": "/images/destinasi/kampung-sasirangan.jpg",
    "gallery": [
      "/images/destinasi/kampung-sasirangan.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=4Qx2AebcjYE",
    "gmapsUrl": "https://maps.google.com/?q=-3.3145,114.5978",
    "packSize": "4.8 MB",
    "packSizeBytes": 5033164,
    "overview": "Kawasan kampung wisata tematik di tepi Sungai Martapura yang menjadi pusat perajin kain Sasirangan asli Banjar. Wisatawan dapat berbelanja langsung sekaligus menyaksikan proses pewarnaan dan penjahitan motif tradisional.",
    "signalStatus": {
      "telkomsel": "4G Penuh di pusat kota Banjarmasin.",
      "others": "4G Penuh semua operator.",
      "fieldSummary": "Pembayaran QRIS tersedia di hampir seluruh galeri pengrajin.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": false,
      "recommendedCash": 100000,
      "recommendedCashFormatted": "Rp 100.000 / orang",
      "lastAtmLocation": "ATM Center Pasar Baru & Siring Banjarmasin",
      "atmDistanceKm": 1,
      "notes": "Pembayaran QRIS tersedia di hampir seluruh galeri pengrajin."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Dapat ditempuh jalan kaki atau kelotok dari Siring",
      "simaksiDomestic": 0,
      "simaksiFormatted": "Gratis masuk kawasan",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Sepanjang Tahun (09.00 - 18.00 WITA)"
    },
    "activities": [
      {
        "name": "Belanja Kain & Busana Sasirangan",
        "desc": "Memilih motif khas seperti Gigi Haruan, Ombak Sinampur Karang, dan Naga Balimbur.",
        "icon": "shopping_bag",
        "timing": "09.00 - 17.00 WITA"
      },
      {
        "name": "Workshop Menjelujur & Mewarnai Sasirangan",
        "desc": "Belajar langsung teknik ikat celup kain tradisional bersama pengrajin lokal.",
        "icon": "palette",
        "timing": "10.00 - 15.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pokdarwis Kampoeng Sasirangan",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 511 3256789",
        "notes": "Wilayah Kota Banjarmasin"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "kebun-raya-banua",
    "name": "Kebun Raya Banua Kalimantan Selatan",
    "tagline": "Pusat Konservasi Flora Endemik Hutan Hujan Kalimantan",
    "location": "Jl. Aneka Tambang, Cempaka, Kota Banjarbaru, Kalimantan Selatan",
    "district": "Kota Banjarbaru",
    "categories": [
      "Wisata Alam & Konservasi",
      "Edukasi Botani",
      "Wisata Keluarga"
    ],
    "rating": 4.6,
    "image": "/images/destinasi/kebun-raya-banua.jpg",
    "gallery": [
      "/images/destinasi/kebun-raya-banua.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=CBA8oaskQqY",
    "gmapsUrl": "https://maps.google.com/?q=-3.4819,114.8414",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Kebun raya provinsi seluas 100 hektar yang mengoleksi ratusan spesies tumbuhan obat, anggrek hutan Kalimantan, ulin, dan tanaman endemik Meratus lengkap dengan labirin hijau dan menara pandang.",
    "signalStatus": {
      "telkomsel": "4G Stabil di area perkantoran Pemprov Kalsel.",
      "others": "4G Stabil semua operator.",
      "fieldSummary": "Jaringan internet cepat untuk QRIS tiket dan sewa sepeda.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": false,
      "recommendedCash": 100000,
      "recommendedCashFormatted": "Rp 100.000 / orang",
      "lastAtmLocation": "Kawasan Perkantoran Pemprov Kalsel Banjarbaru",
      "atmDistanceKm": 2,
      "notes": "Jaringan internet cepat untuk QRIS tiket dan sewa sepeda."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Akses jalan aspal mulus dari pusat Kota Banjarbaru",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun (Pagi & Sore)"
    },
    "activities": [
      {
        "name": "Jelajah Zona Anggrek & Tanaman Obat",
        "desc": "Mengenal koleksi tanaman herbal khas Dayak dan Banjar.",
        "icon": "eco",
        "timing": "08.00 - 16.00 WITA"
      },
      {
        "name": "Bersepeda Keliling Taman Konservasi",
        "desc": "Menyewa sepeda listrik atau sepeda santai menyusuri jalur hijau kebun raya.",
        "icon": "pedal_bike",
        "timing": "08.00 - 17.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "UPTD Kebun Raya Banua",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 511 4774123",
        "notes": "Wilayah Kota Banjarbaru"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "danau-seran",
    "name": "Danau Seran Banjarbaru",
    "tagline": "Danau Biru Eks-Tambang Intan dengan Pulau Tengah Asri",
    "location": "Guntung Manggis, Landasan Ulin, Kota Banjarbaru, Kalimantan Selatan",
    "district": "Kota Banjarbaru",
    "categories": [
      "Wisata Alam",
      "Danau & Air",
      "Rekreasi Keluarga"
    ],
    "rating": 4.5,
    "image": "/images/destinasi/danau-seran.jpg",
    "gallery": [
      "/images/destinasi/danau-seran.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=NaTu3AhBpUY",
    "gmapsUrl": "https://maps.google.com/?q=-3.4705,114.7824",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Bekas kawasan penambangan intan yang berubah menjadi danau luas berair jernih kebiruan dengan pulau hijau di tengahnya. Tersedia perahu kelotok mini, sepeda air, dan spot bersantai tepi danau.",
    "signalStatus": {
      "telkomsel": "4G Stabil (Telkomsel & XL lancar).",
      "others": "4G Cukup Baik.",
      "fieldSummary": "Transaksi di warung tepi danau mendukung QRIS maupun tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 100000,
      "recommendedCashFormatted": "Rp 100.000 / orang",
      "lastAtmLocation": "Jl. A. Yani Km 28 Banjarbaru",
      "atmDistanceKm": 4,
      "notes": "Transaksi di warung tepi danau mendukung QRIS maupun tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 15000,
      "kelotokFormatted": "Rp 15.000 (Perahu penyeberangan ke pulau tengah)",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun (Terbaik Sore Hari)"
    },
    "activities": [
      {
        "name": "Menyeberang ke Pulau Tengah Danau",
        "desc": "Menaiki perahu kayu menuju pulau pinus di tengah danau.",
        "icon": "sailing",
        "timing": "09.00 - 17.30 WITA"
      },
      {
        "name": "Menikmati Senja & Kuliner Tepi Danau",
        "desc": "Bersantai di gazebo apung menikmati pemandangan matahari terbenam.",
        "icon": "wb_twilight",
        "timing": "16.00 - 18.15 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pengelola Wisata Danau Seran",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 812 5100 2233",
        "notes": "Wilayah Kota Banjarbaru"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "danau-caramin",
    "name": "Danau Caramin (Danau Cermin)",
    "tagline": "Danau Air Tenang Bening dengan Pantulan Langit Eksotis",
    "location": "Guntung Manggis, Landasan Ulin, Kota Banjarbaru, Kalimantan Selatan",
    "district": "Kota Banjarbaru",
    "categories": [
      "Wisata Alam",
      "Spot Fotografi",
      "Danau"
    ],
    "rating": 4.4,
    "image": "/images/destinasi/danau-caramin.jpg",
    "gallery": [
      "/images/destinasi/danau-caramin.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=fk2iJpFG6JI",
    "gmapsUrl": "https://maps.google.com/?q=-3.4651,114.7732",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Danau unik bekas galian pasir yang airnya tenang seperti cermin memantulkan langit dan pepohonan sekitar. Cocok untuk berfoto, mendayung perahu kecil, dan wisata santai akhir pekan.",
    "signalStatus": {
      "telkomsel": "4G Stabil di sekitar Guntung Manggis.",
      "others": "4G Stabil.",
      "fieldSummary": "Sinyal seluler baik.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 80000,
      "recommendedCashFormatted": "Rp 80.000 / orang",
      "lastAtmLocation": "Jl. A. Yani Landasan Ulin Banjarbaru",
      "atmDistanceKm": 3.5,
      "notes": "Sinyal seluler baik."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Akses darat kendaraan roda 2 dan roda 4",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Musim Kemarau (Pagi & Sore)"
    },
    "activities": [
      {
        "name": "Fotografi Refleksi & Jembatan Kayu",
        "desc": "Berfoto di dermaga kayu dengan latar air tenang menyerupai cermin.",
        "icon": "photo_camera",
        "timing": "07.00 - 10.00 WITA"
      },
      {
        "name": "Bersepeda Air di Danau",
        "desc": "Mengitari danau dengan perahu bebek kayuh bersama keluarga.",
        "icon": "kayaking",
        "timing": "09.00 - 17.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pokdarwis Danau Caramin",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 852 4800 3311",
        "notes": "Wilayah Kota Banjarbaru"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "pendulangan-intan-cempaka",
    "name": "Pendulangan Intan Tradisional Cempaka",
    "tagline": "Wisata Edukasi Penambangan Intan Tradisional Sejak Abad ke-19",
    "location": "Sungai Tiung, Kecamatan Cempaka, Kota Banjarbaru, Kalimantan Selatan",
    "district": "Kota Banjarbaru",
    "categories": [
      "Wisata Budaya & Sejarah",
      "Edukasi Tambang",
      "Unik"
    ],
    "rating": 4.6,
    "image": "/images/destinasi/pendulangan-intan-cempaka.jpg",
    "gallery": [
      "/images/destinasi/pendulangan-intan-cempaka.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=C7QPqc7CQCo",
    "gmapsUrl": "https://maps.google.com/?q=-3.4958,114.8471",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Satu-satunya lokasi wisata di Indonesia di mana wisatawan dapat menyaksikan langsung penambang tradisional mendulang intan menggunakan linggangan kayu di dalam kubangan lumpur sedalam beberapa meter.",
    "signalStatus": {
      "telkomsel": "4G Stabil (Telkomsel lancar di Desa Sungai Tiung).",
      "others": "3G / 4G Cukup Baik.",
      "fieldSummary": "Pembayaran jasa pemandu lokal disarankan menyiapkan uang tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 150000,
      "recommendedCashFormatted": "Rp 150.000 / orang",
      "lastAtmLocation": "Pusat Kota Banjarbaru / Pasar Cempaka",
      "atmDistanceKm": 4,
      "notes": "Pembayaran jasa pemandu lokal disarankan menyiapkan uang tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Akses darat beraspal hingga pos wisata pendulangan",
      "simaksiDomestic": 0,
      "simaksiFormatted": "Donasi sukarela / sewa pemandu lokal Rp 50.000",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Pagi Hari (07.30 - 11.30 WITA saat pendulang aktif)"
    },
    "activities": [
      {
        "name": "Melihat Proses Mendulang dengan Linggangan",
        "desc": "Menyaksikan langsung keterampilan penambang memisahkan kerikil pembawa intan.",
        "icon": "diamond",
        "timing": "08.00 - 11.30 WITA"
      },
      {
        "name": "Mencoba Pengalaman Mendulang Langsung",
        "desc": "Turun ke kolam dangkal mencoba memutar dulang kayu tradisional.",
        "icon": "explore",
        "timing": "09.00 - 11.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Paguyuban Pendulang Intan Cempaka",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 813 4822 1190",
        "notes": "Wilayah Kota Banjarbaru"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "museum-lambung-mangkurat",
    "name": "Museum Lambung Mangkurat",
    "tagline": "Museum Provinsi Menyimpan Artefak Kerajaan Banjar & Dayak",
    "location": "Jl. Ahmad Yani Km 36, Kota Banjarbaru, Kalimantan Selatan",
    "district": "Kota Banjarbaru",
    "categories": [
      "Wisata Sejarah",
      "Museum & Edukasi",
      "Budaya"
    ],
    "rating": 4.7,
    "image": "/images/destinasi/museum-lambung-mangkurat.jpg",
    "gallery": [
      "/images/destinasi/museum-lambung-mangkurat.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=L7VmSHQMjUM",
    "gmapsUrl": "https://maps.google.com/?q=-3.4408,114.8322",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Museum negeri provinsi Kalimantan Selatan yang menyimpan ribuan koleksi sejarah Kesultanan Banjar, peninggalan Kerajaan Negara Dipa, alat musik gamelan Banjar, hingga artefak budaya suku Dayak Meratus.",
    "signalStatus": {
      "telkomsel": "4G Sangat Cepat (Tengah Kota Banjarbaru).",
      "others": "4G Sangat Cepat semua operator.",
      "fieldSummary": "Sinyal penuh dan mendukung tiket nontunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": false,
      "recommendedCash": 50000,
      "recommendedCashFormatted": "Rp 50.000 / orang",
      "lastAtmLocation": "Jl. A. Yani Km 36 Banjarbaru",
      "atmDistanceKm": 0.2,
      "notes": "Sinyal penuh dan mendukung tiket nontunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Akses tepat di jalan utama lintas provinsi",
      "simaksiDomestic": 5000,
      "simaksiFormatted": "Rp 5.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Selasa - Minggu (08.00 - 16.00 WITA)"
    },
    "activities": [
      {
        "name": "Tur Galeri Sejarah Kerajaan Banjar",
        "desc": "Mempelajari silsilah Kesultanan Banjar dan koleksi mahkota replika.",
        "icon": "museum",
        "timing": "08.30 - 15.00 WITA"
      },
      {
        "name": "Melihat Koleksi Etnografi Dayak & Geologi",
        "desc": "Mengenal ragam pusaka, keramik kuno, dan batuan tambang Kalsel.",
        "icon": "history_edu",
        "timing": "09.00 - 15.30 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "UPTD Museum Lambung Mangkurat",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 511 4772031",
        "notes": "Wilayah Kota Banjarbaru"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "amanah-borneo-park",
    "name": "Amanah Borneo Park",
    "tagline": "Taman Rekreasi Keluarga, Agrowisata & Outbound Terlengkap",
    "location": "Jl. Taruna Bhakti, Palam, Cempaka, Kota Banjarbaru, Kalimantan Selatan",
    "district": "Kota Banjarbaru",
    "categories": [
      "Wisata Keluarga",
      "Agrowisata",
      "Taman Hiburan"
    ],
    "rating": 4.5,
    "image": "/images/destinasi/amanah-borneo-park.jpg",
    "gallery": [
      "/images/destinasi/amanah-borneo-park.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=oEZYG4bKAos",
    "gmapsUrl": "https://maps.google.com/?q=-3.4736,114.8531",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Kawasan wisata keluarga terpadu di Banjarbaru dengan puluhan wahana seperti sepeda udara, jembatan goyang, taman kelinci, wisata petik buah, kolam renang anak, dan flying fox.",
    "signalStatus": {
      "telkomsel": "4G Stabil di seluruh kawasan taman.",
      "others": "4G Stabil semua operator.",
      "fieldSummary": "Seluruh loket tiket dan kantin menerima pembayaran QRIS.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": false,
      "recommendedCash": 100000,
      "recommendedCashFormatted": "Rp 100.000 / orang",
      "lastAtmLocation": "ATM Center Jl. A. Yani Banjarbaru",
      "atmDistanceKm": 5,
      "notes": "Seluruh loket tiket dan kantin menerima pembayaran QRIS."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Area parkir luas kendaraan pribadi & bus pariwisata",
      "simaksiDomestic": 85000,
      "simaksiFormatted": "Rp 85.000 / orang (Tiket terusan wahana)",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun (Akhir Pekan & Libur Sekolah)"
    },
    "activities": [
      {
        "name": "Wahana Sepeda Udara & Flying Fox",
        "desc": "Uji nyali melintasi area hijau dari ketinggian.",
        "icon": "attractions",
        "timing": "09.00 - 17.00 WITA"
      },
      {
        "name": "Edukasi Agrowisata & Petik Buah",
        "desc": "Mengenal budidaya buah tropis dan interaksi satwa jinak untuk anak.",
        "icon": "agriculture",
        "timing": "09.00 - 16.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Layanan Pengunjung Amanah Borneo Park",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 511 6749888",
        "notes": "Wilayah Kota Banjarbaru"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "kampung-purun",
    "name": "Kampung Purun Palam Banjarbaru",
    "tagline": "Sentra Kriya Anyaman Purun Ramah Lingkungan Khas Banjar",
    "location": "Kelurahan Palam, Kecamatan Cempaka, Kota Banjarbaru, Kalimantan Selatan",
    "district": "Kota Banjarbaru",
    "categories": [
      "Wisata Budaya & UMKM",
      "Kerajinan Lokal",
      "Edukasi"
    ],
    "rating": 4.6,
    "image": "/images/destinasi/kampung-purun.jpg",
    "gallery": [
      "/images/destinasi/kampung-purun.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=0CB4APp-tCY",
    "gmapsUrl": "https://maps.google.com/?q=-3.4883,114.8195",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Perkampungan perajin tikar, tas, dan bakul anyaman dari rumput purun rawa. Menjadi destinasi eduwisata kriya unggulan sekaligus pemasok produk kerajinan ramah lingkungan dari lahan basah Kalimantan.",
    "signalStatus": {
      "telkomsel": "4G Stabil di kawasan Palam Banjarbaru.",
      "others": "4G Cukup Baik.",
      "fieldSummary": "Sebagian besar pengrajin telah memiliki kode QRIS.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 100000,
      "recommendedCashFormatted": "Rp 100.000 / orang",
      "lastAtmLocation": "Pasar Bauntung / Banjarbaru Kota",
      "atmDistanceKm": 4,
      "notes": "Sebagian besar pengrajin telah memiliki kode QRIS."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Akses mudah kendaraan roda dua dan empat",
      "simaksiDomestic": 0,
      "simaksiFormatted": "Gratis masuk kawasan",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun (08.00 - 17.00 WITA)"
    },
    "activities": [
      {
        "name": "Belanja Produk Anyaman Purun Modern",
        "desc": "Membeli tas, topi, dan dekorasi rumah berbahan purun warna-warni.",
        "icon": "shopping_bag",
        "timing": "09.00 - 17.00 WITA"
      },
      {
        "name": "Belajar Menganyam Rumput Purun",
        "desc": "Mengikuti kelas singkat menganyam bersama ibu-ibu pengrajin Palam.",
        "icon": "handyman",
        "timing": "09.00 - 15.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Kelompok Pengrajin Al-Firdaus Palam",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 821 5300 4411",
        "notes": "Wilayah Kota Banjarbaru"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "pasar-terapung-lok-baintan",
    "name": "Pasar Terapung Lok Baintan",
    "tagline": "Pasar Terapung Paling Autentik di Sungai Martapura Sejak Abad ke-18",
    "location": "Desa Sungai Pinang (Lok Baintan), Sungai Tabuk, Kabupaten Banjar, Kalimantan Selatan",
    "district": "Kabupaten Banjar",
    "categories": [
      "Wisata Budaya & Sungai",
      "Pasar Terapung",
      "Ikon Kalsel"
    ],
    "rating": 4.9,
    "image": "/images/destinasi/pasar-terapung-lok-baintan.jpg",
    "gallery": [
      "/images/destinasi/pasar-terapung-lok-baintan.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=GL205IWH528",
    "gmapsUrl": "https://maps.google.com/?q=-3.2886,114.6681",
    "packSize": "4.8 MB",
    "packSizeBytes": 5033164,
    "overview": "Pasar terapung alami paling otentik di Kalimantan Selatan. Ratusan jukung berkumpul setiap pagi di aliran Sungai Martapura membawa hasil kebun segar, sarapan tradisional, dan suasana budaya sungai Banjar yang masih murni.",
    "signalStatus": {
      "telkomsel": "4G Stabil (Telkomsel 4G baik di dermaga Lok Baintan).",
      "others": "3G / 4G Lemah di beberapa belokan sungai.",
      "fieldSummary": "Sinyal cukup baik namun disarankan membawa uang pecahan kecil untuk transaksi di atas jukung.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 200000,
      "recommendedCashFormatted": "Rp 200.000 / orang",
      "lastAtmLocation": "Dermaga Lok Baintan / Sungai Tabuk",
      "atmDistanceKm": 5,
      "notes": "Sinyal cukup baik namun disarankan membawa uang pecahan kecil untuk transaksi di atas jukung."
    },
    "logistics": {
      "kelotokCharterPerDay": 250000,
      "kelotokFormatted": "Rp 250.000 - Rp 350.000 (Charter kelotok dari Siring / Dermaga)",
      "simaksiDomestic": 0,
      "simaksiFormatted": "Gratis masuk sungai",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Sepanjang Tahun (Pukul 05.30 - 08.30 WITA)"
    },
    "activities": [
      {
        "name": "Berbelanja Buah & Kue di Atas Jukung",
        "desc": "Berinteraksi langsung dengan acil jukung menggunakan perahu wisata.",
        "icon": "directions_boat",
        "timing": "06.00 - 08.30 WITA"
      },
      {
        "name": "Fotografi Budaya Sungai Pagi Hari",
        "desc": "Mengabadikan ratusan perahu warna-warni dan topi tanggui khas Banjar.",
        "icon": "photo_camera",
        "timing": "06.00 - 07.30 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pokdarwis Lok Baintan",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 812 5001 8899",
        "notes": "Wilayah Kabupaten Banjar"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "bukit-matang-kaladan",
    "name": "Bukit Matang Kaladan & Waduk Riam Kanan",
    "tagline": "Raja Ampat-nya Kalimantan Selatan dengan Gugusan Pulau Hijau",
    "location": "Desa Tiwingan Lama, Kecamatan Aranio, Kabupaten Banjar, Kalimantan Selatan",
    "district": "Kabupaten Banjar",
    "categories": [
      "Wisata Alam & Bukit",
      "Panorama Waduk",
      "Sunrise Spot"
    ],
    "rating": 4.8,
    "image": "/images/destinasi/bukit-matang-kaladan.jpg",
    "gallery": [
      "/images/destinasi/bukit-matang-kaladan.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=FPqss1Omtys",
    "gmapsUrl": "https://maps.google.com/?q=-3.5042,115.0258",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Puncak bukit setinggi sekitar 400 mdpl yang menyuguhkan panorama memukau gugusan pulau-pulau hijau di tengah Waduk Riam Kanan, sering dijuluki sebagai Raja Ampat versi Kalimantan Selatan.",
    "signalStatus": {
      "telkomsel": "4G Terbatas (Telkomsel 4G di puncak bukit; lemah di kaki bukit).",
      "others": "Blankspot untuk beberapa operator di lereng bawah.",
      "fieldSummary": "Pembayaran ojek pendakian dan warung puncak umumnya tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 150000,
      "recommendedCashFormatted": "Rp 150.000 / orang",
      "lastAtmLocation": "Kecamatan Karang Intan / Kota Martapura",
      "atmDistanceKm": 24,
      "notes": "Pembayaran ojek pendakian dan warung puncak umumnya tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 50000,
      "kelotokFormatted": "Rp 50.000 PP (Ojek trail ke puncak) atau trekking 30 menit",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Mei - Oktober (Sunrise & Lautan Awan)"
    },
    "activities": [
      {
        "name": "Berburu Sunrise & Lautan Awan",
        "desc": "Mendaki atau naik ojek subuh menuju gardu pandang utama.",
        "icon": "wb_sunny",
        "timing": "05.30 - 08.00 WITA"
      },
      {
        "name": "Menyaksikan Panorama Waduk Riam Kanan",
        "desc": "Berfoto di dek kayu dengan latar gugusan pulau waduk.",
        "icon": "landscape",
        "timing": "06.00 - 17.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pokdarwis Tiwingan Lama Aranio",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 853 4899 1122",
        "notes": "Wilayah Kabupaten Banjar"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "bukit-batas-riam-kanan",
    "name": "Bukit Batas & Bukit Batu Riam Kanan",
    "tagline": "Spot Camping Sabana & Dermaga Wisata Perairan Riam Kanan",
    "location": "Desa Bunglai, Kecamatan Aranio, Kabupaten Banjar, Kalimantan Selatan",
    "district": "Kabupaten Banjar",
    "categories": [
      "Wisata Alam & Camping",
      "Trekking",
      "Danau Waduk"
    ],
    "rating": 4.8,
    "image": "/images/destinasi/bukit-batas-riam-kanan.jpg",
    "gallery": [
      "/images/destinasi/bukit-batas-riam-kanan.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=a1UE4azE8RA",
    "gmapsUrl": "https://maps.google.com/?q=-3.5194,115.0864",
    "packSize": "4.8 MB",
    "packSizeBytes": 5033164,
    "overview": "Destinasi petualangan favorit di kawasan Riam Kanan yang ditempuh dengan kelotok melintasi waduk dilanjutkan trekking ringan menuju padang savana luas dan tebing batu berlatar danau raksasa.",
    "signalStatus": {
      "telkomsel": "3G / Edge di puncak; Blankspot di dermaga perahu pedalaman.",
      "others": "Blankspot total di area perkemahan bawah.",
      "fieldSummary": "Wajib menyiapkan uang tunai dari Martapura/Aranio.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 250000,
      "recommendedCashFormatted": "Rp 250.000 / orang",
      "lastAtmLocation": "Kota Martapura",
      "atmDistanceKm": 28,
      "notes": "Wajib menyiapkan uang tunai dari Martapura/Aranio."
    },
    "logistics": {
      "kelotokCharterPerDay": 350000,
      "kelotokFormatted": "Rp 350.000 (Sewa kelotok dari Pelabuhan Tiwingan)",
      "simaksiDomestic": 15000,
      "simaksiFormatted": "Rp 15.000 / orang (Tiket & parkir)",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Musim Kemarau (Mei - Oktober)"
    },
    "activities": [
      {
        "name": "Susur Waduk Kelotok Menuju Dermaga",
        "desc": "Menyeberangi perairan luas Waduk Riam Kanan selama 45 menit.",
        "icon": "directions_boat",
        "timing": "07.00 - 16.00 WITA"
      },
      {
        "name": "Camping di Sabana Bukit Batas",
        "desc": "Mendirikan tenda menikmati bintang malam dan kabut pagi di atas waduk.",
        "icon": "camping",
        "timing": "Bermalam"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pos Penjaga Waduk PLTA Riam Kanan",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 511 4721110",
        "notes": "Wilayah Kabupaten Banjar"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "pulau-pinus-riam-kanan",
    "name": "Pulau Pinus & Pulau Datu Riam Kanan",
    "tagline": "Pulau Asri Berhutan Pinus di Tengah Perairan Waduk Riam Kanan",
    "location": "Desa Tiwingan Baru, Aranio, Kabupaten Banjar, Kalimantan Selatan",
    "district": "Kabupaten Banjar",
    "categories": [
      "Wisata Alam & Pulau",
      "Camping",
      "Rekreasi Air"
    ],
    "rating": 4.6,
    "image": "/images/destinasi/pulau-pinus-riam-kanan.jpg",
    "gallery": [
      "/images/destinasi/pulau-pinus-riam-kanan.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=T-cVYVetxlU",
    "gmapsUrl": "https://maps.google.com/?q=-3.5112,115.0419",
    "packSize": "4.8 MB",
    "packSizeBytes": 5033164,
    "overview": "Pulau kecil di tengah perairan Waduk Riam Kanan yang dipenuhi pohon pinus rindang, gazebo santai, ayunan tepi air, serta kerap menjadi lokasi berkemah dan piknik keluarga yang tenang.",
    "signalStatus": {
      "telkomsel": "3G / 4G Lemah (Telkomsel terbatas).",
      "others": "Blankspot untuk operator selain Telkomsel.",
      "fieldSummary": "Transaksi perahu dan warung di pulau menggunakan uang tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 200000,
      "recommendedCashFormatted": "Rp 200.000 / orang",
      "lastAtmLocation": "Martapura / Karang Intan",
      "atmDistanceKm": 25,
      "notes": "Transaksi perahu dan warung di pulau menggunakan uang tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 250000,
      "kelotokFormatted": "Rp 250.000 (Charter perahu PP dari Pelabuhan Tiwingan)",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Sepanjang Tahun"
    },
    "activities": [
      {
        "name": "Piknik & Bersantai di Hutan Pinus",
        "desc": "Menggelar tikar di bawah pohon pinus sejuk berhembus angin danau.",
        "icon": "park",
        "timing": "09.00 - 16.00 WITA"
      },
      {
        "name": "Wisata Perahu Keliling Pulau Waduk",
        "desc": "Melihat keramba ikan patin dan nila warga Aranio.",
        "icon": "sailing",
        "timing": "10.00 - 15.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Paguyuban Perahu Dermaga Tiwingan",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 813 5112 7788",
        "notes": "Wilayah Kabupaten Banjar"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "makam-guru-sekumpul",
    "name": "Kawasan Religi Sekumpul (Abah Guru Sekumpul)",
    "tagline": "Pusat Ziarah Ulama Besar Kalimantan Selatan di Martapura",
    "location": "Sekumpul, Kota Martapura, Kabupaten Banjar, Kalimantan Selatan",
    "district": "Kabupaten Banjar",
    "categories": [
      "Wisata Religi",
      "Ziarah Nusantara",
      "Pusat Budaya Islam"
    ],
    "rating": 5.0,
    "image": "/images/destinasi/makam-guru-sekumpul.jpg",
    "gallery": [
      "/images/destinasi/makam-guru-sekumpul.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=QuFB3I4vexM",
    "gmapsUrl": "https://maps.google.com/?q=-3.4283,114.8492",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Kompleks Musholla Ar-Raudhah dan Makam KH. Muhammad Zaini bin Abdul Ghani (Abah Guru Sekumpul). Menjadi pusat ziarah jutaan jamaah dari seluruh penjuru Indonesia dan mancanegara.",
    "signalStatus": {
      "telkomsel": "4G Sangat Cepat di jantung Kota Martapura.",
      "others": "4G Sangat Cepat semua operator.",
      "fieldSummary": "Seluruh UMKM kuliner, penginapan, dan toko sekitar mendukung QRIS.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": false,
      "recommendedCash": 100000,
      "recommendedCashFormatted": "Rp 100.000 / orang",
      "lastAtmLocation": "Sekumpul & Pusat Kota Martapura",
      "atmDistanceKm": 0.5,
      "notes": "Seluruh UMKM kuliner, penginapan, dan toko sekitar mendukung QRIS."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Akses jalan utama kota sangat mudah",
      "simaksiDomestic": 0,
      "simaksiFormatted": "Gratis",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun (Terutama Malam Senin & Haul)"
    },
    "activities": [
      {
        "name": "Ziarah & Mengikuti Pengajian Rutin",
        "desc": "Mengunjungi Musholla Ar-Raudhah yang megah dan tertib.",
        "icon": "mosque",
        "timing": "Pagi - Malam Hari"
      },
      {
        "name": "Kuliner & Belanja Busana Muslim Martapura",
        "desc": "Menjelajahi kuliner khas Banjar di sepanjang Jalan Sekumpul.",
        "icon": "restaurant",
        "timing": "08.00 - 22.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Posko Relawan Sekumpul Martapura",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 511 4721999",
        "notes": "Wilayah Kabupaten Banjar"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "tahura-sultan-adam",
    "name": "Taman Hutan Raya (Tahura) Sultan Adam Mandiangin",
    "tagline": "Kawasan Konservasi Pegunungan, Glamping & Benteng Belanda",
    "location": "Desa Mandiangin, Kecamatan Karang Intan, Kabupaten Banjar, Kalimantan Selatan",
    "district": "Kabupaten Banjar",
    "categories": [
      "Wisata Alam & Pegunungan",
      "Konservasi",
      "Camping & Glamping"
    ],
    "rating": 4.7,
    "image": "/images/destinasi/tahura-sultan-adam.jpg",
    "gallery": [
      "/images/destinasi/tahura-sultan-adam.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=7d-_ayAk1WU",
    "gmapsUrl": "https://maps.google.com/?q=-3.4891,114.9742",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Kawasan konservasi alam pegunungan seluas 112.000 hektar dengan udara sejuk, spot pemandangan awan pagi (Bukit Tirai Hujan), situs peninggalan benteng Belanda, kolam pemandian alam, dan penangkaran rusa.",
    "signalStatus": {
      "telkomsel": "4G Stabil di gerbang utama & area glamping Mandiangin.",
      "others": "3G / 4G Lemah di beberapa jalur hutan dalam.",
      "fieldSummary": "Gerbang loket telah melayani pembayaran tiket nontunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 150000,
      "recommendedCashFormatted": "Rp 150.000 / orang",
      "lastAtmLocation": "Karang Intan / Kota Martapura",
      "atmDistanceKm": 16,
      "notes": "Gerbang loket telah melayani pembayaran tiket nontunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Kendaraan roda 2/4 dapat naik hingga puncak parkir atas",
      "simaksiDomestic": 15000,
      "simaksiFormatted": "Rp 15.000 / orang (Tiket masuk Tahura)",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Mei - Oktober (Pagi Hari untuk Lautan Awan)"
    },
    "activities": [
      {
        "name": "Menyaksikan Lautan Awan di Bukit Tirai Hujan",
        "desc": "Menikmati sunrise dan kabut tebal dari ketinggian Mandiangin.",
        "icon": "cloud",
        "timing": "05.30 - 08.00 WITA"
      },
      {
        "name": "Mengunjungi Situs Benteng Belanda & Penangkaran Rusa",
        "desc": "Belajar sejarah kolonial di puncak hutan pinus.",
        "icon": "forest",
        "timing": "08.00 - 16.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "UPTD Tahura Sultan Adam",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 511 4781234",
        "notes": "Wilayah Kabupaten Banjar"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "pasar-intan-martapura",
    "name": "Taman Cahaya Bumi Selamat (Pasar Intan Martapura)",
    "tagline": "Pusat Perdagangan Batu Permata & Intan Terbesar di Indonesia",
    "location": "Jl. Ahmad Yani Km 40, Martapura, Kabupaten Banjar, Kalimantan Selatan",
    "district": "Kabupaten Banjar",
    "categories": [
      "Wisata Belanja & Budaya",
      "Batu Permata",
      "Ikon Martapura"
    ],
    "rating": 4.7,
    "image": "/images/destinasi/pasar-intan-martapura.jpg",
    "gallery": [
      "/images/destinasi/pasar-intan-martapura.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=9hQArlAVLtE",
    "gmapsUrl": "https://maps.google.com/?q=-3.4119,114.8475",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Pusat wisata belanja batu mulia, intan Kalimantan, batu kecubung, mutiara air tawar, serta oleh-oleh khas Banjar di jantung Kota Serambi Mekkah Martapura.",
    "signalStatus": {
      "telkomsel": "4G Penuh di pusat kota Martapura.",
      "others": "4G Penuh semua operator.",
      "fieldSummary": "Seluruh toko permata dan suvenir siap menerima QRIS dan transfer bank.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": false,
      "recommendedCash": 150000,
      "recommendedCashFormatted": "Rp 150.000 / orang",
      "lastAtmLocation": "ATM Center Pertokoan Cahaya Bumi Selamat",
      "atmDistanceKm": 0.1,
      "notes": "Seluruh toko permata dan suvenir siap menerima QRIS dan transfer bank."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Tepat di jalur utama Jl. A. Yani",
      "simaksiDomestic": 0,
      "simaksiFormatted": "Gratis masuk kawasan",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Setiap Hari (09.00 - 17.00 WITA)"
    },
    "activities": [
      {
        "name": "Belanja Permata, Intan & Kecubung",
        "desc": "Mencari perhiasan asli Kalimantan bersertifikat di kios CBS.",
        "icon": "diamond",
        "timing": "09.00 - 17.00 WITA"
      },
      {
        "name": "Melihat Penggosokan Batu Mulia",
        "desc": "Mengamati pengrajin lokal memoles batu permata mentah.",
        "icon": "handyman",
        "timing": "10.00 - 15.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Dinas Pariwisata Kabupaten Banjar",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 511 4721456",
        "notes": "Wilayah Kabupaten Banjar"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "pulau-bakut",
    "name": "Taman Wisata Alam Pulau Bakut",
    "tagline": "Pusat Konservasi Bekantan Ikonik di Bawah Jembatan Barito",
    "location": "Kecamatan Anjir Muara, Kabupaten Barito Kuala, Kalimantan Selatan",
    "district": "Kabupaten Barito Kuala",
    "categories": [
      "Wisata Alam & Konservasi",
      "Habitat Bekantan",
      "Ekowisata Mangrove"
    ],
    "rating": 4.7,
    "image": "/images/destinasi/pulau-bakut.jpg",
    "gallery": [
      "/images/destinasi/pulau-bakut.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=h2h2Q5yJDkk",
    "gmapsUrl": "https://maps.google.com/?q=-3.2175,114.5572",
    "packSize": "4.8 MB",
    "packSizeBytes": 5033164,
    "overview": "Pulau konservasi di tengah Sungai Barito tepat di bawah bentang Jembatan Barito. Dilengkapi jembatan titian kayu (boardwalk) sepanjang hutan mangrove untuk melihat bekantan secara aman dan dekat.",
    "signalStatus": {
      "telkomsel": "4G Stabil (Telkomsel 4G penuh di area Jembatan Barito).",
      "others": "4G Cukup Baik.",
      "fieldSummary": "Loket penyeberangan perahu menerima tunai dan QRIS.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 100000,
      "recommendedCashFormatted": "Rp 100.000 / orang",
      "lastAtmLocation": "Anjir Muara / Handil Bakti Banjarmasin",
      "atmDistanceKm": 8,
      "notes": "Loket penyeberangan perahu menerima tunai dan QRIS."
    },
    "logistics": {
      "kelotokCharterPerDay": 20000,
      "kelotokFormatted": "Rp 20.000 / orang (Perahu kelotok penyeberangan PP)",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang (Tiket BKSDA)",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Pagi (07.00 - 10.00) & Sore (15.30 - 17.30 WITA)"
    },
    "activities": [
      {
        "name": "Observasi Bekantan di Jalur Boardwalk",
        "desc": "Mengamati kawanan bekantan makan daun rambai di atas pohon.",
        "icon": "nature_people",
        "timing": "08.00 - 10.00 WITA"
      },
      {
        "name": "Edukasi Ekosistem Mangrove Air Payau",
        "desc": "Menyusuri hutan nipah dan rambai di sepanjang sungai.",
        "icon": "eco",
        "timing": "08.00 - 17.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "BKSDA Kalsel Pos Pulau Bakut",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 511 4772017",
        "notes": "Wilayah Kabupaten Barito Kuala"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "pulau-kaget",
    "name": "Cagar Alam Pulau Kaget",
    "tagline": "Suaka Margasatwa Delta Muara Barito Habitat Bekantan & Elang",
    "location": "Kecamatan Tabunganen, Kabupaten Barito Kuala, Kalimantan Selatan",
    "district": "Kabupaten Barito Kuala",
    "categories": [
      "Wisata Alam & Konservasi",
      "Cagar Alam",
      "River Safari"
    ],
    "rating": 4.5,
    "image": "/images/destinasi/pulau-kaget.jpg",
    "gallery": [
      "/images/destinasi/pulau-kaget.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=qgRoTTagJSE",
    "gmapsUrl": "https://maps.google.com/?q=-3.4401,114.5021",
    "packSize": "4.8 MB",
    "packSizeBytes": 5033164,
    "overview": "Pulau delta alami di muara Sungai Barito yang menjadi kawasan konservasi tertua bagi bekantan dan burung air Kalimantan. Ditempuh dengan kelotok bermesin dari dermaga Banjarmasin atau Tabunganen.",
    "signalStatus": {
      "telkomsel": "3G / Edge (Telkomsel lemah di muara sungai).",
      "others": "Blankspot untuk sebagian besar operator lain.",
      "fieldSummary": "Wajib membawa uang tunai untuk sewa perahu nelayan lokal.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 250000,
      "recommendedCashFormatted": "Rp 250.000 / orang",
      "lastAtmLocation": "Pelabuhan Trisakti / Kota Banjarmasin",
      "atmDistanceKm": 18,
      "notes": "Wajib membawa uang tunai untuk sewa perahu nelayan lokal."
    },
    "logistics": {
      "kelotokCharterPerDay": 450000,
      "kelotokFormatted": "Rp 450.000 (Charter kelotok PP dari Banjarmasin)",
      "simaksiDomestic": 0,
      "simaksiFormatted": "Izin konservasi (Simaksi BKSDA)",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Pagi Hari (06.30 - 10.00 WITA)"
    },
    "activities": [
      {
        "name": "Safari Perahu Mengitari Muara Barito",
        "desc": "Melihat satwa liar di tepian hutan bakau tanpa mengganggu ekosistem.",
        "icon": "directions_boat",
        "timing": "07.00 - 10.00 WITA"
      },
      {
        "name": "Birdwatching Burung Air Muara",
        "desc": "Mengamati bangau, kuntul, dan elang bondol di muara sungai.",
        "icon": "visibility",
        "timing": "07.00 - 09.30 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "BKSDA Resort Tabunganen",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 511 4772017",
        "notes": "Wilayah Kabupaten Barito Kuala"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "jembatan-barito",
    "name": "Wisata Jembatan Barito",
    "tagline": "Jembatan Gantung Ikonik Membelah Sungai Terlebar di Kalsel",
    "location": "Anjir Muara, Kabupaten Barito Kuala, Kalimantan Selatan",
    "district": "Kabupaten Barito Kuala",
    "categories": [
      "Landmark & Arsitektur",
      "Sunset Spot",
      "Wisata Sungai"
    ],
    "rating": 4.7,
    "image": "/images/destinasi/jembatan-barito.jpg",
    "gallery": [
      "/images/destinasi/jembatan-barito.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=FUBgHD4J-as",
    "gmapsUrl": "https://maps.google.com/?q=-3.2158,114.5579",
    "packSize": "4.8 MB",
    "packSizeBytes": 5033164,
    "overview": "Jembatan gantung megah sepanjang 1.082 meter yang melintasi Sungai Barito dan Pulau Bakut. Menjadi spot favorit menikmati pemandangan kapal tongkang serta matahari terbenam yang memukau.",
    "signalStatus": {
      "telkomsel": "4G Stabil semua operator.",
      "others": "4G Stabil.",
      "fieldSummary": "Warung jagung bakar dan kopi di tepian mendukung QRIS dan tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 100000,
      "recommendedCashFormatted": "Rp 100.000 / orang",
      "lastAtmLocation": "Handil Bakti / Anjir Muara",
      "atmDistanceKm": 6,
      "notes": "Warung jagung bakar dan kopi di tepian mendukung QRIS dan tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Berada di jalur lintas Trans Kalimantan",
      "simaksiDomestic": 0,
      "simaksiFormatted": "Gratis (Hanya parkir kendaraan)",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Sore Hari (16.30 - 18.30 WITA)"
    },
    "activities": [
      {
        "name": "Menikmati Sunset Sungai Barito",
        "desc": "Menyaksikan semburat senja di balik jembatan gantung.",
        "icon": "wb_twilight",
        "timing": "17.30 - 18.30 WITA"
      },
      {
        "name": "Kuliner Jagung Bakar & Kopi Tepi Sungai",
        "desc": "Bersantai bersama warga lokal di area rest area jembatan.",
        "icon": "restaurant",
        "timing": "16.00 - 22.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Dinas Perhubungan Barito Kuala",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 511 4799111",
        "notes": "Wilayah Kabupaten Barito Kuala"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "siring-marabahan",
    "name": "Siring Ulek Marabahan & Tugu Bahalap",
    "tagline": "Taman Tepi Pertemuan Sungai Barito & Sungai Negara",
    "location": "Kota Marabahan, Kabupaten Barito Kuala, Kalimantan Selatan",
    "district": "Kabupaten Barito Kuala",
    "categories": [
      "Wisata Kota & Sungai",
      "Kuliner Daerah",
      "Taman Publik"
    ],
    "rating": 4.6,
    "image": "/images/destinasi/siring-marabahan.jpg",
    "gallery": [
      "/images/destinasi/siring-marabahan.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=1XwOlPEGNaQ",
    "gmapsUrl": "https://maps.google.com/?q=-2.9765,114.7647",
    "packSize": "4.8 MB",
    "packSizeBytes": 5033164,
    "overview": "Kawasan tepi sungai utama di ibu kota Kabupaten Barito Kuala yang menyuguhkan pemandangan pertemuan arus Sungai Barito dan Sungai Bahan (Negara), lengkap dengan ruang santai dan kuliner khas Bakumpai.",
    "signalStatus": {
      "telkomsel": "4G Penuh di pusat Kota Marabahan.",
      "others": "4G Stabil semua operator.",
      "fieldSummary": "Pelaku UMKM siring rata-rata sudah menerima pembayaran QRIS.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": false,
      "recommendedCash": 100000,
      "recommendedCashFormatted": "Rp 100.000 / orang",
      "lastAtmLocation": "Pusat Kota Marabahan",
      "atmDistanceKm": 0.5,
      "notes": "Pelaku UMKM siring rata-rata sudah menerima pembayaran QRIS."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Akses darat jalan beraspal",
      "simaksiDomestic": 0,
      "simaksiFormatted": "Gratis",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Sore hingga Malam Hari"
    },
    "activities": [
      {
        "name": "Jalan Santai Tepi Sungai Pertemuan Arus",
        "desc": "Melihat aktivitas transportasi air tradisional menuju pedalaman Barito.",
        "icon": "directions_walk",
        "timing": "16.30 - 18.30 WITA"
      },
      {
        "name": "Wisata Kuliner Khas Bakumpai",
        "desc": "Mencicipi ikan patin bakar dan wadai khas Marabahan.",
        "icon": "restaurant",
        "timing": "17.00 - 22.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Disporabudpar Kabupaten Barito Kuala",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 511 4799234",
        "notes": "Wilayah Kabupaten Barito Kuala"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "goa-batu-hapu",
    "name": "Goa Batu Hapu Binuang",
    "tagline": "Gua Karst Bersejarah Legenda Angui dengan Sinar Matahari Alami",
    "location": "Desa Batu Hapu, Kecamatan Hatungun, Kabupaten Tapin, Kalimantan Selatan",
    "district": "Kabupaten Tapin",
    "categories": [
      "Wisata Alam & Gua",
      "Geowisata Karst",
      "Legenda Budaya"
    ],
    "rating": 4.6,
    "image": "/images/destinasi/goa-batu-hapu.jpg",
    "gallery": [
      "/images/destinasi/goa-batu-hapu.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=JGqobJ6W-GQ",
    "gmapsUrl": "https://maps.google.com/?q=-3.0581,115.2224",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Gua batu kapur raksasa di kaki Pegunungan Meratus dengan stalaktit dan stalakmit menakjubkan. Memiliki lubang atap alami (sinkhole) yang memancarkan berkas cahaya matahari dramatis ke dalam gua serta terikat legenda rakyat Dayak-Banjar.",
    "signalStatus": {
      "telkomsel": "3G / 4G Terbatas (Telkomsel cukup stabil di area parkir gua).",
      "others": "Lemah di dalam area gua.",
      "fieldSummary": "Tiket masuk dan pemandu lokal menggunakan uang tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 120000,
      "recommendedCashFormatted": "Rp 120.000 / orang",
      "lastAtmLocation": "Pasar Binuang, Kabupaten Tapin",
      "atmDistanceKm": 16,
      "notes": "Tiket masuk dan pemandu lokal menggunakan uang tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Akses kendaraan roda 2 dan roda 4 hingga area parkir",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Pagi - Siang (09.00 - 14.00 WITA untuk cahaya gua)"
    },
    "activities": [
      {
        "name": "Eksplorasi Ruang Utama Gua Kapur",
        "desc": "Menyusuri tangga batu dan melihat formasi batu berbentuk kapal.",
        "icon": "landscape",
        "timing": "09.00 - 14.00 WITA"
      },
      {
        "name": "Fotografi Ray of Light Alami",
        "desc": "Mengabadikan berkas cahaya matahari menembus celah atap gua.",
        "icon": "photo_camera",
        "timing": "10.00 - 13.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pokdarwis Batu Hapu Tapin",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 852 4911 2200",
        "notes": "Wilayah Kabupaten Tapin"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "bendungan-tapin",
    "name": "Bendungan Tapin (Waduk Tapin)",
    "tagline": "Bendungan Raksasa Berlatar Pegunungan Meratus",
    "location": "Desa Pipitak Jaya, Kecamatan Piani, Kabupaten Tapin, Kalimantan Selatan",
    "district": "Kabupaten Tapin",
    "categories": [
      "Wisata Alam & Waduk",
      "Infrastruktur Ikonik",
      "Panorama"
    ],
    "rating": 4.7,
    "image": "/images/destinasi/bendungan-tapin.jpg",
    "gallery": [
      "/images/destinasi/bendungan-tapin.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=VpcejUZhexc",
    "gmapsUrl": "https://maps.google.com/?q=-2.9936,115.2761",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Proyek strategis nasional bendungan di kaki Pegunungan Meratus yang bertransformasi menjadi destinasi wisata air dan spot panorama perbukitan hijau dengan jembatan layang serta gardu pandang.",
    "signalStatus": {
      "telkomsel": "4G Stabil di area gerbang bendungan.",
      "others": "3G / 4G Terbatas di sisi perbukitan.",
      "fieldSummary": "Warung warga di sekitar kawasan wisata menerima QRIS dan tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 100000,
      "recommendedCashFormatted": "Rp 100.000 / orang",
      "lastAtmLocation": "Kota Rantau, Kabupaten Tapin",
      "atmDistanceKm": 22,
      "notes": "Warung warga di sekitar kawasan wisata menerima QRIS dan tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Jalan aspal mulus menuju Kecamatan Piani",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang (Parkir & masuk kawasan)",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Pagi & Sore Hari"
    },
    "activities": [
      {
        "name": "Menikmati Panorama Danau Bendungan",
        "desc": "Melihat hamparan air tenang dikelilingi perbukitan Meratus.",
        "icon": "water",
        "timing": "07.30 - 17.30 WITA"
      },
      {
        "name": "Bersantai di Taman Kawasan Bendungan",
        "desc": "Menikmati angin pegunungan dan kuliner warga setempat.",
        "icon": "park",
        "timing": "15.30 - 18.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pengelola Kawasan Bendungan Tapin",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 517 31234",
        "notes": "Wilayah Kabupaten Tapin"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "makam-datu-sanggul",
    "name": "Wisata Religi Makam Datu Sanggul",
    "tagline": "Makam Tokoh Ulama Legendaris Abad ke-18 di Tatakan Tapin",
    "location": "Desa Tatakan, Kecamatan Tapin Selatan, Kabupaten Tapin, Kalimantan Selatan",
    "district": "Kabupaten Tapin",
    "categories": [
      "Wisata Religi",
      "Ziarah Sejarah",
      "Budaya Islam"
    ],
    "rating": 4.8,
    "image": "/images/destinasi/makam-datu-sanggul.jpg",
    "gallery": [
      "/images/destinasi/makam-datu-sanggul.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=KVfRqMW598c",
    "gmapsUrl": "https://maps.google.com/?q=-3.0247,115.1078",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Kompleks makam Syekh Abdussamad (Datu Sanggul), ulama legendaris sahabat Datu Kelampaian yang sangat dihormati masyarakat Kalimantan Selatan. Ramai dikunjungi peziarah setiap hari.",
    "signalStatus": {
      "telkomsel": "4G Stabil di sepanjang jalan lintas Tatakan.",
      "others": "4G Stabil semua operator.",
      "fieldSummary": "Pedagang sekitar masjid dan makam banyak yang menerima QRIS.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 100000,
      "recommendedCashFormatted": "Rp 100.000 / orang",
      "lastAtmLocation": "Tatakan / Pasar Rantau",
      "atmDistanceKm": 5,
      "notes": "Pedagang sekitar masjid dan makam banyak yang menerima QRIS."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Dekat jalan raya nasional Trans Kalimantan",
      "simaksiDomestic": 0,
      "simaksiFormatted": "Gratis (Infaq sukarela)",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun"
    },
    "activities": [
      {
        "name": "Ziarah ke Kubah Datu Sanggul",
        "desc": "Membaca doa dan mengenal sejarah penyebaran Islam di Tanah Banjar.",
        "icon": "mosque",
        "timing": "07.00 - 22.00 WITA"
      },
      {
        "name": "Membeli Oleh-oleh Khas Rantau",
        "desc": "Membeli aneka kue tradisional dan suvenir religi.",
        "icon": "shopping_bag",
        "timing": "08.00 - 20.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pengelola Kubah Datu Sanggul",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 517 31456",
        "notes": "Wilayah Kabupaten Tapin"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "bekantan-tapin",
    "name": "Kawasan Ekowisata Bekantan Lokpaikat",
    "tagline": "Konservasi Bekantan Lahan Basah di Hutan Galam Tapin",
    "location": "Desa Pabaungan Hilir / Lokpaikat, Kabupaten Tapin, Kalimantan Selatan",
    "district": "Kabupaten Tapin",
    "categories": [
      "Wisata Alam & Konservasi",
      "Habitat Bekantan",
      "Edukasi"
    ],
    "rating": 4.7,
    "image": "/images/destinasi/bekantan-tapin.jpg",
    "gallery": [
      "/images/destinasi/bekantan-tapin.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=MFGvHXuwHH4",
    "gmapsUrl": "https://maps.google.com/?q=-2.9278,115.0721",
    "packSize": "4.8 MB",
    "packSizeBytes": 5033164,
    "overview": "Kawasan ekowisata konservasi habitat bekantan alami di ekosistem rawa dan hutan galam yang dikelola bersama masyarakat dan lembaga konservasi untuk melindungi populasi satwa endemik Kalimantan.",
    "signalStatus": {
      "telkomsel": "3G / 4G (Telkomsel cukup baik di titik masuk).",
      "others": "Lemah di area rawa dalam.",
      "fieldSummary": "Disarankan menyiapkan uang tunai untuk pemandu desa.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 120000,
      "recommendedCashFormatted": "Rp 120.000 / orang",
      "lastAtmLocation": "Kota Rantau, Kabupaten Tapin",
      "atmDistanceKm": 12,
      "notes": "Disarankan menyiapkan uang tunai untuk pemandu desa."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Akses darat dan jembatan kayu pengamatan",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Pagi (06.30 - 09.30) & Sore (16.00 - 17.30 WITA)"
    },
    "activities": [
      {
        "name": "Pengamatan Bekantan di Hutan Galam",
        "desc": "Menyaksikan kelompok bekantan mencari makan pucuk daun muda.",
        "icon": "nature_people",
        "timing": "07.00 - 09.30 WITA"
      },
      {
        "name": "Susur Rawa & Edukasi Konservasi",
        "desc": "Belajar pelestarian ekosistem rawa gambut dan satwa liar.",
        "icon": "eco",
        "timing": "08.00 - 16.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Sahabat Bekantan Indonesia / Pos Tapin",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 812 5188 7766",
        "notes": "Wilayah Kabupaten Tapin"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "loksado-bamboo-rafting",
    "name": "Loksado & Bamboo Rafting Sungai Amandit",
    "tagline": "Arung Jeram Rakit Bambu Tradisional Menembus Hutan Meratus",
    "location": "Kecamatan Loksado, Kabupaten Hulu Sungai Selatan, Kalimantan Selatan",
    "district": "Kabupaten Hulu Sungai Selatan",
    "categories": [
      "Wisata Petualangan",
      "Bamboo Rafting",
      "Budaya Dayak Meratus"
    ],
    "rating": 4.9,
    "image": "/images/destinasi/loksado-bamboo-rafting.jpg",
    "gallery": [
      "/images/destinasi/loksado-bamboo-rafting.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=YhRYI5D7Vq4",
    "gmapsUrl": "https://maps.google.com/?q=-2.7967,115.5019",
    "packSize": "4.8 MB",
    "packSizeBytes": 5033164,
    "overview": "Destinasi petualangan paling ikonik di Pegunungan Meratus. Wisatawan mengarungi jeram berbatu Sungai Amandit selama 2–3 jam menggunakan rakit bambu (balanting paring) yang dirakit langsung dan dikemudikan joki lokal Dayak Meratus.",
    "signalStatus": {
      "telkomsel": "3G / 4G di Desa Loksado; Blankspot di tengah jeram sungai.",
      "others": "Operator selain Telkomsel tidak memiliki sinyal di Loksado.",
      "fieldSummary": "Wajib membawa uang tunai karena jarak ATM cukup jauh di Kandangan.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 350000,
      "recommendedCashFormatted": "Rp 350.000 / orang",
      "lastAtmLocation": "Kota Kandangan, Hulu Sungai Selatan",
      "atmDistanceKm": 38,
      "notes": "Wajib membawa uang tunai karena jarak ATM cukup jauh di Kandangan."
    },
    "logistics": {
      "kelotokCharterPerDay": 350000,
      "kelotokFormatted": "Rp 350.000 / rakit bambu (Maksimal 3 penumpang + 1 joki)",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Sepanjang Tahun (Terbaik Mei - Oktober)"
    },
    "activities": [
      {
        "name": "Balanting Paring (Bamboo Rafting)",
        "desc": "Mengarungi jeram Sungai Amandit dengan rakit bambu sepanjang 15 km.",
        "icon": "kayaking",
        "timing": "09.00 - 15.00 WITA"
      },
      {
        "name": "Mengunjungi Balai Adat Dayak Meratus",
        "desc": "Mengenal tradisi aruh dan arsitektur rumah panjang suku Dayak Bukit.",
        "icon": "home_work",
        "timing": "10.00 - 16.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pokdarwis & Paguyuban Joki Rakit Loksado",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 852 4888 9900",
        "notes": "Wilayah Kabupaten Hulu Sungai Selatan"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "air-terjun-haratai",
    "name": "Air Terjun Haratai Loksado",
    "tagline": "Air Terjun Bertingkat Tiga di Tengah Hutan Hujan Meratus",
    "location": "Desa Haratai, Kecamatan Loksado, Kabupaten Hulu Sungai Selatan, Kalimantan Selatan",
    "district": "Kabupaten Hulu Sungai Selatan",
    "categories": [
      "Wisata Alam & Air Terjun",
      "Trekking Hutan",
      "Ekowisata"
    ],
    "rating": 4.8,
    "image": "/images/destinasi/air-terjun-haratai.jpg",
    "gallery": [
      "/images/destinasi/air-terjun-haratai.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=sthlZdsZ7f8",
    "gmapsUrl": "https://maps.google.com/?q=-2.8112,115.5345",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Air terjun setinggi 13 meter bertingkat tiga dengan kolam alami jernih dan sejuk di pedalaman Desa Haratai. Akses menuju lokasi melintasi jembatan gantung dan jalur perbukitan kayu manis.",
    "signalStatus": {
      "telkomsel": "Blankspot Total di lokasi air terjun.",
      "others": "Blankspot total semua operator.",
      "fieldSummary": "Seluruh transaksi ojek lokal dan warung desa wajib uang tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 200000,
      "recommendedCashFormatted": "Rp 200.000 / orang",
      "lastAtmLocation": "Kota Kandangan",
      "atmDistanceKm": 46,
      "notes": "Seluruh transaksi ojek lokal dan warung desa wajib uang tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 100000,
      "kelotokFormatted": "Rp 100.000 PP (Ojek gunung warga dari Loksado)",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Mei - Oktober"
    },
    "activities": [
      {
        "name": "Berenang di Kolam Alami Air Terjun",
        "desc": "Merasakan segarnya air pegunungan Meratus yang jernih.",
        "icon": "water_drop",
        "timing": "09.00 - 15.30 WITA"
      },
      {
        "name": "Trekking Hutan Kayu Manis & Jembatan Gantung",
        "desc": "Menyusuri kebun kayu manis warga Dayak Meratus.",
        "icon": "hiking",
        "timing": "08.30 - 14.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pokdarwis Desa Haratai Loksado",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 853 4900 1188",
        "notes": "Wilayah Kabupaten Hulu Sungai Selatan"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "air-panas-tanuhi",
    "name": "Pemandian Air Panas Alam Tanuhi",
    "tagline": "Kolam Relaksasi Sumber Belerang Alami di Kaki Meratus",
    "location": "Desa Tanuhi, Kecamatan Loksado, Kabupaten Hulu Sungai Selatan, Kalimantan Selatan",
    "district": "Kabupaten Hulu Sungai Selatan",
    "categories": [
      "Wisata Relaksasi",
      "Air Panas Alami",
      "Keluarga"
    ],
    "rating": 4.6,
    "image": "/images/destinasi/air-panas-tanuhi.jpg",
    "gallery": [
      "/images/destinasi/air-panas-tanuhi.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=khLqXeB2oqA",
    "gmapsUrl": "https://maps.google.com/?q=-2.7905,115.4682",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Objek wisata pemandian air panas belerang alami di tengah sejuknya lembah Pegunungan Meratus. Sangat cocok untuk memulihkan stamina setelah aktivitas bamboo rafting dan trekking.",
    "signalStatus": {
      "telkomsel": "4G Lemah (Telkomsel tersedia di area cottage Tanuhi).",
      "others": "Blankspot untuk operator lain.",
      "fieldSummary": "Loket resmi menerima tunai dan beberapa cottage mendukung transfer.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 150000,
      "recommendedCashFormatted": "Rp 150.000 / orang",
      "lastAtmLocation": "Kota Kandangan",
      "atmDistanceKm": 33,
      "notes": "Loket resmi menerima tunai dan beberapa cottage mendukung transfer."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Kendaraan roda 2/4 bisa masuk langsung ke area parkir",
      "simaksiDomestic": 15000,
      "simaksiFormatted": "Rp 15.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun (Terbaik Pagi & Sore)"
    },
    "activities": [
      {
        "name": "Berendam Air Panas Belerang Alami",
        "desc": "Relaksasi otot di kolam hangat bersuhu 38-40 derajat Celcius.",
        "icon": "hot_tub",
        "timing": "08.00 - 18.00 WITA"
      },
      {
        "name": "Menginap di Cottage Lembah Meratus",
        "desc": "Menikmati suasana hutan pegunungan yang tenang.",
        "icon": "cabin",
        "timing": "Bermalam"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pengelola Wisata Air Panas Tanuhi",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 517 21900",
        "notes": "Wilayah Kabupaten Hulu Sungai Selatan"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "bukit-langara",
    "name": "Bukit Langara Loksado",
    "tagline": "Puncak Batu Raksasa Menghadap Kelokan Sungai Amandit",
    "location": "Desa Lumpangi, Loksado, Kabupaten Hulu Sungai Selatan, Kalimantan Selatan",
    "district": "Kabupaten Hulu Sungai Selatan",
    "categories": [
      "Wisata Alam & Pendakian",
      "Sunrise Spot",
      "Geowisata"
    ],
    "rating": 4.8,
    "image": "/images/destinasi/bukit-langara.jpg",
    "gallery": [
      "/images/destinasi/bukit-langara.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=MNjt2vLq-4E",
    "gmapsUrl": "https://maps.google.com/?q=-2.7851,115.3982",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Bukit batu karst menjulang di gerbang kawasan Loksado dengan pemandangan spektakuler hamparan Pegunungan Meratus dan kelokan Sungai Amandit dari ketinggian setelah pendakian sekitar 45 menit.",
    "signalStatus": {
      "telkomsel": "4G Stabil di puncak bukit (Telkomsel).",
      "others": "3G / Lemah di pos pendakian.",
      "fieldSummary": "Biaya masuk dan parkir dikelola karang taruna secara tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 100000,
      "recommendedCashFormatted": "Rp 100.000 / orang",
      "lastAtmLocation": "Kota Kandangan",
      "atmDistanceKm": 25,
      "notes": "Biaya masuk dan parkir dikelola karang taruna secara tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Jalur aspal hingga Desa Lumpangi",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Musim Kemarau (Subuh & Pagi Hari)"
    },
    "activities": [
      {
        "name": "Trekking Sunrise Bukit Langara",
        "desc": "Mendaki jalur batu dan tangga akar selama 45 menit.",
        "icon": "hiking",
        "timing": "05.00 - 08.00 WITA"
      },
      {
        "name": "Fotografi Puncak Batu Meratus",
        "desc": "Berfoto di tebing batu dengan latar kabut lembah Sungai Amandit.",
        "icon": "photo_camera",
        "timing": "06.00 - 09.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Karang Taruna Desa Lumpangi",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 852 5199 2211",
        "notes": "Wilayah Kabupaten Hulu Sungai Selatan"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "pagat-batu-benawa",
    "name": "Wisata Alam Pagat Batu Benawa",
    "tagline": "Pemandian Sungai Pegunungan & Situs Legenda Raden Pengantin",
    "location": "Desa Pagat, Kecamatan Batu Benawa, Kabupaten Hulu Sungai Tengah, Kalimantan Selatan",
    "district": "Kabupaten Hulu Sungai Tengah",
    "categories": [
      "Wisata Alam & Budaya",
      "Pemandian Sungai",
      "Legenda"
    ],
    "rating": 4.6,
    "image": "/images/destinasi/pagat-batu-benawa.jpg",
    "gallery": [
      "/images/destinasi/pagat-batu-benawa.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=F46wcjyrqI0",
    "gmapsUrl": "https://maps.google.com/?q=-2.6331,115.4214",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Objek wisata bersejarah dan alam di kaki pegunungan Meratus. Menyajikan sungai jernih berbatu besar, gua batu, serta situs batu menyerupai haluan kapal yang diyakini sebagai legenda Raden Pengantin.",
    "signalStatus": {
      "telkomsel": "4G Stabil di seluruh kawasan wisata Pagat.",
      "others": "4G Cukup Baik.",
      "fieldSummary": "Warung tepi sungai menerima QRIS dan uang tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 100000,
      "recommendedCashFormatted": "Rp 100.000 / orang",
      "lastAtmLocation": "Kota Barabai, Hulu Sungai Tengah",
      "atmDistanceKm": 7,
      "notes": "Warung tepi sungai menerima QRIS dan uang tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Akses sangat mudah dari pusat Kota Barabai",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun"
    },
    "activities": [
      {
        "name": "Berenang di Sungai Berbatu Jernih",
        "desc": "Menyegarkan diri di aliran air jernih langsung dari Meratus.",
        "icon": "water",
        "timing": "08.00 - 17.00 WITA"
      },
      {
        "name": "Menjelajah Gua Batu Benawa",
        "desc": "Melihat formasi batu legenda dan panorama perbukitan dari atas.",
        "icon": "landscape",
        "timing": "09.00 - 16.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Disporapar Kabupaten Hulu Sungai Tengah",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 517 41234",
        "notes": "Wilayah Kabupaten Hulu Sungai Tengah"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "desa-wisata-nateh",
    "name": "Desa Wisata Karst Nateh",
    "tagline": "Lembah Tebing Karst Megah, Sungai Hijau & Goa Prasejarah",
    "location": "Desa Nateh, Kecamatan Batang Alai Timur, Kabupaten Hulu Sungai Tengah, Kalimantan Selatan",
    "district": "Kabupaten Hulu Sungai Tengah",
    "categories": [
      "Wisata Alam & Karst",
      "Desa Wisata",
      "River Tubing"
    ],
    "rating": 4.8,
    "image": "/images/destinasi/desa-wisata-nateh.jpg",
    "gallery": [
      "/images/destinasi/desa-wisata-nateh.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=jmn0RC1yVio",
    "gmapsUrl": "https://maps.google.com/?q=-2.6184,115.4956",
    "packSize": "4.8 MB",
    "packSizeBytes": 5033164,
    "overview": "Desa wisata di kaki Pegunungan Meratus yang dikelilingi tebing kapur (karst) menjulang tinggi, sungai jernih berwarna hijau zamrud untuk river tubing, serta goa alam eksotis.",
    "signalStatus": {
      "telkomsel": "3G / 4G Terbatas (Telkomsel cukup baik di tengah desa).",
      "others": "Blankspot untuk operator lain.",
      "fieldSummary": "Transaksi sewa ban tubing dan homestay warga menggunakan tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 180000,
      "recommendedCashFormatted": "Rp 180.000 / orang",
      "lastAtmLocation": "Kota Barabai",
      "atmDistanceKm": 20,
      "notes": "Transaksi sewa ban tubing dan homestay warga menggunakan tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 35000,
      "kelotokFormatted": "Rp 35.000 / orang (Paket river tubing + pelampung)",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Mei - Oktober"
    },
    "activities": [
      {
        "name": "River Tubing Sungai Batang Alai",
        "desc": "Mengarungi sungai jernih dengan ban karet di antara tebing karst.",
        "icon": "kayaking",
        "timing": "09.00 - 15.00 WITA"
      },
      {
        "name": "Eksplorasi Bukit & Goa Nateh",
        "desc": "Mendaki spot foto tebing batu menghadap lembah hijau.",
        "icon": "hiking",
        "timing": "08.00 - 16.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pokdarwis Desa Nateh HST",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 852 4877 3344",
        "notes": "Wilayah Kabupaten Hulu Sungai Tengah"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "air-terjun-rampah-menjangan",
    "name": "Air Terjun Rampah Menjangan & Riam Bajandik",
    "tagline": "Air Terjun Perawan Pedalaman Hutan Meratus Batang Alai",
    "location": "Desa Lok Lahung / Hinas Kanan, Batang Alai Timur, HST, Kalimantan Selatan",
    "district": "Kabupaten Hulu Sungai Tengah",
    "categories": [
      "Wisata Alam & Air Terjun",
      "Trekking Hutan",
      "Petualangan"
    ],
    "rating": 4.8,
    "image": "/images/destinasi/air-terjun-rampah-menjangan.jpg",
    "gallery": [
      "/images/destinasi/air-terjun-rampah-menjangan.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=PtBzpUumFHY",
    "gmapsUrl": "https://maps.google.com/?q=-2.6712,115.5681",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Air terjun megah setinggi puluhan meter yang tersembunyi di hutan hujan tropis Pegunungan Meratus. Menyuguhkan dinding batu besar, air dingin sebening kaca, dan suasana alam yang masih sangat asri.",
    "signalStatus": {
      "telkomsel": "Blankspot Total di kawasan air terjun.",
      "others": "Blankspot total semua operator.",
      "fieldSummary": "Wajib membawa uang tunai dan memakai jasa pemandu lokal desa.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 250000,
      "recommendedCashFormatted": "Rp 250.000 / orang",
      "lastAtmLocation": "Kota Barabai",
      "atmDistanceKm": 36,
      "notes": "Wajib membawa uang tunai dan memakai jasa pemandu lokal desa."
    },
    "logistics": {
      "kelotokCharterPerDay": 150000,
      "kelotokFormatted": "Rp 150.000 (Jasa pemandu & ojek jalur hutan)",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Mei - Oktober (Musim Kemarau)"
    },
    "activities": [
      {
        "name": "Trekking Menembus Hutan Meratus",
        "desc": "Perjalanan jalan kaki sekitar 1,5 jam melintasi sungai kecil.",
        "icon": "hiking",
        "timing": "08.00 - 14.00 WITA"
      },
      {
        "name": "Menikmati Kesegaran Air Terjun Alami",
        "desc": "Berfoto di bawah curahan air terjun megah berlumut hijau.",
        "icon": "water_drop",
        "timing": "10.00 - 14.30 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pokdarwis Meratus Batang Alai Timur",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 813 5144 9922",
        "notes": "Wilayah Kabupaten Hulu Sungai Tengah"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "manggasang",
    "name": "Pemandian Alam Manggasang",
    "tagline": "Sungai Jernih Berbatu Alami Favorit Warga Barabai",
    "location": "Desa Manggasang, Kecamatan Hantakan, Hulu Sungai Tengah, Kalimantan Selatan",
    "district": "Kabupaten Hulu Sungai Tengah",
    "categories": [
      "Wisata Alam",
      "Pemandian Sungai",
      "Keluarga"
    ],
    "rating": 4.6,
    "image": "/images/destinasi/manggasang.jpg",
    "gallery": [
      "/images/destinasi/manggasang.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=sFGFNqliNrc",
    "gmapsUrl": "https://maps.google.com/?q=-2.6602,115.4628",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Destinasi pemandian sungai alami di Kecamatan Hantakan yang terkenal dengan air pegunungan yang sejuk, aliran jeram landai yang aman untuk keluarga, serta gazebo bambu di tepi sungai.",
    "signalStatus": {
      "telkomsel": "4G Terbatas (Telkomsel cukup stabil di area parkir).",
      "others": "Lemah di dalam lembah sungai.",
      "fieldSummary": "Warung makan di tepi sungai dominan menggunakan pembayaran tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 120000,
      "recommendedCashFormatted": "Rp 120.000 / orang",
      "lastAtmLocation": "Kota Barabai",
      "atmDistanceKm": 13,
      "notes": "Warung makan di tepi sungai dominan menggunakan pembayaran tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Jalan beraspal bisa dilalui mobil dan motor",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun"
    },
    "activities": [
      {
        "name": "Berenang & Bermain Air Sungai",
        "desc": "Menikmati aliran sungai sejuk di antara bebatuan alami.",
        "icon": "water",
        "timing": "08.30 - 17.00 WITA"
      },
      {
        "name": "Kuliner Bakar Ikan & Kopi Tepi Sungai",
        "desc": "Menyantap makanan hangat di gazebo bambu di atas aliran sungai.",
        "icon": "restaurant",
        "timing": "11.00 - 16.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pengelola Wisata Manggasang",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 852 4901 5533",
        "notes": "Wilayah Kabupaten Hulu Sungai Tengah"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "candi-agung-amuntai",
    "name": "Situs Sejarah Candi Agung Amuntai",
    "tagline": "Peninggalan Kerajaan Hindu Negara Dipa Abad ke-14",
    "location": "Sungai Malang, Kecamatan Amuntai Tengah, Hulu Sungai Utara, Kalimantan Selatan",
    "district": "Kabupaten Hulu Sungai Utara",
    "categories": [
      "Wisata Sejarah",
      "Cagar Budaya",
      "Edukasi Kerajaan"
    ],
    "rating": 4.7,
    "image": "/images/destinasi/candi-agung-amuntai.jpg",
    "gallery": [
      "/images/destinasi/candi-agung-amuntai.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=rFtNocWOjik",
    "gmapsUrl": "https://maps.google.com/?q=-2.4267,115.2494",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Situs candi tertua di Kalimantan Selatan peninggalan Kerajaan Negara Dipa yang didirikan Empu Jatmika. Terdiri atas struktur bata merah kuno, kolam pemandian bersejarah, dan museum benda purbakala.",
    "signalStatus": {
      "telkomsel": "4G Penuh di pusat Kota Amuntai.",
      "others": "4G Penuh semua operator.",
      "fieldSummary": "Sinyal internet sangat baik dan mendukung QRIS.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": false,
      "recommendedCash": 80000,
      "recommendedCashFormatted": "Rp 80.000 / orang",
      "lastAtmLocation": "Pusat Kota Amuntai",
      "atmDistanceKm": 1.5,
      "notes": "Sinyal internet sangat baik dan mendukung QRIS."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Lokasi tepat di dalam kota Amuntai",
      "simaksiDomestic": 5000,
      "simaksiFormatted": "Rp 5.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun (08.00 - 17.00 WITA)"
    },
    "activities": [
      {
        "name": "Eksplorasi Struktur Bata Kuno Negara Dipa",
        "desc": "Melihat langsung fondasi candi yang terbuat dari batu bata merah kuno.",
        "icon": "account_balance",
        "timing": "08.00 - 16.30 WITA"
      },
      {
        "name": "Mengunjungi Museum Benda Purbakala Candi",
        "desc": "Melihat fragmen arca, keramik Dinasti Ming, dan peninggalan Pangeran Suryanata.",
        "icon": "museum",
        "timing": "08.30 - 16.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "UPTD Pengelola Candi Agung HSU",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 527 61234",
        "notes": "Wilayah Kabupaten Hulu Sungai Utara"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "rawa-kerbau-amuntai",
    "name": "Wisata Rawa Danau Panggang & Kerbau Rawa",
    "tagline": "Atraksi Unik Ratusan Kerbau Berenang di Padang Rawa Luas",
    "location": "Kecamatan Danau Panggang, Kabupaten Hulu Sungai Utara, Kalimantan Selatan",
    "district": "Kabupaten Hulu Sungai Utara",
    "categories": [
      "Wisata Alam & Rawa",
      "Satwa Unik",
      "Susur Perahu"
    ],
    "rating": 4.8,
    "image": "/images/destinasi/rawa-kerbau-amuntai.jpg",
    "gallery": [
      "/images/destinasi/rawa-kerbau-amuntai.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=hi1NvCxnWWg",
    "gmapsUrl": "https://maps.google.com/?q=-2.5186,115.0719",
    "packSize": "4.8 MB",
    "packSizeBytes": 5033164,
    "overview": "Pemandangan langka ratusan kerbau rawa (Bubalus bubalis) yang hidup semi-liar di hamparan danau rawa luas. Pada sore hari, kerbau-kerbau ini berenang serempak kembali ke kandang apung (kalang hadangan).",
    "signalStatus": {
      "telkomsel": "3G / 4G di Dermaga Danau Panggang; Lemah di tengah rawa.",
      "others": "Terbatas untuk operator selain Telkomsel.",
      "fieldSummary": "Sewa perahu ces (perahu bermotor) dibayar langsung tunai kepada nelayan.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 250000,
      "recommendedCashFormatted": "Rp 250.000 / orang",
      "lastAtmLocation": "Kota Amuntai",
      "atmDistanceKm": 22,
      "notes": "Sewa perahu ces (perahu bermotor) dibayar langsung tunai kepada nelayan."
    },
    "logistics": {
      "kelotokCharterPerDay": 250000,
      "kelotokFormatted": "Rp 250.000 (Charter perahu ces wisata rawa)",
      "simaksiDomestic": 0,
      "simaksiFormatted": "Gratis masuk kawasan danau",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Sore Hari (15.30 - 18.00 WITA saat kerbau pulang kandang)"
    },
    "activities": [
      {
        "name": "Menyaksikan Migrasi Sore Kerbau Rawa",
        "desc": "Melihat kawanan kerbau berenang menembus air rawa menuju kalang.",
        "icon": "directions_boat",
        "timing": "16.30 - 18.00 WITA"
      },
      {
        "name": "Fotografi Senja & Burung Rawa",
        "desc": "Mengabadikan pantulan matahari terbenam di danau rawa purun.",
        "icon": "photo_camera",
        "timing": "17.00 - 18.15 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pokdarwis Danau Panggang HSU",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 852 5112 3344",
        "notes": "Wilayah Kabupaten Hulu Sungai Utara"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "air-terjun-batarius",
    "name": "Air Terjun Batarius & Gunung Hauk",
    "tagline": "Air Terjun Eksotis & Puncak Tertinggi Kabupaten Balangan",
    "location": "Desa Ajung, Kecamatan Tebing Tinggi, Kabupaten Balangan, Kalimantan Selatan",
    "district": "Kabupaten Balangan",
    "categories": [
      "Wisata Alam & Pendakian",
      "Air Terjun",
      "Hutan Meratus"
    ],
    "rating": 4.7,
    "image": "/images/destinasi/air-terjun-batarius.jpg",
    "gallery": [
      "/images/destinasi/air-terjun-batarius.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=nmjd0qSevPs",
    "gmapsUrl": "https://maps.google.com/?q=-2.4182,115.6542",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Kawasan wisata petualangan di pegunungan Meratus Balangan yang memadukan pesona Air Terjun Batarius bertingkat dengan jalur pendakian Gunung Hauk (1.325 mdpl) yang disakralkan masyarakat Dayak Pitap.",
    "signalStatus": {
      "telkomsel": "Blankspot Total di jalur hutan dan air terjun.",
      "others": "Blankspot total semua operator.",
      "fieldSummary": "Wajib membawa uang tunai dari Paringin untuk biaya pemandu adat.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 250000,
      "recommendedCashFormatted": "Rp 250.000 / orang",
      "lastAtmLocation": "Kota Paringin, Kabupaten Balangan",
      "atmDistanceKm": 32,
      "notes": "Wajib membawa uang tunai dari Paringin untuk biaya pemandu adat."
    },
    "logistics": {
      "kelotokCharterPerDay": 150000,
      "kelotokFormatted": "Rp 150.000 (Pemandu lokal & ojek desa)",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Mei - Oktober"
    },
    "activities": [
      {
        "name": "Trekking Air Terjun Batarius",
        "desc": "Menyusuri hutan tropis menuju air terjun alami yang sejuk.",
        "icon": "water_drop",
        "timing": "08.00 - 15.00 WITA"
      },
      {
        "name": "Pendakian Puncak Gunung Hauk",
        "desc": "Ekspedisi mendaki gunung eksotis berhutan lumut di Balangan.",
        "icon": "hiking",
        "timing": "2 Hari 1 Malam"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pokdarwis Desa Ajung Tebing Tinggi",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 812 5099 4411",
        "notes": "Wilayah Kabupaten Balangan"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "desa-wisata-liyu",
    "name": "Desa Wisata Budaya Dayak Liyu",
    "tagline": "Kampung Adat Dayak Deah dengan Festival Budaya & Hutan Asri",
    "location": "Desa Liyu, Kecamatan Halong, Kabupaten Balangan, Kalimantan Selatan",
    "district": "Kabupaten Balangan",
    "categories": [
      "Wisata Budaya",
      "Desa Wisata",
      "Ekowisata"
    ],
    "rating": 4.8,
    "image": "/images/destinasi/desa-wisata-liyu.jpg",
    "gallery": [
      "/images/destinasi/desa-wisata-liyu.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=5Liv_yFufoM",
    "gmapsUrl": "https://maps.google.com/?q=-2.3175,115.6194",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Desa wisata budaya masyarakat Dayak Deah di kaki Pegunungan Meratus yang terkenal dengan Festival Budaya Mesiwah Pare Dungku, rumah adat balai, air terjun hutan, serta tradisi kuliner bambu (lamang).",
    "signalStatus": {
      "telkomsel": "3G / 4G Terbatas (Telkomsel tersedia di pusat Desa Liyu).",
      "others": "Blankspot untuk operator lain.",
      "fieldSummary": "Transaksi homestay dan kerajinan anyaman bambu di desa memakai uang tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 200000,
      "recommendedCashFormatted": "Rp 200.000 / orang",
      "lastAtmLocation": "Kecamatan Halong / Kota Paringin",
      "atmDistanceKm": 28,
      "notes": "Transaksi homestay dan kerajinan anyaman bambu di desa memakai uang tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Akses kendaraan roda 2 dan 4 hingga balai desa",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun (Puncak Festival Juli - Agustus)"
    },
    "activities": [
      {
        "name": "Wisata Budaya Balai Adat Dayak Deah",
        "desc": "Mengenal ritual syukuran panen dan tarian tradisional lokal.",
        "icon": "diversity_3",
        "timing": "09.00 - 17.00 WITA"
      },
      {
        "name": "Mencicipi Kuliner Nasi Bambu & Madu Hutan",
        "desc": "Menyantap masakan tradisional dimasak di dalam ruas bambu.",
        "icon": "restaurant",
        "timing": "11.00 - 15.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pokdarwis Desa Wisata Liyu",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 853 4811 6677",
        "notes": "Wilayah Kabupaten Balangan"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "taman-sanggam-paringin",
    "name": "Taman Hijau Balangan (Taman Sanggam)",
    "tagline": "Ruang Terbuka Hijau & Pusat Rekreasi Keluarga Kota Paringin",
    "location": "Paringin Kota, Kabupaten Balangan, Kalimantan Selatan",
    "district": "Kabupaten Balangan",
    "categories": [
      "Wisata Kota",
      "Taman Rekreasi",
      "Kuliner"
    ],
    "rating": 4.5,
    "image": "/images/destinasi/taman-sanggam-paringin.jpg",
    "gallery": [
      "/images/destinasi/taman-sanggam-paringin.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=_hLCsJiPgYA",
    "gmapsUrl": "https://maps.google.com/?q=-2.3361,115.4622",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Taman rekreasi modern di jantung Kota Paringin yang dilengkapi jalur lari, taman bermain anak, area kuliner malam, serta panggung seni masyarakat Balangan.",
    "signalStatus": {
      "telkomsel": "4G Penuh di pusat Kota Paringin.",
      "others": "4G Stabil semua operator.",
      "fieldSummary": "Seluruh UMKM kuliner malam telah mendukung pembayaran QRIS.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": false,
      "recommendedCash": 80000,
      "recommendedCashFormatted": "Rp 80.000 / orang",
      "lastAtmLocation": "Pusat Kota Paringin",
      "atmDistanceKm": 0.5,
      "notes": "Seluruh UMKM kuliner malam telah mendukung pembayaran QRIS."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Berada tepat di jalan protokol Paringin",
      "simaksiDomestic": 0,
      "simaksiFormatted": "Gratis",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sore hingga Malam Hari"
    },
    "activities": [
      {
        "name": "Olahraga & Bersantai Bersama Keluarga",
        "desc": "Menikmati taman kota yang asri dan bersih.",
        "icon": "park",
        "timing": "16.00 - 21.00 WITA"
      },
      {
        "name": "Kuliner Malam Taman Sanggam",
        "desc": "Mencicipi aneka jajanan lokal dan kopi Banjar.",
        "icon": "restaurant",
        "timing": "17.00 - 22.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Disporapar Kabupaten Balangan",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 526 2028111",
        "notes": "Wilayah Kabupaten Balangan"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "riam-kinarum-tabalong",
    "name": "Wisata Alam Riam Kinarum Tabalong",
    "tagline": "Air Terjun Berbatu Lebar & Jembatan Gantung Hutan Utara",
    "location": "Desa Kinarum, Kecamatan Upau, Kabupaten Tabalong, Kalimantan Selatan",
    "district": "Kabupaten Tabalong",
    "categories": [
      "Wisata Alam & Air",
      "Air Terjun",
      "Wisata Keluarga"
    ],
    "rating": 4.6,
    "image": "/images/destinasi/riam-kinarum-tabalong.jpg",
    "gallery": [
      "/images/destinasi/riam-kinarum-tabalong.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=PQlJgGAB80o",
    "gmapsUrl": "https://maps.google.com/?q=-2.1864,115.6119",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Objek wisata alam unggulan di ujung utara Kalimantan Selatan yang menyajikan riam sungai berbatu besar, air terjun landai berair jernih, serta spot jembatan gantung di tengah rimbunnya pepohonan.",
    "signalStatus": {
      "telkomsel": "4G Terbatas (Telkomsel cukup baik di gerbang masuk).",
      "others": "Lemah di area riam.",
      "fieldSummary": "Loket dan penyewaan ban pelampung menggunakan uang tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 120000,
      "recommendedCashFormatted": "Rp 120.000 / orang",
      "lastAtmLocation": "Kota Tanjung, Kabupaten Tabalong",
      "atmDistanceKm": 28,
      "notes": "Loket dan penyewaan ban pelampung menggunakan uang tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Jalan aspal baik hingga Desa Kinarum",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun"
    },
    "activities": [
      {
        "name": "Bermain Air & River Tubing di Riam Batu",
        "desc": "Merasakan sensasi arus jernih pegunungan utara Kalsel.",
        "icon": "water",
        "timing": "08.30 - 16.30 WITA"
      },
      {
        "name": "Berfoto di Jembatan Gantung Kinarum",
        "desc": "Menikmati pemandangan kanopi hutan dan aliran sungai dari atas jembatan.",
        "icon": "photo_camera",
        "timing": "09.00 - 17.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pokdarwis Riam Kinarum",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 852 4899 5522",
        "notes": "Wilayah Kabupaten Tabalong"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "air-panas-sungupan",
    "name": "Pemandian Air Panas Sungupan Tabalong",
    "tagline": "Sumber Mata Air Panas Alami di Tengah Hutan Desa Garagata",
    "location": "Desa Garagata, Kecamatan Jaro, Kabupaten Tabalong, Kalimantan Selatan",
    "district": "Kabupaten Tabalong",
    "categories": [
      "Wisata Alam & Relaksasi",
      "Air Panas",
      "Hutan Asri"
    ],
    "rating": 4.5,
    "image": "/images/destinasi/air-panas-sungupan.jpg",
    "gallery": [
      "/images/destinasi/air-panas-sungupan.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=NKnDVrbWu78",
    "gmapsUrl": "https://maps.google.com/?q=-1.9125,115.5683",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Pemandian air panas alami dengan kandungan mineral tinggi di Kecamatan Jaro yang berbatasan langsung dengan Kalimantan Timur. Dikelilingi pohon karet dan hutan tropis yang teduh.",
    "signalStatus": {
      "telkomsel": "3G / Edge di area Jaro.",
      "others": "Lemah / Blankspot di area pemandian.",
      "fieldSummary": "Wajib membawa uang tunai dari Kota Tanjung.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 100000,
      "recommendedCashFormatted": "Rp 100.000 / orang",
      "lastAtmLocation": "Pasar Jaro / Kota Tanjung Tabalong",
      "atmDistanceKm": 35,
      "notes": "Wajib membawa uang tunai dari Kota Tanjung."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Akses kendaraan roda 2 dan 4 hingga area parkir",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Pagi & Sore Hari"
    },
    "activities": [
      {
        "name": "Berendam Air Panas Alami",
        "desc": "Relaksasi tubuh dengan sumber air hangat langsung dari perut bumi.",
        "icon": "hot_tub",
        "timing": "08.00 - 17.00 WITA"
      },
      {
        "name": "Menjelajah Kawasan Hutan Jaro",
        "desc": "Menikmati udara segar perbatasan Kaltim-Kalsel.",
        "icon": "forest",
        "timing": "09.00 - 16.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Disporapar Kabupaten Tabalong",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 526 2021456",
        "notes": "Wilayah Kabupaten Tabalong"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "makam-syekh-nafis",
    "name": "Wisata Religi Makam Syekh Muhammad Nafis Al-Banjari",
    "tagline": "Makam Ulama Besar Pengarang Kitab Ad-Durrun Nafis di Kelua",
    "location": "Desa Binturu, Kecamatan Kelua, Kabupaten Tabalong, Kalimantan Selatan",
    "district": "Kabupaten Tabalong",
    "categories": [
      "Wisata Religi",
      "Ziarah Ulama",
      "Sejarah Islam"
    ],
    "rating": 4.9,
    "image": "/images/destinasi/makam-syekh-nafis.jpg",
    "gallery": [
      "/images/destinasi/makam-syekh-nafis.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=aMcx5Lpnwe4",
    "gmapsUrl": "https://maps.google.com/?q=-2.2611,115.2747",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Makam Syekh Muhammad Nafis Al-Banjari, ulama besar abad ke-18 pengarang kitab tasawuf terkenal Ad-Durrun Nafis. Tempat ini menjadi destinasi ziarah utama bagi masyarakat Kalimantan Selatan, Tengah, dan Timur.",
    "signalStatus": {
      "telkomsel": "4G Stabil di seluruh kawasan Kecamatan Kelua.",
      "others": "4G Stabil semua operator.",
      "fieldSummary": "Area sekitar kubah mendukung pembayaran tunai dan QRIS di beberapa toko.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 100000,
      "recommendedCashFormatted": "Rp 100.000 / orang",
      "lastAtmLocation": "Pasar Kelua, Tabalong",
      "atmDistanceKm": 2,
      "notes": "Area sekitar kubah mendukung pembayaran tunai dan QRIS di beberapa toko."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Dekat jalan raya utama Trans Kalimantan",
      "simaksiDomestic": 0,
      "simaksiFormatted": "Gratis (Infaq sukarela)",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun"
    },
    "activities": [
      {
        "name": "Ziarah & Doa di Kubah Syekh Nafis",
        "desc": "Mengunjungi makam ulama penyebar dakwah Islam pedalaman Borneo.",
        "icon": "mosque",
        "timing": "07.00 - 22.00 WITA"
      },
      {
        "name": "Mengenal Koleksi Sejarah Kitab Tasawuf",
        "desc": "Melihat informasi biografi dan karya sastra keagamaan klasik Banjar.",
        "icon": "menu_book",
        "timing": "08.00 - 17.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pengurus Kubah Syekh Muhammad Nafis",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 526 2029876",
        "notes": "Wilayah Kabupaten Tabalong"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "pantai-takisung",
    "name": "Pantai Takisung Tanah Laut",
    "tagline": "Pantai Keluarga Paling Populer dengan Kuliner Ikan Bakar Pesisir",
    "location": "Desa Takisung, Kecamatan Takisung, Kabupaten Tanah Laut, Kalimantan Selatan",
    "district": "Kabupaten Tanah Laut",
    "categories": [
      "Wisata Pantai",
      "Kuliner Laut",
      "Wisata Keluarga"
    ],
    "rating": 4.4,
    "image": "/images/destinasi/pantai-takisung.jpg",
    "gallery": [
      "/images/destinasi/pantai-takisung.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=7S6yxXWpPQ0",
    "gmapsUrl": "https://maps.google.com/?q=-3.8689,114.6147",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Pantai pesisir legendaris di Tanah Laut berjarak sekitar 2 jam dari Banjarmasin. Terkenal dengan deretan pohon kelapa, gazebo keluarga, wahana banana boat, serta pasar ikan segar dan ikan asin khas pesisir.",
    "signalStatus": {
      "telkomsel": "4G Penuh di seluruh bibir pantai.",
      "others": "4G Stabil semua operator.",
      "fieldSummary": "Warung makan dan kios suvenir banyak menerima pembayaran QRIS.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 150000,
      "recommendedCashFormatted": "Rp 150.000 / orang",
      "lastAtmLocation": "Pasar Takisung / Kota Pelaihari",
      "atmDistanceKm": 5,
      "notes": "Warung makan dan kios suvenir banyak menerima pembayaran QRIS."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Jalan aspal lebar, cocok untuk bus pariwisata dan mobil",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun (Pagi & Sore)"
    },
    "activities": [
      {
        "name": "Bermain Banana Boat & Sepeda Pantai",
        "desc": "Wahana air keluarga dengan ombak pesisir selatan yang bersahabat.",
        "icon": "surfing",
        "timing": "08.00 - 17.00 WITA"
      },
      {
        "name": "Kuliner Ikan Bakar & Belanja Ikan Asin",
        "desc": "Membeli ikan asin tenggiri dan hasil laut segar langsung dari nelayan.",
        "icon": "restaurant",
        "timing": "10.00 - 18.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pos Polairud & Penjaga Pantai Takisung",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 512 21110",
        "notes": "Wilayah Kabupaten Tanah Laut"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "pantai-batakan-baru",
    "name": "Pantai Batakan Baru",
    "tagline": "Pantai Eksotis Berlatar Bukit Hijau & Hutan Pinus Pesisir",
    "location": "Desa Batakan, Kecamatan Panyipatan, Kabupaten Tanah Laut, Kalimantan Selatan",
    "district": "Kabupaten Tanah Laut",
    "categories": [
      "Wisata Pantai",
      "Camping Pesisir",
      "Sunset Spot"
    ],
    "rating": 4.6,
    "image": "/images/destinasi/pantai-batakan-baru.jpg",
    "gallery": [
      "/images/destinasi/pantai-batakan-baru.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=4v8janj-Nmw",
    "gmapsUrl": "https://maps.google.com/?q=-4.0631,114.6361",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Pantai berpasir cokelat keemasan yang dikelilingi pohon pinus pantai serta pemandangan perbukitan hijau di sisi timur. Dilengkapi villa penginapan, area berkemah, dan persewaan kuda pantai.",
    "signalStatus": {
      "telkomsel": "4G Stabil (Telkomsel lancar di kawasan wisata Batakan Baru).",
      "others": "3G / 4G Cukup Baik.",
      "fieldSummary": "Gerbang tiket telah mendukung pembayaran QRIS maupun tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 150000,
      "recommendedCashFormatted": "Rp 150.000 / orang",
      "lastAtmLocation": "Kecamatan Panyipatan / Pelaihari",
      "atmDistanceKm": 18,
      "notes": "Gerbang tiket telah mendukung pembayaran QRIS maupun tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Jalan aspal mulus menuju pesisir selatan",
      "simaksiDomestic": 15000,
      "simaksiFormatted": "Rp 15.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Mei - Oktober (Terbaik Sore Menjelang Sunset)"
    },
    "activities": [
      {
        "name": "Berkuda Menyusuri Garis Pantai",
        "desc": "Menyewa kuda lokal berkeliling pantai di bawah rindangnya pohon pinus.",
        "icon": "pets",
        "timing": "09.00 - 17.30 WITA"
      },
      {
        "name": "Camping & Menikmati Sunset Laut Jawa",
        "desc": "Mendirikan tenda di bawah pepohonan cemara laut tepi pantai.",
        "icon": "camping",
        "timing": "Bermalam"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Dispar Kabupaten Tanah Laut Pos Batakan",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 512 21456",
        "notes": "Wilayah Kabupaten Tanah Laut"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "pantai-asmara",
    "name": "Pantai Asmara Muara Asam-Asam",
    "tagline": "Pantai Romantis Berpasir Lembut dengan Dermaga Cinta",
    "location": "Desa Muara Asam-Asam, Jorong, Kabupaten Tanah Laut, Kalimantan Selatan",
    "district": "Kabupaten Tanah Laut",
    "categories": [
      "Wisata Pantai",
      "Spot Foto",
      "Keluarga"
    ],
    "rating": 4.5,
    "image": "/images/destinasi/pantai-asmara.jpg",
    "gallery": [
      "/images/destinasi/pantai-asmara.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=ygUrY45cq8E",
    "gmapsUrl": "https://maps.google.com/?q=-3.9631,115.0933",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Pantai yang dikelola apik dengan garis pantai panjang, gazebo warna-warni, jembatan dermaga kayu yang menjorok ke laut, serta kawasan hutan bakau di sisi samping pantai.",
    "signalStatus": {
      "telkomsel": "4G Stabil (Telkomsel & XL baik).",
      "others": "4G Cukup Baik.",
      "fieldSummary": "Warung dan pengelola gerbang menyediakan kode QRIS.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 120000,
      "recommendedCashFormatted": "Rp 120.000 / orang",
      "lastAtmLocation": "Pasar Jorong, Tanah Laut",
      "atmDistanceKm": 10,
      "notes": "Warung dan pengelola gerbang menyediakan kode QRIS."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Akses mudah dari jalan lintas Tanah Laut - Tanah Bumbu",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun"
    },
    "activities": [
      {
        "name": "Berjalan di Dermaga Kayu & Menikmati Angin Laut",
        "desc": "Bersantai di jembatan kayu menikmati panorama ombak selatan.",
        "icon": "beach_access",
        "timing": "08.00 - 18.00 WITA"
      },
      {
        "name": "Wisata Mangrove & Piknik Keluarga",
        "desc": "Menikmati hidangan kelapa muda di bawah pepohonan cemara.",
        "icon": "local_cafe",
        "timing": "10.00 - 17.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pokdarwis Pantai Asmara Jorong",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 852 4922 8899",
        "notes": "Wilayah Kabupaten Tanah Laut"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "air-terjun-bajuin",
    "name": "Air Terjun Bajuin Tanah Laut",
    "tagline": "Air Terjun Bertingkat di Lereng Hutan Pegunungan Pelaihari",
    "location": "Desa Sungai Bakar, Kecamatan Bajuin, Kabupaten Tanah Laut, Kalimantan Selatan",
    "district": "Kabupaten Tanah Laut",
    "categories": [
      "Wisata Alam & Air Terjun",
      "Trekking",
      "Ekowisata"
    ],
    "rating": 4.6,
    "image": "/images/destinasi/air-terjun-bajuin.jpg",
    "gallery": [
      "/images/destinasi/air-terjun-bajuin.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=eokghaxF8oE",
    "gmapsUrl": "https://maps.google.com/?q=-3.7764,114.9189",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Kawasan wisata alam yang memiliki empat tingkat air terjun indah dengan ketinggian hingga 35 meter di kaki Pegunungan Meratus. Menyajikan panorama hutan tropis, burung liar, serta kolam alami yang segar.",
    "signalStatus": {
      "telkomsel": "3G / 4G Terbatas di pos masuk; Lemah di air terjun tingkat atas.",
      "others": "Blankspot untuk operator lain di dalam hutan.",
      "fieldSummary": "Pembayaran tiket dan pemandu di gerbang wisata masih tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 100000,
      "recommendedCashFormatted": "Rp 100.000 / orang",
      "lastAtmLocation": "Kota Pelaihari, Tanah Laut",
      "atmDistanceKm": 11,
      "notes": "Pembayaran tiket dan pemandu di gerbang wisata masih tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Jalan beraspal hingga pos gerbang wisata Bajuin",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun (Pagi & Siang)"
    },
    "activities": [
      {
        "name": "Trekking Menuju Air Terjun Tingkat Atas",
        "desc": "Menyusuri jalur tangga batu melewati hutan tropis asri.",
        "icon": "hiking",
        "timing": "08.30 - 15.00 WITA"
      },
      {
        "name": "Berendam di Kolam Alami Air Terjun",
        "desc": "Menikmati kesegaran air pegunungan yang jernih.",
        "icon": "water_drop",
        "timing": "09.00 - 16.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Dispar Tanah Laut Pos Bajuin",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 512 21789",
        "notes": "Wilayah Kabupaten Tanah Laut"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "taman-labirin-pelaihari",
    "name": "Taman Labirin Pelaihari",
    "tagline": "Taman Labirin Hijau Estetik di Kawasan Agrowisata Tanah Laut",
    "location": "Desa Tambang Ulang, Kecamatan Tambang Ulang, Kabupaten Tanah Laut, Kalimantan Selatan",
    "district": "Kabupaten Tanah Laut",
    "categories": [
      "Wisata Keluarga",
      "Taman Tematik",
      "Edukasi"
    ],
    "rating": 4.4,
    "image": "/images/destinasi/taman-labirin-pelaihari.jpg",
    "gallery": [
      "/images/destinasi/taman-labirin-pelaihari.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=CUJ0u5A7jgU",
    "gmapsUrl": "https://maps.google.com/?q=-3.6214,114.7492",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Kawasan agrowisata terpadu di Tambang Ulang yang memiliki wahana taman labirin tanaman hijau terawat, rumah lebah madu kelulut, menara pandang, serta area berkumpul keluarga.",
    "signalStatus": {
      "telkomsel": "4G Penuh di jalur lintas Pelaihari.",
      "others": "4G Stabil semua operator.",
      "fieldSummary": "Loket wisata dan gerai madu mendukung QRIS maupun tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 80000,
      "recommendedCashFormatted": "Rp 80.000 / orang",
      "lastAtmLocation": "Kecamatan Tambang Ulang / Pelaihari",
      "atmDistanceKm": 6,
      "notes": "Loket wisata dan gerai madu mendukung QRIS maupun tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Lokasi sangat dekat dari jalan raya Banjarmasin - Pelaihari",
      "simaksiDomestic": 5000,
      "simaksiFormatted": "Rp 5.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun"
    },
    "activities": [
      {
        "name": "Menjelajah Jalur Taman Labirin",
        "desc": "Mencoba keluar dari labirin tanaman hijau setinggi dua meter.",
        "icon": "explore",
        "timing": "08.30 - 17.00 WITA"
      },
      {
        "name": "Edukasi Panen Madu Kelulut",
        "desc": "Mencicipi madu trigona asli langsung dari kotak budidaya.",
        "icon": "hive",
        "timing": "09.00 - 16.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "UPT Agrowisata Tambang Ulang",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 512 21987",
        "notes": "Wilayah Kabupaten Tanah Laut"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "bukit-rimpi",
    "name": "Bukit Rimpi Pelaihari (Bukit Teletubbies)",
    "tagline": "Padang Sabana Hijau Luas dengan Sapi Merumput ala Selandia Baru",
    "location": "Desa Tampang, Kecamatan Pelaihari, Kabupaten Tanah Laut, Kalimantan Selatan",
    "district": "Kabupaten Tanah Laut",
    "categories": [
      "Wisata Alam & Bukit",
      "Sabana Hijau",
      "Sunrise Spot"
    ],
    "rating": 4.7,
    "image": "/images/destinasi/bukit-rimpi.jpg",
    "gallery": [
      "/images/destinasi/bukit-rimpi.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=vbcchTzZjAk",
    "gmapsUrl": "https://maps.google.com/?q=-3.7919,114.8197",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Perbukitan savana hijau bergelombang di Pelaihari yang kerap disamakan dengan perbukitan Selandia Baru karena kawanan sapi lokal merumput bebas di atas bukit saat kabut pagi menyelimuti lembah.",
    "signalStatus": {
      "telkomsel": "4G Stabil (Telkomsel 4G baik di puncak bukit).",
      "others": "3G / 4G Cukup Baik.",
      "fieldSummary": "Tiket masuk dan parkir dikelola kelompok sadar wisata secara tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 80000,
      "recommendedCashFormatted": "Rp 80.000 / orang",
      "lastAtmLocation": "Kota Pelaihari",
      "atmDistanceKm": 8,
      "notes": "Tiket masuk dan parkir dikelola kelompok sadar wisata secara tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Kendaraan roda 2/4 dapat menuju kaki bukit",
      "simaksiDomestic": 5000,
      "simaksiFormatted": "Rp 5.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Musim Penghujan Awal & Kemarau (05.30 - 09.00 WITA)"
    },
    "activities": [
      {
        "name": "Berburu Kabut Pagi & Sunrise Sabana",
        "desc": "Mendaki jalur landai selama 10 menit menuju punggung bukit hijau.",
        "icon": "wb_sunny",
        "timing": "05.30 - 08.30 WITA"
      },
      {
        "name": "Fotografi Pemandangan Kawanan Sapi",
        "desc": "Mengabadikan hamparan padang rumput luas berlatar langit cerah.",
        "icon": "photo_camera",
        "timing": "06.30 - 09.30 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pokdarwis Bukit Rimpi Tampang",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 852 5122 3300",
        "notes": "Wilayah Kabupaten Tanah Laut"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "pantai-angsana",
    "name": "Pantai Angsana Tanah Bumbu",
    "tagline": "Surga Snorkeling & Terumbu Karang Terbaik di Pesisir Kalsel",
    "location": "Desa Angsana, Kecamatan Angsana, Kabupaten Tanah Bumbu, Kalimantan Selatan",
    "district": "Kabupaten Tanah Bumbu",
    "categories": [
      "Wisata Bahari",
      "Snorkeling & Diving",
      "Terumbu Karang"
    ],
    "rating": 4.7,
    "image": "/images/destinasi/pantai-angsana.jpg",
    "gallery": [
      "/images/destinasi/pantai-angsana.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=F2KOsVgRsgw",
    "gmapsUrl": "https://maps.google.com/?q=-3.7706,115.6519",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Destinasi wisata bahari primadona Kalimantan Selatan yang terkenal memiliki hamparan terumbu karang sehat dan ikan hias warna-warni tidak jauh dari bibir pantai, lengkap dengan cottage kayu di tepi laut.",
    "signalStatus": {
      "telkomsel": "4G Stabil (Telkomsel 4G baik di area cottage pantai).",
      "others": "3G / 4G Lemah di tengah spot snorkeling.",
      "fieldSummary": "Cottage dan operator snorkeling mendukung transfer bank, QRIS, dan tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 250000,
      "recommendedCashFormatted": "Rp 250.000 / orang",
      "lastAtmLocation": "Kecamatan Angsana / Sungai Danau",
      "atmDistanceKm": 12,
      "notes": "Cottage dan operator snorkeling mendukung transfer bank, QRIS, dan tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 150000,
      "kelotokFormatted": "Rp 150.000 / orang (Paket perahu + alat snorkeling ke spot karang)",
      "simaksiDomestic": 15000,
      "simaksiFormatted": "Rp 15.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "April - November (Saat laut tenang & jernih)"
    },
    "activities": [
      {
        "name": "Snorkeling & Diving Taman Karang",
        "desc": "Menyelam melihat terumbu karang keras, nemo, dan biota laut.",
        "icon": "scuba_diving",
        "timing": "08.30 - 15.00 WITA"
      },
      {
        "name": "Banana Boat & Sunset di Pantai Angsana",
        "desc": "Menikmati wahana air dan senja di tepi Laut Jawa.",
        "icon": "beach_access",
        "timing": "15.00 - 18.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pokdarwis Bahari Pantai Angsana",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 812 5033 4455",
        "notes": "Wilayah Kabupaten Tanah Bumbu"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "pantai-rindu-alam",
    "name": "Pantai Rindu Alam Pagatan",
    "tagline": "Pantai Asri Terkelola dengan Pohon Cemara & Taman Bermain",
    "location": "Desa Betung, Kecamatan Kusan Hilir, Kabupaten Tanah Bumbu, Kalimantan Selatan",
    "district": "Kabupaten Tanah Bumbu",
    "categories": [
      "Wisata Pantai",
      "Keluarga",
      "Rekreasi Pesisir"
    ],
    "rating": 4.5,
    "image": "/images/destinasi/pantai-rindu-alam.jpg",
    "gallery": [
      "/images/destinasi/pantai-rindu-alam.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=gLucHwMosSY",
    "gmapsUrl": "https://maps.google.com/?q=-3.5972,115.9625",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Pantai bersih dan tertata rapi di Kecamatan Kusan Hilir dengan deretan pohon cemara laut yang teduh, jalan setapak beton tepi pantai, gazebo keluarga, dan beragam wahana anak.",
    "signalStatus": {
      "telkomsel": "4G Penuh semua operator.",
      "others": "4G Stabil.",
      "fieldSummary": "Warung pantai dan loket wisata menerima QRIS dan uang tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 100000,
      "recommendedCashFormatted": "Rp 100.000 / orang",
      "lastAtmLocation": "Kota Pagatan, Tanah Bumbu",
      "atmDistanceKm": 6,
      "notes": "Warung pantai dan loket wisata menerima QRIS dan uang tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Dekat jalan provinsi Pagatan - Batulicin",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun"
    },
    "activities": [
      {
        "name": "Piknik Keluarga di Bawah Cemara Laut",
        "desc": "Menikmati hembusan angin laut di area taman pesisir yang bersih.",
        "icon": "park",
        "timing": "08.00 - 18.00 WITA"
      },
      {
        "name": "Kuliner Sate Kerang & Ikan Bakar",
        "desc": "Mencicipi olahan hasil laut khas pesisir Pagatan.",
        "icon": "restaurant",
        "timing": "11.00 - 18.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Disbudpar Kabupaten Tanah Bumbu",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 518 71234",
        "notes": "Wilayah Kabupaten Tanah Bumbu"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "goa-liang-bangkai",
    "name": "Goa Liang Bangkai Mantewe",
    "tagline": "Situs Geowisata Gua Purba dengan Danau Bawah Tanah & Karst",
    "location": "Desa Dukuh Rejo, Kecamatan Mantewe, Kabupaten Tanah Bumbu, Kalimantan Selatan",
    "district": "Kabupaten Tanah Bumbu",
    "categories": [
      "Wisata Alam & Gua",
      "Geowisata",
      "Cagar Budaya"
    ],
    "rating": 4.7,
    "image": "/images/destinasi/goa-liang-bangkai.jpg",
    "gallery": [
      "/images/destinasi/goa-liang-bangkai.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=-c6k6GRblbA",
    "gmapsUrl": "https://maps.google.com/?q=-3.3328,115.7219",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Gua karst megah di kawasan Mantewe yang menjadi situs cagar budaya prasejarah. Memiliki ruang gua luas yang diterangi cahaya alami, sungai bawah tanah, dan tebing panjat alami.",
    "signalStatus": {
      "telkomsel": "3G / 4G Terbatas (Telkomsel di pos gerbang; Blankspot di dalam gua).",
      "others": "Blankspot untuk operator lain.",
      "fieldSummary": "Tiket masuk dan sewa senter/pemandu dibayar tunai di pos desa.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 120000,
      "recommendedCashFormatted": "Rp 120.000 / orang",
      "lastAtmLocation": "Kecamatan Simpang Empat / Batulicin",
      "atmDistanceKm": 32,
      "notes": "Tiket masuk dan sewa senter/pemandu dibayar tunai di pos desa."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Akses kendaraan roda 2 dan 4 hingga gerbang desa",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Mei - Oktober"
    },
    "activities": [
      {
        "name": "Susur Ruang Gua Prasejarah",
        "desc": "Mengamati stalaktit raksasa dan peninggalan jejak purba.",
        "icon": "explore",
        "timing": "09.00 - 15.30 WITA"
      },
      {
        "name": "Menyusuri Jalur Karst & Sungai Bawah Tanah",
        "desc": "Tur petualangan dipandu kelompok sadar wisata Mantewe.",
        "icon": "hiking",
        "timing": "09.00 - 14.30 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pokdarwis Goa Liang Bangkai",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 852 4866 7711",
        "notes": "Wilayah Kabupaten Tanah Bumbu"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "pantai-pagatan",
    "name": "Pantai Siring Pagatan",
    "tagline": "Pantai Pusat Pesta Laut Mappanre Ri Tasi'e Suku Bugis Pagatan",
    "location": "Pasar Baru, Kusan Hilir, Kabupaten Tanah Bumbu, Kalimantan Selatan",
    "district": "Kabupaten Tanah Bumbu",
    "categories": [
      "Wisata Pantai & Budaya",
      "Festival Laut",
      "Kuliner"
    ],
    "rating": 4.6,
    "image": "/images/destinasi/pantai-pagatan.jpg",
    "gallery": [
      "/images/destinasi/pantai-pagatan.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=7JqJ8OKwlK4",
    "gmapsUrl": "https://maps.google.com/?q=-3.6119,115.9414",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Pantai legendaris di Kota Pagatan yang menjadi pusat perhelatan festival adat bahari tahunan Mappanre Ri Tasi'e masyarakat Bugis-Pagatan, dilengkapi siring modern, dermaga kuliner, dan taman santai.",
    "signalStatus": {
      "telkomsel": "4G Penuh di seluruh kawasan Kota Pagatan.",
      "others": "4G Penuh semua operator.",
      "fieldSummary": "Seluruh tenant kuliner siring siap menerima pembayaran QRIS.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": false,
      "recommendedCash": 100000,
      "recommendedCashFormatted": "Rp 100.000 / orang",
      "lastAtmLocation": "Pasar Pagatan (Berjalan kaki 300 m)",
      "atmDistanceKm": 0.3,
      "notes": "Seluruh tenant kuliner siring siap menerima pembayaran QRIS."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Tepat di pusat kota kecamatan Pagatan",
      "simaksiDomestic": 0,
      "simaksiFormatted": "Gratis (Masuk kawasan siring)",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun (Puncak Festival Bulan April/Mei)"
    },
    "activities": [
      {
        "name": "Menikmati Sore di Siring Pagatan",
        "desc": "Menyaksikan perahu nelayan Bugis bersandar dengan latar senja.",
        "icon": "wb_twilight",
        "timing": "16.30 - 19.00 WITA"
      },
      {
        "name": "Wisata Kuliner & Tenun Pagatan",
        "desc": "Mengenal kain tenun khas Pagatan dan jajanan pesisir.",
        "icon": "shopping_bag",
        "timing": "10.00 - 21.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Disbudpar Tanah Bumbu Pos Pagatan",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 518 71456",
        "notes": "Wilayah Kabupaten Tanah Bumbu"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "pantai-gedambaan",
    "name": "Pantai Gedambaan (Sarang Tiung) Kotabaru",
    "tagline": "Pantai Ikonik Pulau Laut dengan Hutan Bakau & Villa Tepi Laut",
    "location": "Desa Gedambaan, Pulau Laut Utara, Kabupaten Kotabaru, Kalimantan Selatan",
    "district": "Kabupaten Kotabaru",
    "categories": [
      "Wisata Pantai",
      "Wisata Keluarga",
      "Bahari Kotabaru"
    ],
    "rating": 4.6,
    "image": "/images/destinasi/pantai-gedambaan.jpg",
    "gallery": [
      "/images/destinasi/pantai-gedambaan.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=bCPhovqGpao",
    "gmapsUrl": "https://maps.google.com/?q=-3.2725,116.2711",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Pantai paling terkenal di Pulau Laut Kotabaru dengan hamparan pasir landai, deretan pohon kelapa, area bakau di ujung pantai, kolam renang tepi laut, serta fasilitas penginapan cottage lengkap.",
    "signalStatus": {
      "telkomsel": "4G Stabil di seluruh kawasan pantai.",
      "others": "4G Cukup Baik.",
      "fieldSummary": "Loket wisata dan kantin menerima pembayaran QRIS dan tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 150000,
      "recommendedCashFormatted": "Rp 150.000 / orang",
      "lastAtmLocation": "Pusat Kota Kotabaru",
      "atmDistanceKm": 14,
      "notes": "Loket wisata dan kantin menerima pembayaran QRIS dan tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Jalan beraspal mulus 20 menit dari pusat Kota Kotabaru",
      "simaksiDomestic": 15000,
      "simaksiFormatted": "Rp 15.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun"
    },
    "activities": [
      {
        "name": "Berenang & Olahraga Pantai",
        "desc": "Menikmati ombak tenang Selat Makassar di pantai berpasir luas.",
        "icon": "beach_access",
        "timing": "08.00 - 17.30 WITA"
      },
      {
        "name": "Sunrise di Ujung Dermaga Gedambaan",
        "desc": "Menyambut matahari terbit dari arah timur Pulau Laut.",
        "icon": "wb_sunny",
        "timing": "05.30 - 07.30 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Disparpora Kabupaten Kotabaru",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 518 21234",
        "notes": "Wilayah Kabupaten Kotabaru"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "pantai-teluk-tamiang",
    "name": "Pantai Teluk Tamiang Kotabaru",
    "tagline": "Pantai Pasir Putih Bening & Terumbu Karang Ujung Selatan Pulau Laut",
    "location": "Desa Teluk Tamiang, Pulau Laut Tanjung Selayar, Kotabaru, Kalimantan Selatan",
    "district": "Kabupaten Kotabaru",
    "categories": [
      "Wisata Bahari",
      "Snorkeling",
      "Pasir Putih"
    ],
    "rating": 4.8,
    "image": "/images/destinasi/pantai-teluk-tamiang.jpg",
    "gallery": [
      "/images/destinasi/pantai-teluk-tamiang.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=tJleetWMZz8",
    "gmapsUrl": "https://maps.google.com/?q=-4.0419,116.0583",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Permata tersembunyi di ujung selatan Pulau Laut. Menawarkan pantai berpasir putih sehalus tepung, air laut jernih berwarna biru toska, dan gugusan terumbu karang dangkal yang dapat dinikmati langsung dari bibir pantai.",
    "signalStatus": {
      "telkomsel": "3G / 4G Terbatas (Telkomsel tersedia di Desa Teluk Tamiang).",
      "others": "Blankspot untuk operator selain Telkomsel.",
      "fieldSummary": "Homestay dan sewa perahu snorkeling mayoritas menggunakan tunai dan transfer.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 350000,
      "recommendedCashFormatted": "Rp 350.000 / orang",
      "lastAtmLocation": "Kota Kotabaru / Lontar",
      "atmDistanceKm": 45,
      "notes": "Homestay dan sewa perahu snorkeling mayoritas menggunakan tunai dan transfer."
    },
    "logistics": {
      "kelotokCharterPerDay": 200000,
      "kelotokFormatted": "Rp 200.000 / orang (Sewa kapal + alat snorkeling pulau karang)",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "April - November (Laut sangat tenang)"
    },
    "activities": [
      {
        "name": "Snorkeling di Terumbu Karang Teluk Tamiang",
        "desc": "Melihat ribuan ikan karang di perairan sebening kristal.",
        "icon": "scuba_diving",
        "timing": "08.30 - 15.00 WITA"
      },
      {
        "name": "Menjelajah Bukit Tanjung Kunyit",
        "desc": "Melihat pemandangan teluk biru dari bukit hijau di pinggir pantai.",
        "icon": "landscape",
        "timing": "15.30 - 18.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pokdarwis Teluk Tamiang Kotabaru",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 812 5166 7788",
        "notes": "Wilayah Kabupaten Kotabaru"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "pulau-samber-gelap",
    "name": "Pulau Samber Gelap Kotabaru",
    "tagline": "Pulau Eksotis Konservasi Penyu Sisik & Penyu Hijau",
    "location": "Kecamatan Pulau Sebuku, Kabupaten Kotabaru, Kalimantan Selatan",
    "district": "Kabupaten Kotabaru",
    "categories": [
      "Wisata Bahari & Pulau",
      "Konservasi Penyu",
      "Snorkeling"
    ],
    "rating": 4.9,
    "image": "/images/destinasi/pulau-samber-gelap.jpg",
    "gallery": [
      "/images/destinasi/pulau-samber-gelap.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=H75SKBsITVo",
    "gmapsUrl": "https://maps.google.com/?q=-3.6667,116.5833",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Gugusan pulau karang tak berpenghuni di Laut Jawa timur Pulau Sebuku yang menjadi habitat peneluran alami penyu hijau dan penyu sisik. Dikelilingi pasir putih bersih, mercusuar kuno, dan perairan sangat jernih.",
    "signalStatus": {
      "telkomsel": "Blankspot Total di pulau terluar.",
      "others": "Blankspot total semua operator.",
      "fieldSummary": "Seluruh biaya sewa speedboat dan logistik dibayar di muka saat di Kotabaru.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 500000,
      "recommendedCashFormatted": "Rp 500.000 / orang",
      "lastAtmLocation": "Pelabuhan Kotabaru",
      "atmDistanceKm": 55,
      "notes": "Seluruh biaya sewa speedboat dan logistik dibayar di muka saat di Kotabaru."
    },
    "logistics": {
      "kelotokCharterPerDay": 1500000,
      "kelotokFormatted": "Rp 1.500.000 (Charter speedboat PP dari Kotabaru, kapasitas 6-8 org)",
      "simaksiDomestic": 0,
      "simaksiFormatted": "Izin konservasi di pos penjaga pulau",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 150000,
      "bestSeason": "Mei - Oktober (Saat gelombang laut rendah)"
    },
    "activities": [
      {
        "name": "Melihat Penyu Bertelur & Pelepasan Tukik",
        "desc": "Menyaksikan penyu laut naik ke pantai pada malam hari dan melepas tukik.",
        "icon": "eco",
        "timing": "Malam & Pagi Hari"
      },
      {
        "name": "Snorkeling & Naik Mercusuar Pulau",
        "desc": "Menikmati gradasi air biru toska di sekitar dermaga pulau.",
        "icon": "scuba_diving",
        "timing": "08.30 - 15.30 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pos Pengawas Konservasi Samber Gelap",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 518 21999",
        "notes": "Wilayah Kabupaten Kotabaru"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "bukit-mamake",
    "name": "Bukit Mamake SJA Hill Kotabaru",
    "tagline": "Puncak Paralayang Menghadap Laut & Kota Kotabaru 360 Derajat",
    "location": "Desa Sarang Tiung, Pulau Laut Sigam, Kotabaru, Kalimantan Selatan",
    "district": "Kabupaten Kotabaru",
    "categories": [
      "Wisata Alam & Bukit",
      "Paralayang",
      "Panorama Laut"
    ],
    "rating": 4.8,
    "image": "/images/destinasi/bukit-mamake.jpg",
    "gallery": [
      "/images/destinasi/bukit-mamake.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=XJswMSWKPyU",
    "gmapsUrl": "https://maps.google.com/?q=-3.2683,116.2419",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Destinasi wisata ketinggian modern di Pulau Laut yang menjadi arena olahraga paralayang sekaligus spot gardu pandang utama untuk menyaksikan perpaduan pemandangan gunung, kota Kotabaru, dan Selat Makassar.",
    "signalStatus": {
      "telkomsel": "4G Stabil di puncak bukit (Telkomsel & Indosat).",
      "others": "4G Cukup Baik.",
      "fieldSummary": "Tiket masuk dan kafe puncak menerima QRIS maupun tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": true,
      "cashRequired": true,
      "recommendedCash": 120000,
      "recommendedCashFormatted": "Rp 120.000 / orang",
      "lastAtmLocation": "Kota Kotabaru",
      "atmDistanceKm": 10,
      "notes": "Tiket masuk dan kafe puncak menerima QRIS maupun tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Jalan semen mulus hingga area parkir puncak bukit",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun (Pagi & Sore)"
    },
    "activities": [
      {
        "name": "Menyaksikan Panorama Laut dari Gardu Pandang",
        "desc": "Berfoto di dek kayu dengan latar laut biru dan pulau kecil.",
        "icon": "landscape",
        "timing": "08.00 - 18.00 WITA"
      },
      {
        "name": "Atraksi Paralayang & Camping Bukit",
        "desc": "Menyaksikan penerbang paralayang lepas landas saat angin mendukung.",
        "icon": "paragliding",
        "timing": "10.00 - 16.30 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pengelola Bukit Mamake SJA Hill",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 852 4800 9911",
        "notes": "Wilayah Kabupaten Kotabaru"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  },
  {
    "id": "goa-lowo-kotabaru",
    "name": "Goa Lowo Tegalrejo Kotabaru",
    "tagline": "Gua Alam Megah Berhias Stalaktit & Habitat Ribuan Kelelawar",
    "location": "Desa Tegalrejo, Kecamatan Kelumpang Hilir, Kotabaru, Kalimantan Selatan",
    "district": "Kabupaten Kotabaru",
    "categories": [
      "Wisata Alam & Gua",
      "Geowisata",
      "Petualangan"
    ],
    "rating": 4.5,
    "image": "/images/destinasi/goa-lowo-kotabaru.jpg",
    "gallery": [
      "/images/destinasi/goa-lowo-kotabaru.jpg"
    ],
    "videoUrl": "https://www.youtube.com/watch?v=Fn7-Iuh-V2Q",
    "gmapsUrl": "https://maps.google.com/?q=-3.1786,116.0125",
    "packSize": "3.6 MB",
    "packSizeBytes": 3774873,
    "overview": "Objek wisata gua alam berbatu kapur di daratan Kalimantan wilayah Kotabaru yang memiliki lorong luas sepanjang ratusan meter, jalur jembatan kayu di dalam gua, serta ribuan kelelawar (lowo) di langit-langit gua.",
    "signalStatus": {
      "telkomsel": "4G Terbatas di area parkir desa.",
      "others": "Blankspot di dalam rongga gua.",
      "fieldSummary": "Loket karcis desa dikelola menggunakan pembayaran tunai.",
      "lastChecked": "Terverifikasi Lapangan"
    },
    "paymentReadiness": {
      "qrisAvailable": false,
      "cashRequired": true,
      "recommendedCash": 100000,
      "recommendedCashFormatted": "Rp 100.000 / orang",
      "lastAtmLocation": "Serongga / Kelumpang Hilir",
      "atmDistanceKm": 12,
      "notes": "Loket karcis desa dikelola menggunakan pembayaran tunai."
    },
    "logistics": {
      "kelotokCharterPerDay": 0,
      "kelotokFormatted": "Akses mudah kendaraan roda 2/4 dari jalan lintas Kotabaru",
      "simaksiDomestic": 10000,
      "simaksiFormatted": "Rp 10.000 / orang",
      "mealsEstPerDay": 75000,
      "localGuidePerDay": 0,
      "bestSeason": "Sepanjang Tahun (08.00 - 17.00 WITA)"
    },
    "activities": [
      {
        "name": "Menyusuri Jembatan Kayu Dalam Gua",
        "desc": "Mengamati stalaktit dan stalakmit yang diterangi lampu temaram.",
        "icon": "explore",
        "timing": "09.00 - 16.00 WITA"
      },
      {
        "name": "Menikmati Taman Asri Sekitar Tebing Karst",
        "desc": "Bersantai di area pepohonan rindang di mulut gua.",
        "icon": "park",
        "timing": "08.30 - 17.00 WITA"
      }
    ],
    "emergencyContacts": [
      {
        "name": "Pokdarwis Desa Tegalrejo Kotabaru",
        "role": "Pengelola & Keamanan Lokal",
        "channel": "Telepon / Pos Jaga",
        "phone": "+62 853 4822 7733",
        "notes": "Wilayah Kabupaten Kotabaru"
      }
    ],
    "offlinePackContents": {
      "hasGpsTracks": true,
      "hasOfflineMap": true,
      "hasMerchantDirectory": true,
      "hasEmergencyProtocols": true
    }
  }
];

export const KALSEL_MAP_POINTS: MapPoint[] = [
  {
    "id": "pasar-terapung-muara-kuin",
    "name": "Pasar Terapung Muara Kuin",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.2892,
    "lng": 114.5586,
    "location": "Kota Banjarmasin, Kalimantan Selatan",
    "description": "Pasar Tradisional Atas Perahu Legendaris di Muara Sungai Barito",
    "image": "/images/destinasi/pasar-terapung-muara-kuin.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Rp 350.000 (Sewa kelotok PP dari Siring Tendean)",
    "isRiverStop": true,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "siring-menara-pandang-banjarmasin",
    "name": "Siring Sungai Martapura & Menara Pandang",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.3175,
    "lng": 114.5931,
    "location": "Kota Banjarmasin, Kalimantan Selatan",
    "description": "Ikon Tepi Sungai Kota Seribu Sungai & Patung Bekantan",
    "image": "/images/destinasi/siring-menara-pandang-banjarmasin.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS Ready",
    "estimatedCost": "Rp 10.000 / orang (Kelotok wisata Siring)",
    "isRiverStop": true,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "pulau-kembang",
    "name": "Taman Wisata Alam Pulau Kembang",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.2974,
    "lng": 114.5396,
    "location": "Kota Banjarmasin, Kalimantan Selatan",
    "description": "Suaka Monyet Ekor Panjang & Bekantan di Tengah Sungai Barito",
    "image": "/images/destinasi/pulau-kembang.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Rp 15.000 / orang (Tiket BKSDA Kalsel)",
    "isRiverStop": true,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "masjid-sultan-suriansyah",
    "name": "Masjid Sultan Suriansyah",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.2939,
    "lng": 114.5653,
    "location": "Kota Banjarmasin, Kalimantan Selatan",
    "description": "Masjid Bersejarah Tertua di Kalimantan Selatan Abad ke-16",
    "image": "/images/destinasi/masjid-sultan-suriansyah.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS Ready",
    "estimatedCost": "Akses darat roda 2/4 atau kelotok dari Sungai Kuin",
    "isRiverStop": true,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "museum-wasaka",
    "name": "Museum Wasaka (Waja Sampai Kaputing)",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.3016,
    "lng": 114.6025,
    "location": "Kota Banjarmasin, Kalimantan Selatan",
    "description": "Museum Perjuangan Kemerdekaan Rakyat Kalimantan Selatan",
    "image": "/images/destinasi/museum-wasaka.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS Ready",
    "estimatedCost": "Akses darat maupun dermaga kelotok Sungai Jingah",
    "isRiverStop": true,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "kampung-sasirangan",
    "name": "Kampoeng Sasirangan Banjarmasin",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.3145,
    "lng": 114.5978,
    "location": "Kota Banjarmasin, Kalimantan Selatan",
    "description": "Sentra Kain Batik Khas Suku Banjar & Kerajinan Tangan",
    "image": "/images/destinasi/kampung-sasirangan.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS Ready",
    "estimatedCost": "Dapat ditempuh jalan kaki atau kelotok dari Siring",
    "isRiverStop": true,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "kebun-raya-banua",
    "name": "Kebun Raya Banua Kalimantan Selatan",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.4819,
    "lng": 114.8414,
    "location": "Kota Banjarbaru, Kalimantan Selatan",
    "description": "Pusat Konservasi Flora Endemik Hutan Hujan Kalimantan",
    "image": "/images/destinasi/kebun-raya-banua.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS Ready",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "danau-seran",
    "name": "Danau Seran Banjarbaru",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.4705,
    "lng": 114.7824,
    "location": "Kota Banjarbaru, Kalimantan Selatan",
    "description": "Danau Biru Eks-Tambang Intan dengan Pulau Tengah Asri",
    "image": "/images/destinasi/danau-seran.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "danau-caramin",
    "name": "Danau Caramin (Danau Cermin)",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.4651,
    "lng": 114.7732,
    "location": "Kota Banjarbaru, Kalimantan Selatan",
    "description": "Danau Air Tenang Bening dengan Pantulan Langit Eksotis",
    "image": "/images/destinasi/danau-caramin.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "pendulangan-intan-cempaka",
    "name": "Pendulangan Intan Tradisional Cempaka",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.4958,
    "lng": 114.8471,
    "location": "Kota Banjarbaru, Kalimantan Selatan",
    "description": "Wisata Edukasi Penambangan Intan Tradisional Sejak Abad ke-19",
    "image": "/images/destinasi/pendulangan-intan-cempaka.jpg",
    "signal": "4G Cepat",
    "payment": "Tunai Wajib",
    "estimatedCost": "Akses darat beraspal hingga pos wisata pendulangan",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "museum-lambung-mangkurat",
    "name": "Museum Lambung Mangkurat",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.4408,
    "lng": 114.8322,
    "location": "Kota Banjarbaru, Kalimantan Selatan",
    "description": "Museum Provinsi Menyimpan Artefak Kerajaan Banjar & Dayak",
    "image": "/images/destinasi/museum-lambung-mangkurat.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS Ready",
    "estimatedCost": "Rp 5.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "amanah-borneo-park",
    "name": "Amanah Borneo Park",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.4736,
    "lng": 114.8531,
    "location": "Kota Banjarbaru, Kalimantan Selatan",
    "description": "Taman Rekreasi Keluarga, Agrowisata & Outbound Terlengkap",
    "image": "/images/destinasi/amanah-borneo-park.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS Ready",
    "estimatedCost": "Rp 85.000 / orang (Tiket terusan wahana)",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "kampung-purun",
    "name": "Kampung Purun Palam Banjarbaru",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.4883,
    "lng": 114.8195,
    "location": "Kota Banjarbaru, Kalimantan Selatan",
    "description": "Sentra Kriya Anyaman Purun Ramah Lingkungan Khas Banjar",
    "image": "/images/destinasi/kampung-purun.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Akses mudah kendaraan roda dua dan empat",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "pasar-terapung-lok-baintan",
    "name": "Pasar Terapung Lok Baintan",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.2886,
    "lng": 114.6681,
    "location": "Kabupaten Banjar, Kalimantan Selatan",
    "description": "Pasar Terapung Paling Autentik di Sungai Martapura Sejak Abad ke-18",
    "image": "/images/destinasi/pasar-terapung-lok-baintan.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Rp 250.000 - Rp 350.000 (Charter kelotok dari Siring / Dermaga)",
    "isRiverStop": true,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "bukit-matang-kaladan",
    "name": "Bukit Matang Kaladan & Waduk Riam Kanan",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.5042,
    "lng": 115.0258,
    "location": "Kabupaten Banjar, Kalimantan Selatan",
    "description": "Raja Ampat-nya Kalimantan Selatan dengan Gugusan Pulau Hijau",
    "image": "/images/destinasi/bukit-matang-kaladan.jpg",
    "signal": "3G/Edge",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "bukit-batas-riam-kanan",
    "name": "Bukit Batas & Bukit Batu Riam Kanan",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.5194,
    "lng": 115.0864,
    "location": "Kabupaten Banjar, Kalimantan Selatan",
    "description": "Spot Camping Sabana & Dermaga Wisata Perairan Riam Kanan",
    "image": "/images/destinasi/bukit-batas-riam-kanan.jpg",
    "signal": "3G/Edge",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 15.000 / orang (Tiket & parkir)",
    "isRiverStop": true,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "pulau-pinus-riam-kanan",
    "name": "Pulau Pinus & Pulau Datu Riam Kanan",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.5112,
    "lng": 115.0419,
    "location": "Kabupaten Banjar, Kalimantan Selatan",
    "description": "Pulau Asri Berhutan Pinus di Tengah Perairan Waduk Riam Kanan",
    "image": "/images/destinasi/pulau-pinus-riam-kanan.jpg",
    "signal": "3G/Edge",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": true,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "makam-guru-sekumpul",
    "name": "Kawasan Religi Sekumpul (Abah Guru Sekumpul)",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.4283,
    "lng": 114.8492,
    "location": "Kabupaten Banjar, Kalimantan Selatan",
    "description": "Pusat Ziarah Ulama Besar Kalimantan Selatan di Martapura",
    "image": "/images/destinasi/makam-guru-sekumpul.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS Ready",
    "estimatedCost": "Akses jalan utama kota sangat mudah",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "tahura-sultan-adam",
    "name": "Taman Hutan Raya (Tahura) Sultan Adam Mandiangin",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.4891,
    "lng": 114.9742,
    "location": "Kabupaten Banjar, Kalimantan Selatan",
    "description": "Kawasan Konservasi Pegunungan, Glamping & Benteng Belanda",
    "image": "/images/destinasi/tahura-sultan-adam.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Rp 15.000 / orang (Tiket masuk Tahura)",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "pasar-intan-martapura",
    "name": "Taman Cahaya Bumi Selamat (Pasar Intan Martapura)",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.4119,
    "lng": 114.8475,
    "location": "Kabupaten Banjar, Kalimantan Selatan",
    "description": "Pusat Perdagangan Batu Permata & Intan Terbesar di Indonesia",
    "image": "/images/destinasi/pasar-intan-martapura.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS Ready",
    "estimatedCost": "Tepat di jalur utama Jl. A. Yani",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "pulau-bakut",
    "name": "Taman Wisata Alam Pulau Bakut",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.2175,
    "lng": 114.5572,
    "location": "Kabupaten Barito Kuala, Kalimantan Selatan",
    "description": "Pusat Konservasi Bekantan Ikonik di Bawah Jembatan Barito",
    "image": "/images/destinasi/pulau-bakut.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Rp 10.000 / orang (Tiket BKSDA)",
    "isRiverStop": true,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "pulau-kaget",
    "name": "Cagar Alam Pulau Kaget",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.4401,
    "lng": 114.5021,
    "location": "Kabupaten Barito Kuala, Kalimantan Selatan",
    "description": "Suaka Margasatwa Delta Muara Barito Habitat Bekantan & Elang",
    "image": "/images/destinasi/pulau-kaget.jpg",
    "signal": "3G/Edge",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 450.000 (Charter kelotok PP dari Banjarmasin)",
    "isRiverStop": true,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "jembatan-barito",
    "name": "Wisata Jembatan Barito",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.2158,
    "lng": 114.5579,
    "location": "Kabupaten Barito Kuala, Kalimantan Selatan",
    "description": "Jembatan Gantung Ikonik Membelah Sungai Terlebar di Kalsel",
    "image": "/images/destinasi/jembatan-barito.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Berada di jalur lintas Trans Kalimantan",
    "isRiverStop": true,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "siring-marabahan",
    "name": "Siring Ulek Marabahan & Tugu Bahalap",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -2.9765,
    "lng": 114.7647,
    "location": "Kabupaten Barito Kuala, Kalimantan Selatan",
    "description": "Taman Tepi Pertemuan Sungai Barito & Sungai Negara",
    "image": "/images/destinasi/siring-marabahan.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS Ready",
    "estimatedCost": "Akses darat jalan beraspal",
    "isRiverStop": true,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "goa-batu-hapu",
    "name": "Goa Batu Hapu Binuang",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.0581,
    "lng": 115.2224,
    "location": "Kabupaten Tapin, Kalimantan Selatan",
    "description": "Gua Karst Bersejarah Legenda Angui dengan Sinar Matahari Alami",
    "image": "/images/destinasi/goa-batu-hapu.jpg",
    "signal": "3G/Edge",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "bendungan-tapin",
    "name": "Bendungan Tapin (Waduk Tapin)",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -2.9936,
    "lng": 115.2761,
    "location": "Kabupaten Tapin, Kalimantan Selatan",
    "description": "Bendungan Raksasa Berlatar Pegunungan Meratus",
    "image": "/images/destinasi/bendungan-tapin.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Rp 10.000 / orang (Parkir & masuk kawasan)",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "makam-datu-sanggul",
    "name": "Wisata Religi Makam Datu Sanggul",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.0247,
    "lng": 115.1078,
    "location": "Kabupaten Tapin, Kalimantan Selatan",
    "description": "Makam Tokoh Ulama Legendaris Abad ke-18 di Tatakan Tapin",
    "image": "/images/destinasi/makam-datu-sanggul.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Dekat jalan raya nasional Trans Kalimantan",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "bekantan-tapin",
    "name": "Kawasan Ekowisata Bekantan Lokpaikat",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -2.9278,
    "lng": 115.0721,
    "location": "Kabupaten Tapin, Kalimantan Selatan",
    "description": "Konservasi Bekantan Lahan Basah di Hutan Galam Tapin",
    "image": "/images/destinasi/bekantan-tapin.jpg",
    "signal": "3G/Edge",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": true,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "loksado-bamboo-rafting",
    "name": "Loksado & Bamboo Rafting Sungai Amandit",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -2.7967,
    "lng": 115.5019,
    "location": "Kabupaten Hulu Sungai Selatan, Kalimantan Selatan",
    "description": "Arung Jeram Rakit Bambu Tradisional Menembus Hutan Meratus",
    "image": "/images/destinasi/loksado-bamboo-rafting.jpg",
    "signal": "3G/Edge",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": true,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "air-terjun-haratai",
    "name": "Air Terjun Haratai Loksado",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -2.8112,
    "lng": 115.5345,
    "location": "Kabupaten Hulu Sungai Selatan, Kalimantan Selatan",
    "description": "Air Terjun Bertingkat Tiga di Tengah Hutan Hujan Meratus",
    "image": "/images/destinasi/air-terjun-haratai.jpg",
    "signal": "Blankspot Total",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "air-panas-tanuhi",
    "name": "Pemandian Air Panas Alam Tanuhi",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -2.7905,
    "lng": 115.4682,
    "location": "Kabupaten Hulu Sungai Selatan, Kalimantan Selatan",
    "description": "Kolam Relaksasi Sumber Belerang Alami di Kaki Meratus",
    "image": "/images/destinasi/air-panas-tanuhi.jpg",
    "signal": "3G/Edge",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Rp 15.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "bukit-langara",
    "name": "Bukit Langara Loksado",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -2.7851,
    "lng": 115.3982,
    "location": "Kabupaten Hulu Sungai Selatan, Kalimantan Selatan",
    "description": "Puncak Batu Raksasa Menghadap Kelokan Sungai Amandit",
    "image": "/images/destinasi/bukit-langara.jpg",
    "signal": "4G Cepat",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "pagat-batu-benawa",
    "name": "Wisata Alam Pagat Batu Benawa",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -2.6331,
    "lng": 115.4214,
    "location": "Kabupaten Hulu Sungai Tengah, Kalimantan Selatan",
    "description": "Pemandian Sungai Pegunungan & Situs Legenda Raden Pengantin",
    "image": "/images/destinasi/pagat-batu-benawa.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "desa-wisata-nateh",
    "name": "Desa Wisata Karst Nateh",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -2.6184,
    "lng": 115.4956,
    "location": "Kabupaten Hulu Sungai Tengah, Kalimantan Selatan",
    "description": "Lembah Tebing Karst Megah, Sungai Hijau & Goa Prasejarah",
    "image": "/images/destinasi/desa-wisata-nateh.jpg",
    "signal": "3G/Edge",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": true,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "air-terjun-rampah-menjangan",
    "name": "Air Terjun Rampah Menjangan & Riam Bajandik",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -2.6712,
    "lng": 115.5681,
    "location": "Kabupaten Hulu Sungai Tengah, Kalimantan Selatan",
    "description": "Air Terjun Perawan Pedalaman Hutan Meratus Batang Alai",
    "image": "/images/destinasi/air-terjun-rampah-menjangan.jpg",
    "signal": "Blankspot Total",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "manggasang",
    "name": "Pemandian Alam Manggasang",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -2.6602,
    "lng": 115.4628,
    "location": "Kabupaten Hulu Sungai Tengah, Kalimantan Selatan",
    "description": "Sungai Jernih Berbatu Alami Favorit Warga Barabai",
    "image": "/images/destinasi/manggasang.jpg",
    "signal": "3G/Edge",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "candi-agung-amuntai",
    "name": "Situs Sejarah Candi Agung Amuntai",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -2.4267,
    "lng": 115.2494,
    "location": "Kabupaten Hulu Sungai Utara, Kalimantan Selatan",
    "description": "Peninggalan Kerajaan Hindu Negara Dipa Abad ke-14",
    "image": "/images/destinasi/candi-agung-amuntai.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS Ready",
    "estimatedCost": "Rp 5.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "rawa-kerbau-amuntai",
    "name": "Wisata Rawa Danau Panggang & Kerbau Rawa",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -2.5186,
    "lng": 115.0719,
    "location": "Kabupaten Hulu Sungai Utara, Kalimantan Selatan",
    "description": "Atraksi Unik Ratusan Kerbau Berenang di Padang Rawa Luas",
    "image": "/images/destinasi/rawa-kerbau-amuntai.jpg",
    "signal": "3G/Edge",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 250.000 (Charter perahu ces wisata rawa)",
    "isRiverStop": true,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "air-terjun-batarius",
    "name": "Air Terjun Batarius & Gunung Hauk",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -2.4182,
    "lng": 115.6542,
    "location": "Kabupaten Balangan, Kalimantan Selatan",
    "description": "Air Terjun Eksotis & Puncak Tertinggi Kabupaten Balangan",
    "image": "/images/destinasi/air-terjun-batarius.jpg",
    "signal": "Blankspot Total",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "desa-wisata-liyu",
    "name": "Desa Wisata Budaya Dayak Liyu",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -2.3175,
    "lng": 115.6194,
    "location": "Kabupaten Balangan, Kalimantan Selatan",
    "description": "Kampung Adat Dayak Deah dengan Festival Budaya & Hutan Asri",
    "image": "/images/destinasi/desa-wisata-liyu.jpg",
    "signal": "3G/Edge",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "taman-sanggam-paringin",
    "name": "Taman Hijau Balangan (Taman Sanggam)",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -2.3361,
    "lng": 115.4622,
    "location": "Kabupaten Balangan, Kalimantan Selatan",
    "description": "Ruang Terbuka Hijau & Pusat Rekreasi Keluarga Kota Paringin",
    "image": "/images/destinasi/taman-sanggam-paringin.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS Ready",
    "estimatedCost": "Berada tepat di jalan protokol Paringin",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "riam-kinarum-tabalong",
    "name": "Wisata Alam Riam Kinarum Tabalong",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -2.1864,
    "lng": 115.6119,
    "location": "Kabupaten Tabalong, Kalimantan Selatan",
    "description": "Air Terjun Berbatu Lebar & Jembatan Gantung Hutan Utara",
    "image": "/images/destinasi/riam-kinarum-tabalong.jpg",
    "signal": "3G/Edge",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "air-panas-sungupan",
    "name": "Pemandian Air Panas Sungupan Tabalong",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -1.9125,
    "lng": 115.5683,
    "location": "Kabupaten Tabalong, Kalimantan Selatan",
    "description": "Sumber Mata Air Panas Alami di Tengah Hutan Desa Garagata",
    "image": "/images/destinasi/air-panas-sungupan.jpg",
    "signal": "3G/Edge",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "makam-syekh-nafis",
    "name": "Wisata Religi Makam Syekh Muhammad Nafis Al-Banjari",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -2.2611,
    "lng": 115.2747,
    "location": "Kabupaten Tabalong, Kalimantan Selatan",
    "description": "Makam Ulama Besar Pengarang Kitab Ad-Durrun Nafis di Kelua",
    "image": "/images/destinasi/makam-syekh-nafis.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Dekat jalan raya utama Trans Kalimantan",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "pantai-takisung",
    "name": "Pantai Takisung Tanah Laut",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.8689,
    "lng": 114.6147,
    "location": "Kabupaten Tanah Laut, Kalimantan Selatan",
    "description": "Pantai Keluarga Paling Populer dengan Kuliner Ikan Bakar Pesisir",
    "image": "/images/destinasi/pantai-takisung.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "pantai-batakan-baru",
    "name": "Pantai Batakan Baru",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -4.0631,
    "lng": 114.6361,
    "location": "Kabupaten Tanah Laut, Kalimantan Selatan",
    "description": "Pantai Eksotis Berlatar Bukit Hijau & Hutan Pinus Pesisir",
    "image": "/images/destinasi/pantai-batakan-baru.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Rp 15.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "pantai-asmara",
    "name": "Pantai Asmara Muara Asam-Asam",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.9631,
    "lng": 115.0933,
    "location": "Kabupaten Tanah Laut, Kalimantan Selatan",
    "description": "Pantai Romantis Berpasir Lembut dengan Dermaga Cinta",
    "image": "/images/destinasi/pantai-asmara.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "air-terjun-bajuin",
    "name": "Air Terjun Bajuin Tanah Laut",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.7764,
    "lng": 114.9189,
    "location": "Kabupaten Tanah Laut, Kalimantan Selatan",
    "description": "Air Terjun Bertingkat di Lereng Hutan Pegunungan Pelaihari",
    "image": "/images/destinasi/air-terjun-bajuin.jpg",
    "signal": "3G/Edge",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "taman-labirin-pelaihari",
    "name": "Taman Labirin Pelaihari",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.6214,
    "lng": 114.7492,
    "location": "Kabupaten Tanah Laut, Kalimantan Selatan",
    "description": "Taman Labirin Hijau Estetik di Kawasan Agrowisata Tanah Laut",
    "image": "/images/destinasi/taman-labirin-pelaihari.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Rp 5.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "bukit-rimpi",
    "name": "Bukit Rimpi Pelaihari (Bukit Teletubbies)",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.7919,
    "lng": 114.8197,
    "location": "Kabupaten Tanah Laut, Kalimantan Selatan",
    "description": "Padang Sabana Hijau Luas dengan Sapi Merumput ala Selandia Baru",
    "image": "/images/destinasi/bukit-rimpi.jpg",
    "signal": "4G Cepat",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 5.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "pantai-angsana",
    "name": "Pantai Angsana Tanah Bumbu",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.7706,
    "lng": 115.6519,
    "location": "Kabupaten Tanah Bumbu, Kalimantan Selatan",
    "description": "Surga Snorkeling & Terumbu Karang Terbaik di Pesisir Kalsel",
    "image": "/images/destinasi/pantai-angsana.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Rp 15.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "pantai-rindu-alam",
    "name": "Pantai Rindu Alam Pagatan",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.5972,
    "lng": 115.9625,
    "location": "Kabupaten Tanah Bumbu, Kalimantan Selatan",
    "description": "Pantai Asri Terkelola dengan Pohon Cemara & Taman Bermain",
    "image": "/images/destinasi/pantai-rindu-alam.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "goa-liang-bangkai",
    "name": "Goa Liang Bangkai Mantewe",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.3328,
    "lng": 115.7219,
    "location": "Kabupaten Tanah Bumbu, Kalimantan Selatan",
    "description": "Situs Geowisata Gua Purba dengan Danau Bawah Tanah & Karst",
    "image": "/images/destinasi/goa-liang-bangkai.jpg",
    "signal": "3G/Edge",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "pantai-pagatan",
    "name": "Pantai Siring Pagatan",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.6119,
    "lng": 115.9414,
    "location": "Kabupaten Tanah Bumbu, Kalimantan Selatan",
    "description": "Pantai Pusat Pesta Laut Mappanre Ri Tasi'e Suku Bugis Pagatan",
    "image": "/images/destinasi/pantai-pagatan.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS Ready",
    "estimatedCost": "Tepat di pusat kota kecamatan Pagatan",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "pantai-gedambaan",
    "name": "Pantai Gedambaan (Sarang Tiung) Kotabaru",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.2725,
    "lng": 116.2711,
    "location": "Kabupaten Kotabaru, Kalimantan Selatan",
    "description": "Pantai Ikonik Pulau Laut dengan Hutan Bakau & Villa Tepi Laut",
    "image": "/images/destinasi/pantai-gedambaan.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Rp 15.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "pantai-teluk-tamiang",
    "name": "Pantai Teluk Tamiang Kotabaru",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -4.0419,
    "lng": 116.0583,
    "location": "Kabupaten Kotabaru, Kalimantan Selatan",
    "description": "Pantai Pasir Putih Bening & Terumbu Karang Ujung Selatan Pulau Laut",
    "image": "/images/destinasi/pantai-teluk-tamiang.jpg",
    "signal": "3G/Edge",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "pulau-samber-gelap",
    "name": "Pulau Samber Gelap Kotabaru",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.6667,
    "lng": 116.5833,
    "location": "Kabupaten Kotabaru, Kalimantan Selatan",
    "description": "Pulau Eksotis Konservasi Penyu Sisik & Penyu Hijau",
    "image": "/images/destinasi/pulau-samber-gelap.jpg",
    "signal": "Blankspot Total",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 1.500.000 (Charter speedboat PP dari Kotabaru, kapasitas 6-8 org)",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "bukit-mamake",
    "name": "Bukit Mamake SJA Hill Kotabaru",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.2683,
    "lng": 116.2419,
    "location": "Kabupaten Kotabaru, Kalimantan Selatan",
    "description": "Puncak Paralayang Menghadap Laut & Kota Kotabaru 360 Derajat",
    "image": "/images/destinasi/bukit-mamake.jpg",
    "signal": "4G Cepat",
    "payment": "QRIS & Tunai",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  },
  {
    "id": "goa-lowo-kotabaru",
    "name": "Goa Lowo Tegalrejo Kotabaru",
    "category": "destinasi",
    "categoryLabel": "Destinasi Wisata",
    "lat": -3.1786,
    "lng": 116.0125,
    "location": "Kabupaten Kotabaru, Kalimantan Selatan",
    "description": "Gua Alam Megah Berhias Stalaktit & Habitat Ribuan Kelelawar",
    "image": "/images/destinasi/goa-lowo-kotabaru.jpg",
    "signal": "3G/Edge",
    "payment": "Tunai Wajib",
    "estimatedCost": "Rp 10.000 / orang",
    "isRiverStop": false,
    "recommendedStayDuration": "Half Day / Full Day"
  }
];
