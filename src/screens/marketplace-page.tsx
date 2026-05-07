import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import {
  FaPlane, FaTrain, FaHotel, FaBus, FaUsers, FaMountain,
  FaGlobe, FaHandshake, FaWhatsapp, FaPhoneAlt, FaEnvelope,
  FaInstagram, FaFacebook, FaSearch, FaStar, FaCheckCircle,
  FaTimes, FaChevronRight, FaTag,
  FaClock, FaUserFriends
} from "react-icons/fa"
import { MdFlightTakeoff, MdLocationOn } from "react-icons/md"

// ── Color palette (sama dengan landing page) ─────────────────────────────────
// Navy  : #1B2B5E, #2563EB
// Merah : #C8102E, #E5172F
// Abu   : #F8F9FA, #E9ECEF, #6B7280

const CATEGORIES = [
  { id: "all", label: "Semua", icon: FaGlobe },
  { id: "flight", label: "Tiket Pesawat", icon: FaPlane },
  { id: "train", label: "Tiket Kereta", icon: FaTrain },
  { id: "hotel", label: "Hotel", icon: FaHotel },
  { id: "transport", label: "Transportasi", icon: FaBus },
  { id: "tour", label: "Paket Wisata", icon: FaMountain },
  { id: "mice", label: "MICE", icon: FaUsers },
  { id: "umroh", label: "Umroh & Religi", icon: FaHandshake },
]

const PRODUCTS = [
  // ── Tiket Pesawat ──────────────────────────────────────────────────────────
  {
    id: 1,
    category: "flight",
    title: "Tiket Pesawat Domestik",
    subtitle: "Semua rute dalam negeri",
    desc: "Pesan tiket pesawat domestik ke seluruh destinasi Indonesia dengan harga terbaik. Proses cepat, e-ticket langsung dikirim.",
    price: "Mulai Rp 350.000",
    badge: "Terlaris",
    badgeColor: "#C8102E",
    duration: "Sesuai rute",
    pax: "1–50+ orang",
    rating: 4.9,
    reviews: 312,
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=75",
    features: ["E-ticket instan", "Semua maskapai", "Harga kompetitif"],
  },
  {
    id: 2,
    category: "flight",
    title: "Tiket Pesawat Internasional",
    subtitle: "Rute mancanegara",
    desc: "Perjalanan internasional ke Asia, Eropa, Timur Tengah, dan lebih. Didukung akses IATA untuk tarif korporat.",
    price: "Mulai Rp 1.800.000",
    badge: "IATA Member",
    badgeColor: "#2563EB",
    duration: "Sesuai rute",
    pax: "1–100+ orang",
    rating: 4.8,
    reviews: 187,
    image: "https://images.unsplash.com/photo-1569629743817-70d8db6c323b?w=600&q=75",
    features: ["Tarif korporat IATA", "Multi-kota", "Assist dokumen"],
  },
  // ── Kereta ─────────────────────────────────────────────────────────────────
  {
    id: 3,
    category: "train",
    title: "Tiket Kereta Api",
    subtitle: "Seluruh rute KAI",
    desc: "Pemesanan tiket kereta api untuk seluruh rute PT KAI. Cocok untuk perjalanan dinas, group tour, dan program edukasi.",
    price: "Mulai Rp 70.000",
    badge: "Populer",
    badgeColor: "#1B2B5E",
    duration: "Sesuai rute",
    pax: "1–100+ orang",
    rating: 4.7,
    reviews: 245,
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=600&q=75",
    features: ["Semua kelas", "Pemesanan grup", "Konfirmasi cepat"],
  },
  // ── Hotel ──────────────────────────────────────────────────────────────────
  {
    id: 4,
    category: "hotel",
    title: "Reservasi Hotel Domestik",
    subtitle: "Seluruh Indonesia",
    desc: "Reservasi hotel bintang 2–5 di seluruh kota Indonesia. Negosiasi harga khusus untuk grup dan perjalanan dinas institusi.",
    price: "Mulai Rp 250.000/malam",
    badge: "Best Deal",
    badgeColor: "#C8102E",
    duration: "Sesuai kebutuhan",
    pax: "1–200+ kamar",
    rating: 4.8,
    reviews: 198,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=75",
    features: ["Bintang 2–5", "Harga grup", "Voucher resmi"],
  },
  {
    id: 5,
    category: "hotel",
    title: "Reservasi Hotel Internasional",
    subtitle: "Mancanegara",
    desc: "Akomodasi di luar negeri untuk perjalanan dinas, konferensi, dan program akademik internasional.",
    price: "Mulai Rp 600.000/malam",
    badge: null,
    badgeColor: "#1B2B5E",
    duration: "Sesuai kebutuhan",
    pax: "1–100+ kamar",
    rating: 4.7,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&q=75",
    features: ["Global network", "Konfirmasi instan", "Support 24/7"],
  },
  // ── Transportasi ───────────────────────────────────────────────────────────
  {
    id: 6,
    category: "transport",
    title: "Rental Bus Pariwisata",
    subtitle: "Armada grup besar",
    desc: "Sewa bus pariwisata kapasitas 20–60 orang untuk study tour, rombongan dinas, dan wisata komunitas. Armada terawat, pengemudi profesional.",
    price: "Mulai Rp 1.500.000/hari",
    badge: "Armada Terlengkap",
    badgeColor: "#1B2B5E",
    duration: "Min. 1 hari",
    pax: "20–60 orang",
    rating: 4.9,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&q=75",
    features: ["AC & reclining", "Pengemudi berpengalaman", "Asuransi perjalanan"],
  },
  {
    id: 7,
    category: "transport",
    title: "Rental Minibus & Hiace",
    subtitle: "Grup kecil–menengah",
    desc: "Kendaraan serbaguna untuk grup 10–20 orang. Ideal untuk airport transfer, kunjungan lapangan, dan city tour.",
    price: "Mulai Rp 600.000/hari",
    badge: null,
    badgeColor: "#2563EB",
    duration: "Min. 1 hari",
    pax: "10–20 orang",
    rating: 4.8,
    reviews: 203,
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&q=75",
    features: ["Full AC", "Flexible rute", "Sopir + BBM tersedia"],
  },
  // ── Paket Wisata ───────────────────────────────────────────────────────────
  {
    id: 8,
    category: "tour",
    title: "Study Tour SMA / Pelajar",
    subtitle: "Paket edukasi transformatif",
    desc: "Paket perjalanan edukasi untuk siswa SMA dengan kunjungan ke kampus UGM, museum, industri kreatif Yogyakarta, dan destinasi wisata budaya.",
    price: "Mulai Rp 450.000/pax",
    badge: "Unggulan",
    badgeColor: "#C8102E",
    duration: "2–5 hari",
    pax: "30–200 siswa",
    rating: 5.0,
    reviews: 420,
    image: "https://images.unsplash.com/photo-1530099486328-e021101a494a?w=600&q=75",
    features: ["Kunjungan kampus UGM", "Pemandu edukatif", "Sertifikat peserta"],
  },
  {
    id: 9,
    category: "tour",
    title: "Wisata Gerobak Sapi & Local Experience",
    subtitle: "Kearifan lokal Yogyakarta",
    desc: "Pengalaman wisata unik berkeliling Yogyakarta menggunakan gerobak sapi tradisional, menikmati budaya lokal, kuliner, dan seni.",
    price: "Mulai Rp 200.000/pax",
    badge: "Eksklusif",
    badgeColor: "#C8102E",
    duration: "Half-day / Full-day",
    pax: "10–60 orang",
    rating: 4.9,
    reviews: 178,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=75",
    features: ["Pengalaman autentik", "Pemandu lokal", "Kuliner inklusif"],
  },
  {
    id: 10,
    category: "tour",
    title: "Paket Tour Mancanegara",
    subtitle: "Asia, Eropa & Timur Tengah",
    desc: "Paket wisata internasional terkelola untuk komunitas, alumni, dan korporat. Itinerary terstruktur, akomodasi terjamin.",
    price: "Mulai Rp 8.500.000/pax",
    badge: "All-Inclusive",
    badgeColor: "#2563EB",
    duration: "5–14 hari",
    pax: "15–50 orang",
    rating: 4.8,
    reviews: 94,
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=75",
    features: ["Tiket + hotel inklusif", "Tour leader", "Asuransi perjalanan"],
  },
  // ── MICE ───────────────────────────────────────────────────────────────────
  {
    id: 11,
    category: "mice",
    title: "MICE Arranger",
    subtitle: "Meeting, Incentive, Conference, Exhibition",
    desc: "Penyelenggaraan dan pengaturan MICE profesional untuk institusi, korporat, dan lembaga penelitian. Dari venue hunting hingga logistik peserta.",
    price: "Hubungi untuk penawaran",
    badge: "B2B",
    badgeColor: "#1B2B5E",
    duration: "Sesuai kebutuhan",
    pax: "50–1000+ peserta",
    rating: 4.9,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=75",
    features: ["Venue negotiation", "Logistik terintegrasi", "Pelaporan lengkap"],
  },
  // ── Umroh & Religi ─────────────────────────────────────────────────────────
  {
    id: 12,
    category: "umroh",
    title: "Paket Umroh Plus",
    subtitle: "Ibadah bermakna, layanan prima",
    desc: "Paket umroh dengan layanan premium: hotel bintang 4–5 dekat Masjidil Haram, muthawwif berpengalaman, dan program spiritual yang terstruktur.",
    price: "Mulai Rp 28.000.000/pax",
    badge: "Terpercaya",
    badgeColor: "#C8102E",
    duration: "9–14 hari",
    pax: "20–50 jamaah",
    rating: 5.0,
    reviews: 213,
    image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=600&q=75",
    features: ["Hotel bintang 4–5", "Muthawwif tersertifikasi", "Visa & dokumen"],
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
}

export default function MarketplacePage() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedProduct, setSelectedProduct] = useState<(typeof PRODUCTS)[0] | null>(null)

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "all" || p.category === activeCategory
    const q = searchQuery.toLowerCase()
    const matchSearch = !q || p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
    return matchCat && matchSearch
  })

  return (
    <div
      className="min-h-screen font-sans text-gray-800 overflow-x-hidden"
      style={{ fontFamily: "'Segoe UI', 'Helvetica Neue', sans-serif", background: "#F4F6FB" }}
    >
      {/* ── NAVBAR ── */}
      <nav
        className="sticky top-0 z-50 bg-white shadow-md"
        style={{ borderBottom: "3px solid #C8102E" }}
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ background: "#1B2B5E" }}>
              GW
            </div>
            <div>
              <div className="font-bold text-lg leading-none" style={{ color: "#1B2B5E" }}>
                GAMA<span style={{ color: "#C8102E" }}>WISATA</span>
              </div>
              <div className="text-xs text-gray-500">Tour & Travel</div>
            </div>
          </a>
          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="/" className="text-gray-500 hover:text-red-600 transition-colors">Beranda</a>
            <a href="/marketplace" className="font-semibold transition-colors" style={{ color: "#C8102E" }}>Marketplace</a>
            <a href="#" className="text-gray-500 hover:text-red-600 transition-colors">Tentang</a>
            <a href="#" className="text-gray-500 hover:text-red-600 transition-colors">Kontak</a>
          </div>
          <a
            href="https://wa.me/6274555178"
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white transition-transform hover:scale-105"
            style={{ background: "#C8102E" }}
          >
            <FaWhatsapp /> Hubungi Kami
          </a>
        </div>
      </nav>

      {/* ── HERO MARKETPLACE ── */}
      <div
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0f1e45 0%, #1B2B5E 55%, #1e3a8a 100%)" }}
      >
        {/* decorative */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-16 -right-16 w-80 h-80 rounded-full opacity-10" style={{ background: "#C8102E" }} />
          <div className="absolute bottom-0 -left-10 w-64 h-64 rounded-full opacity-10" style={{ background: "#2563EB" }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-16 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-block px-4 py-1 rounded-full text-xs font-semibold tracking-widest text-white mb-4" style={{ background: "#C8102E" }}>
              KATALOG PRODUK & LAYANAN
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
              Temukan Paket Perjalanan<br />
              <span style={{ color: "#fbbf24" }}>Terbaik</span> untuk Anda
            </h1>
            <p className="text-blue-200 max-w-xl mx-auto mb-8 text-base">
              Pilih layanan, konsultasikan kebutuhan, dan lanjutkan pemesanan bersama tim Gamawisata.
            </p>
            {/* Search bar */}
            <div className="max-w-xl mx-auto relative">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Cari paket wisata, tiket, hotel..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-4 rounded-2xl text-gray-800 text-sm shadow-xl outline-none focus:ring-2"
                style={{ '--tw-ring-color': '#C8102E' } as React.CSSProperties}
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  <FaTimes />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── CATEGORY TABS ── */}
      <div className="sticky top-16.75 z-40 bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1 overflow-x-auto py-3 hide-scroll">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all"
                  style={{
                    background: active ? "#1B2B5E" : "transparent",
                    color: active ? "#fff" : "#6B7280",
                    border: active ? "none" : "1px solid #E9ECEF",
                  }}
                >
                  <cat.icon className={active ? "text-white" : "text-gray-400"} />
                  {cat.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* ── PRODUCT GRID ── */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* result count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-gray-500">
            Menampilkan <span className="font-semibold text-gray-800">{filtered.length}</span> layanan
            {activeCategory !== "all" && (
              <> dalam <span className="font-semibold text-gray-800">{CATEGORIES.find(c => c.id === activeCategory)?.label}</span></>
            )}
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <FaCheckCircle className="text-green-500" />
            Semua harga sudah termasuk pajak
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-24 text-gray-400">
            <FaSearch className="text-4xl mx-auto mb-3 opacity-30" />
            <p className="font-semibold text-lg">Tidak ada layanan ditemukan</p>
            <p className="text-sm mt-1">Coba kata kunci lain atau pilih kategori berbeda</p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <div
                    className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full group cursor-pointer"
                    onClick={() => setSelectedProduct(product)}
                  >
                    {/* image */}
                    <div className="relative h-44 overflow-hidden bg-gray-200">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = "none" }}
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
                      {product.badge && (
                        <span
                          className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white shadow"
                          style={{ background: product.badgeColor }}
                        >
                          {product.badge}
                        </span>
                      )}
                      {/* category chip */}
                      <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded-full text-xs font-semibold bg-white/90 text-gray-700">
                        {CATEGORIES.find(c => c.id === product.category)?.label}
                      </span>
                    </div>

                    {/* content */}
                    <div className="p-5 flex flex-col flex-1">
                      <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "#C8102E" }}>
                        {product.subtitle}
                      </p>
                      <h3 className="font-bold text-base mb-2 leading-snug" style={{ color: "#1B2B5E" }}>
                        {product.title}
                      </h3>
                      <p className="text-gray-500 text-xs leading-relaxed mb-4 line-clamp-2 flex-1">
                        {product.desc}
                      </p>

                      {/* meta */}
                      <div className="flex gap-4 text-xs text-gray-400 mb-4">
                        <span className="flex items-center gap-1"><FaClock /> {product.duration}</span>
                        <span className="flex items-center gap-1"><FaUserFriends /> {product.pax}</span>
                      </div>

                      {/* features */}
                      <div className="flex flex-wrap gap-1 mb-4">
                        {product.features.map((f) => (
                          <span
                            key={f}
                            className="px-2 py-0.5 rounded-full text-xs font-medium"
                            style={{ background: "#EEF2FF", color: "#1B2B5E" }}
                          >
                            {f}
                          </span>
                        ))}
                      </div>

                      {/* rating + price */}
                      <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
                        <div className="flex items-center gap-1 text-xs">
                          <FaStar className="text-yellow-400" />
                          <span className="font-semibold">{product.rating}</span>
                          <span className="text-gray-400">({product.reviews})</span>
                        </div>
                        <span className="font-extrabold text-sm" style={{ color: "#C8102E" }}>
                          {product.price}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* ── PRODUCT MODAL ── */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            {/* backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
              onClick={() => setSelectedProduct(null)}
            />
            {/* modal */}
            <motion.div
              key="modal"
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed inset-x-4 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-150 top-[5%] bottom-[5%] z-50 bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col"
            >
              {/* modal image */}
              <div className="relative h-56 shrink-0 bg-gray-200 overflow-hidden">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  className="w-full h-full object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none" }}
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-colors"
                >
                  <FaTimes />
                </button>
                {selectedProduct.badge && (
                  <span
                    className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white shadow"
                    style={{ background: selectedProduct.badgeColor }}
                  >
                    {selectedProduct.badge}
                  </span>
                )}
                <div className="absolute bottom-4 left-5 text-white">
                  <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">{selectedProduct.subtitle}</p>
                  <h2 className="text-xl font-extrabold leading-tight">{selectedProduct.title}</h2>
                </div>
              </div>

              {/* modal body */}
              <div className="flex-1 overflow-y-auto p-6">
                {/* rating + meta */}
                <div className="flex items-center gap-4 mb-4 text-sm">
                  <span className="flex items-center gap-1">
                    <FaStar className="text-yellow-400" />
                    <span className="font-bold">{selectedProduct.rating}</span>
                    <span className="text-gray-400">({selectedProduct.reviews} ulasan)</span>
                  </span>
                  <span className="text-gray-300">|</span>
                  <span className="flex items-center gap-1 text-gray-500"><FaClock className="text-xs" /> {selectedProduct.duration}</span>
                  <span className="flex items-center gap-1 text-gray-500"><FaUserFriends className="text-xs" /> {selectedProduct.pax}</span>
                </div>

                <p className="text-gray-600 leading-relaxed mb-5">{selectedProduct.desc}</p>

                {/* features list */}
                <div className="mb-5">
                  <h4 className="font-bold text-sm mb-3" style={{ color: "#1B2B5E" }}>Yang Sudah Termasuk:</h4>
                  <ul className="space-y-2">
                    {selectedProduct.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                        <FaCheckCircle className="text-green-500 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* price */}
                <div
                  className="rounded-2xl p-4 mb-5 flex items-center justify-between"
                  style={{ background: "#FFF0F3", border: "1px solid #fecdd3" }}
                >
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Harga mulai dari</p>
                    <p className="text-xl font-extrabold" style={{ color: "#C8102E" }}>{selectedProduct.price}</p>
                  </div>
                  <FaTag className="text-3xl" style={{ color: "#C8102E", opacity: 0.15 }} />
                </div>

                {/* info note */}
                <div
                  className="rounded-xl p-3 mb-5 text-xs text-blue-700 flex gap-2"
                  style={{ background: "#EFF6FF", border: "1px solid #bfdbfe" }}
                >
                  <MdFlightTakeoff className="mt-0.5 shrink-0 text-base" />
                  <span>
                    Harga bersifat estimasi. Setelah klik tombol di bawah, Anda akan diarahkan ke sistem pemesanan Ainosi untuk menyelesaikan transaksi.
                  </span>
                </div>
              </div>

              {/* modal footer */}
              <div className="p-5 border-t border-gray-100 shrink-0 space-y-3">
                <a
                  href="https://www.ainosi.co.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-2xl font-bold text-center text-white flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  style={{ background: "linear-gradient(135deg, #C8102E, #9B0D24)" }}
                >
                  Pesan Sekarang <FaChevronRight />
                </a>
                <a
                  href={`https://wa.me/6274555178?text=Halo Gamawisata, saya tertarik dengan layanan: ${encodeURIComponent(selectedProduct.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-2xl font-semibold text-center flex items-center justify-center gap-2 transition-all hover:opacity-90"
                  style={{ background: "#EEF2FF", color: "#1B2B5E" }}
                >
                  <FaWhatsapp className="text-green-600" /> Konsultasi via WhatsApp
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── TRUST BANNER ── */}
      <div
        className="py-12"
        style={{ background: "linear-gradient(135deg, #1B2B5E, #0f1e45)" }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "20+", label: "Tahun Berpengalaman" },
              { value: "500+", label: "Institusi Dilayani" },
              { value: "ASITA", label: "Member Resmi" },
              { value: "IATA", label: "Akreditasi Internasional" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-extrabold text-white">{s.value}</div>
                <div className="text-xs text-blue-300 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#0f1e45" }} className="text-white py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm" style={{ background: "#C8102E" }}>GW</div>
              <div>
                <div className="font-bold">GAMA<span style={{ color: "#E5172F" }}>WISATA</span></div>
                <div className="text-xs text-blue-300">Tour & Travel</div>
              </div>
            </div>
            <div className="flex gap-6 text-sm text-blue-300">
              <div className="flex items-center gap-2"><FaPhoneAlt className="text-red-400" /> +62 274 555 178</div>
              <div className="flex items-center gap-2"><FaEnvelope className="text-red-400" /> info@gamawisata.com</div>
              <div className="flex items-center gap-2"><MdLocationOn className="text-red-400" /> Lobby UC Hotel UGM</div>
            </div>
            <div className="flex gap-3">
              <a href="https://instagram.com/gama_wisata" className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors" style={{ background: "rgba(255,255,255,0.1)" }}><FaInstagram /></a>
              <a href="https://facebook.com/gamawisatajogja" className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors" style={{ background: "rgba(255,255,255,0.1)" }}><FaFacebook /></a>
              <a href="https://wa.me/6274555178" className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors" style={{ background: "rgba(255,255,255,0.1)" }}><FaWhatsapp /></a>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-5 text-center text-blue-400 text-xs">
            © 2025 PT Gama Wisata — Unit Usaha PT Gama Multi Usaha Mandiri (UGM) &nbsp;|&nbsp; Anggota Resmi ASITA & IATA
          </div>
        </div>
      </footer>
    </div>
  )
}