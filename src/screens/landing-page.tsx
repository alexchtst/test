import { motion, useInView } from "motion/react"
import { useRef } from "react"
import { easeOut } from "motion"
import {
    FaPlane, FaTrain, FaHotel, FaBus, FaUsers, FaUniversity,
    FaPhoneAlt, FaEnvelope, FaWhatsapp,
    FaInstagram, FaFacebook, FaCheckCircle, FaStar,
    FaGlobe, FaAward, FaHandshake, FaMountain,
    FaChevronRight, FaBriefcase, FaGraduationCap, FaCompass
} from "react-icons/fa"
import { MdLocationOn, MdFlightTakeoff, MdGroups } from "react-icons/md"

// ── color palette dari logo lama (merah + biru navy) ──────────────────────────
// Navy  : #1B2B5E  (gelap), #1E3A8A (mid), #2563EB (aksen)
// Merah : #C8102E  (primer), #E5172F (terang)
// Abu   : #F8F9FA, #E9ECEF, #6B7280
// ──────────────────────────────────────────────────────────────────────────────

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
}

const stagger = {
    visible: { transition: { staggerChildren: 0.13 } },
}

function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: "-80px" })
    return (
        <motion.div
            ref={ref}
            variants={stagger}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className={className}
        >
            {children}
        </motion.div>
    )
}

function AnimItem({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return (
        <motion.div variants={fadeUp} className={className}>
            {children}
        </motion.div>
    )
}

// ── DATA ──────────────────────────────────────────────────────────────────────
const stats = [
    { value: "20+", label: "Tahun Berpengalaman" },
    { value: "500+", label: "Institusi & Komunitas Dilayani" },
    { value: "2", label: "Keanggotaan Resmi (ASITA & IATA)" },
    { value: "10.000+", label: "Peserta Program Per Tahun" },
]

const portfolios = [
    {
        icon: FaBriefcase,
        title: "Institutional Travel",
        subtitle: "B2B  Perjalanan Dinas & Akademik",
        desc: "Layanan perjalanan dinas terkelola untuk institusi, lembaga penelitian, dan unit kerja UGM maupun korporat. Didukung negosiasi profesional, pengurusan dokumen, dan pelaporan yang rapi.",
        items: ["Perjalanan Dinas Terpadu", "Konferensi & Seminar", "Kunjungan Akademik", "MICE Arranger"],
        color: "#1B2B5E",
        accent: "#2563EB",
    },
    {
        icon: FaGraduationCap,
        title: "Education & Exposure Programs",
        subtitle: "Wisata Edukasi Berbasis UGM",
        desc: "Program perjalanan edukatif berkonsep transformative exposure experience  study tour pelajar SMA, program orientasi kampus, dan kunjungan institusi ke ekosistem UGM.",
        items: ["Study Tour Pelajar SMA", "Program Orientasi UGM", "Wisata Pendidikan", "Educational Exchange"],
        color: "#C8102E",
        accent: "#E5172F",
    },
    {
        icon: FaCompass,
        title: "Community & Leisure",
        subtitle: "B2C  Paket Wisata & Komunitas",
        desc: "Paket perjalanan untuk komunitas, alumni, dan individu. Dari wisata lokal Yogyakarta hingga destinasi internasional  semuanya terpaket lengkap dengan itinerary, dokumentasi, dan skema pembayaran fleksibel.",
        items: ["Paket Wisata Domestik & Internasional", "Trip Komunitas (Runners, Alumni)", "Umroh & Haji Plus", "Transportasi & Hotel"],
        color: "#1B2B5E",
        accent: "#2563EB",
    },
]

const services = [
    { icon: FaPlane, label: "Tiket Pesawat\nDomestik & Internasional" },
    { icon: FaTrain, label: "Tiket Kereta Api" },
    { icon: FaHotel, label: "Reservasi Hotel &\nVoucher Akomodasi" },
    { icon: FaBus, label: "Transportasi &\nRental Kendaraan" },
    { icon: FaUsers, label: "MICE Arranger" },
    { icon: FaMountain, label: "Wisata Gerobak Sapi\n& Local Experience" },
    { icon: FaGlobe, label: "Paket Tour\nMancanegara" },
    { icon: FaHandshake, label: "Umroh &\nPerjalanan Religi" },
]

const whyUs = [
    {
        icon: FaUniversity,
        title: "Akses Resmi Ekosistem UGM",
        desc: "Satu-satunya biro perjalanan dengan akses institusional resmi ke jaringan UGM  civitas akademika, lembaga penelitian, dan komunitas kampus. Keunggulan yang tidak bisa direplikasi kompetitor.",
    },
    {
        icon: FaAward,
        title: "Anggota ASITA & IATA",
        desc: "Terdaftar resmi di ASITA (Asosiasi Tour & Travel Indonesia) dan IATA (International Air Transport Association)  jaminan profesionalisme dan standar layanan internasional.",
    },
    {
        icon: FaStar,
        title: "Layanan Personal & Kustomisasi",
        desc: "Tim Customer Service kami menangani setiap kebutuhan secara personal  dari negosiasi, kustomisasi itinerary, hingga pendampingan selama perjalanan.",
    },
    {
        icon: MdGroups,
        title: "Berpengalaman Komunitas Besar",
        desc: "Memiliki rekam jejak dalam mengelola perjalanan komunitas skala besar  mulai dari pelajar SMA, komunitas runners, hingga rombongan alumni lintas daerah.",
    },
]

const milestones = [
    { year: "2002", event: "Rintisan usaha kepariwisataan dimulai di lingkungan kampus UGM" },
    { year: "2008", event: "PT Gama Wisata resmi berdiri berdasarkan akta notaris" },
    { year: "2011", event: "Pengembangan franchise biro ticketing & perjalanan wisata" },
    { year: "2015+", event: "Bergabung sebagai anggota resmi ASITA & IATA" },
    { year: "Kini", event: "Transformasi menuju Umbrella Travel & Experience Brand" },
]

const offices = [
    {
        name: "Kantor Utama",
        address: "Lobby UC Hotel UGM, Jl. Pancasila No. 2, Bulaksumur, Sleman, DIY 55281",
        phone: "+62 274 555 178",
    },
    {
        name: "Kantor Cabang",
        address: "Ruko UGM No. 1, Jl. Agro Selokan Mataram, Yogyakarta 55281",
        phone: "+62 274 553 934",
    },
]


export default function LandingPage() {
    return (
        <div className="font-sans text-gray-800 overflow-x-hidden" style={{ fontFamily: "'Segoe UI', 'Helvetica Neue', sans-serif" }}>

            {/* ── NAVBAR ── */}
            <motion.nav
                initial={{ y: -60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="fixed top-0 w-full z-50 bg-white shadow-md"
                style={{ borderBottom: "3px solid #C8102E" }}
            >
                <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ background: "#1B2B5E" }}>
                            GW
                        </div>
                        <div>
                            <div className="font-bold text-lg leading-none" style={{ color: "#1B2B5E" }}>
                                GAMA<span style={{ color: "#C8102E" }}>WISATA</span>
                            </div>
                            <div className="text-xs text-gray-500">Tour & Travel</div>
                        </div>
                    </div>
                    <div className="hidden md:flex gap-8 text-sm font-medium">
                        {[{ name: "Tentang Kami", href: "tentang" }, { name: "Layanan", href: "layanan" }, { name: "Portofolio", href: "portofolio" }, { name: "Rekam Jejak", href: "rekam-jejak" }, { name: "Kontak", href: "kontak" }].map((item, idx) => (
                            <a key={idx} href={`#${item.href}`} className="transition-colors hover:text-red-600 text-gray-600">
                                {item.name}
                            </a>
                        ))}
                    </div>
                    <a
                        href="https://wa.me/6274555178"
                        className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white transition-transform hover:scale-105"
                        style={{ background: "#C8102E" }}
                    >
                        <FaWhatsapp /> Hubungi Kami
                    </a>
                </div>
            </motion.nav>

            {/* ── HERO ── */}
            <section
                className="relative min-h-screen flex items-center pt-20"
                style={{ background: "linear-gradient(135deg, #0f1e45 0%, #1B2B5E 50%, #1e3a8a 100%)" }}
            >
                {/* decorative circles */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-10" style={{ background: "#C8102E" }} />
                    <div className="absolute bottom-10 -left-20 w-72 h-72 rounded-full opacity-10" style={{ background: "#2563EB" }} />
                    <div className="absolute top-1/2 left-1/2 w-150 h-150 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white opacity-5" />
                </div>

                <div className="relative max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
                    <Section>
                        <AnimItem>
                            <span className="inline-block px-4 py-1 rounded-full text-xs font-semibold tracking-widest text-white mb-6" style={{ background: "#C8102E" }}>
                                UNIT USAHA PT GAMA MULTI USAHA MANDIRI  UGM
                            </span>
                        </AnimItem>
                        <AnimItem>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
                                Perjalanan yang<br />
                                <span style={{ color: "#E5172F" }}>Mengubah</span>{" "}
                                Perspektif
                            </h1>
                        </AnimItem>
                        <AnimItem>
                            <p className="mt-6 text-lg text-blue-100 leading-relaxed max-w-xl">
                                Gamawisata adalah brand travel & experience yang berakar dari ekosistem Universitas Gadjah Mada.
                                Lebih dari sekadar biro perjalanan  kami menghadirkan <strong className="text-white">transformative exposure experience</strong> untuk institusi, komunitas, dan individu.
                            </p>
                        </AnimItem>
                        <AnimItem className="mt-8 flex flex-wrap gap-4">
                            <a
                                href="#portofolio"
                                className="px-6 py-3 rounded-full font-semibold text-white transition-transform hover:scale-105 inline-flex items-center gap-2"
                                style={{ background: "#C8102E" }}
                            >
                                Lihat Layanan Kami <FaChevronRight />
                            </a>
                            <a
                                href="#kontak"
                                className="px-6 py-3 rounded-full font-semibold border-2 border-white text-white hover:bg-white hover:text-blue-900 transition-all inline-flex items-center gap-2"
                            >
                                Konsultasi Gratis <FaPhoneAlt />
                            </a>
                        </AnimItem>
                        <AnimItem className="mt-8 flex items-center gap-4 text-blue-200 text-sm">
                            <FaCheckCircle className="text-green-400" />
                            <span>Anggota Resmi ASITA & IATA</span>
                            <span className="text-blue-400">•</span>
                            <FaCheckCircle className="text-green-400" />
                            <span>Berpengalaman Sejak 2002</span>
                        </AnimItem>
                    </Section>

                    {/* hero image / stats card */}
                    <Section className="flex flex-col gap-4">
                        <AnimItem>
                            <div className="rounded-2xl overflow-hidden shadow-2xl bg-gray-300 h-64 w-full relative">
                                <img
                                    src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80"
                                    alt="Perjalanan wisata Gamawisata"
                                    className="w-full h-full object-cover opacity-90"
                                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none" }}
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-blue-900/60 to-transparent" />
                                <div className="absolute bottom-4 left-4 text-white font-semibold text-sm">
                                    #YourTripIsGoingWell
                                </div>
                            </div>
                        </AnimItem>
                        <AnimItem>
                            <div className="grid grid-cols-2 gap-4">
                                {stats.map((s) => (
                                    <div
                                        key={s.label}
                                        className="rounded-xl p-4 text-center"
                                        style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)" }}
                                    >
                                        <div className="text-2xl font-extrabold text-white">{s.value}</div>
                                        <div className="text-xs text-blue-200 mt-1">{s.label}</div>
                                    </div>
                                ))}
                            </div>
                        </AnimItem>
                    </Section>
                </div>
            </section>

            {/* ── TENTANG KAMI ── */}
            <section id="tentang" className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <Section className="grid md:grid-cols-2 gap-16 items-center">
                        <AnimItem>
                            <div className="relative">
                                <div className="rounded-2xl overflow-hidden bg-gray-300 h-80 shadow-xl">
                                    <img
                                        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
                                        alt="UGM Yogyakarta kampus"
                                        className="w-full h-full object-cover"
                                        onError={(e) => { (e.target as HTMLImageElement).style.display = "none" }}
                                    />
                                </div>
                                {/* floating badge */}
                                <div
                                    className="absolute -bottom-6 -right-6 rounded-2xl p-4 text-white shadow-xl"
                                    style={{ background: "#1B2B5E" }}
                                >
                                    <div className="text-2xl font-bold">20+</div>
                                    <div className="text-xs text-blue-200">Tahun Melayani</div>
                                </div>
                            </div>
                        </AnimItem>
                        <AnimItem>
                            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#C8102E" }}>
                                Tentang Kami
                            </span>
                            <h2 className="text-3xl md:text-4xl font-extrabold mt-3 mb-6" style={{ color: "#1B2B5E" }}>
                                Lahir dari Kampus,<br />Tumbuh Bersama Komunitas
                            </h2>
                            <p className="text-gray-600 leading-relaxed mb-4">
                                Gamawisata adalah unit usaha resmi di bawah holding company <strong>PT Gama Multi Usaha Mandiri</strong> milik Universitas Gadjah Mada. Rintisan usaha kepariwisataan kami dimulai sejak tahun 2002, menjadikan kami salah satu biro perjalanan paling berpengalaman di ekosistem kampus Indonesia.
                            </p>
                            <p className="text-gray-600 leading-relaxed mb-6">
                                Lebih dari dua dekade, kami telah melayani perjalanan dinas institusi, program edukasi, hingga wisata komunitas  dengan pendekatan personal yang tidak bisa ditawarkan platform travel biasa. Kepercayaan UGM adalah fondasi kami; pelayanan prima adalah standar kami.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                {["ASITA Member", "IATA Member", "UGM Official Partner", "Sejak 2002"].map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                                        style={{ background: "#1B2B5E" }}
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </AnimItem>
                    </Section>
                </div>
            </section>

            {/* ── VISI MISI ── */}
            <section
                className="py-20"
                style={{ background: "linear-gradient(135deg, #1B2B5E, #0f1e45)" }}
            >
                <div className="max-w-7xl mx-auto px-6">
                    <Section>
                        <AnimItem className="text-center mb-14">
                            <span className="text-xs font-bold tracking-widest uppercase text-red-400">Arah Kami</span>
                            <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-2">Visi & Misi</h2>
                        </AnimItem>
                        <div className="grid md:grid-cols-2 gap-8">
                            <AnimItem>
                                <div className="rounded-2xl p-8 h-full" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)" }}>
                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: "#C8102E" }}>
                                        <MdFlightTakeoff className="text-white text-xl" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3">Visi</h3>
                                    <p className="text-blue-100 leading-relaxed">
                                        Menjadi <strong className="text-white">umbrella travel & experience brand</strong> terkemuka yang menghadirkan pengalaman perjalanan transformatif  dengan kekuatan institusional UGM sebagai fondasi kepercayaan jangka panjang.
                                    </p>
                                </div>
                            </AnimItem>
                            <AnimItem>
                                <div className="rounded-2xl p-8 h-full" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)" }}>
                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: "#2563EB" }}>
                                        <FaHandshake className="text-white text-xl" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3">Misi</h3>
                                    <ul className="text-blue-100 space-y-2">
                                        {[
                                            "Menyediakan layanan perjalanan terkelola untuk institusi & korporat",
                                            "Mengembangkan program education & experience berbasis akses UGM",
                                            "Melayani komunitas dan individu dengan paket yang terstruktur dan personal",
                                            "Membangun portofolio layanan yang skalabel tanpa kehilangan sentuhan personal",
                                        ].map((m) => (
                                            <li key={m} className="flex gap-2">
                                                <FaCheckCircle className="text-green-400 mt-1 shrink-0" />
                                                <span>{m}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </AnimItem>
                        </div>
                    </Section>
                </div>
            </section>

            {/* ── PORTOFOLIO LAYANAN ── */}
            <section id="portofolio" className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6">
                    <Section>
                        <AnimItem className="text-center mb-14">
                            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#C8102E" }}>Portofolio Layanan</span>
                            <h2 className="text-3xl md:text-4xl font-extrabold mt-2" style={{ color: "#1B2B5E" }}>
                                Satu Brand, Tiga Lini Layanan
                            </h2>
                            <p className="mt-3 text-gray-500 max-w-2xl mx-auto">
                                Gamawisata hadir dengan struktur portofolio yang jelas  melayani institusi, program edukasi, hingga komunitas dalam satu atap terpercaya.
                            </p>
                        </AnimItem>
                        <div className="grid md:grid-cols-3 gap-8">
                            {portfolios.map((p) => (
                                <AnimItem key={p.title}>
                                    <div className="rounded-2xl overflow-hidden shadow-lg bg-white hover:shadow-2xl transition-shadow h-full flex flex-col">
                                        <div className="h-3" style={{ background: p.color }} />
                                        <div className="p-7 flex flex-col h-full">
                                            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: p.color }}>
                                                <p.icon className="text-white text-xl" />
                                            </div>
                                            <span className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: p.accent }}>
                                                {p.subtitle}
                                            </span>
                                            <h3 className="text-xl font-bold mb-3" style={{ color: "#1B2B5E" }}>{p.title}</h3>
                                            <p className="text-gray-500 text-sm leading-relaxed mb-5">{p.desc}</p>
                                            <ul className="mt-auto space-y-2">
                                                {p.items.map((item) => (
                                                    <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                                                        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: p.accent }} />
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </AnimItem>
                            ))}
                        </div>
                    </Section>
                </div>
            </section>

            {/* ── LAYANAN DETAIL ── */}
            <section id="layanan" className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <Section>
                        <AnimItem className="text-center mb-14">
                            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#C8102E" }}>Yang Kami Sediakan</span>
                            <h2 className="text-3xl md:text-4xl font-extrabold mt-2" style={{ color: "#1B2B5E" }}>
                                Layanan Lengkap Kami
                            </h2>
                        </AnimItem>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                            {services.map((s) => (
                                <AnimItem key={s.label}>
                                    <div
                                        className="rounded-2xl p-5 text-center hover:shadow-lg transition-all group cursor-pointer"
                                        style={{ border: "2px solid #E9ECEF" }}
                                    >
                                        <div
                                            className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-3 transition-colors group-hover:scale-110"
                                            style={{ background: "#EEF2FF" }}
                                        >
                                            <s.icon className="text-2xl" style={{ color: "#1B2B5E" }} />
                                        </div>
                                        <p className="text-sm font-semibold text-gray-700 whitespace-pre-line leading-snug">{s.label}</p>
                                    </div>
                                </AnimItem>
                            ))}
                        </div>
                    </Section>
                </div>
            </section>

            {/* ── KENAPA GAMAWISATA ── */}
            <section
                className="py-24"
                style={{ background: "#F8F9FF" }}
            >
                <div className="max-w-7xl mx-auto px-6">
                    <Section>
                        <AnimItem className="text-center mb-14">
                            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#C8102E" }}>Keunggulan Kami</span>
                            <h2 className="text-3xl md:text-4xl font-extrabold mt-2" style={{ color: "#1B2B5E" }}>
                                Mengapa Memilih Gamawisata?
                            </h2>
                        </AnimItem>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
                            {whyUs.map((w) => (
                                <AnimItem key={w.title}>
                                    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow h-full">
                                        <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: "linear-gradient(135deg,#1B2B5E,#2563EB)" }}>
                                            <w.icon className="text-white text-xl" />
                                        </div>
                                        <h3 className="font-bold text-base mb-2" style={{ color: "#1B2B5E" }}>{w.title}</h3>
                                        <p className="text-gray-500 text-sm leading-relaxed">{w.desc}</p>
                                    </div>
                                </AnimItem>
                            ))}
                        </div>
                    </Section>
                </div>
            </section>

            {/* ── REKAM JEJAK / TIMELINE ── */}
            <section id="rekam-jejak" className="py-24 bg-white">
                <div className="max-w-4xl mx-auto px-6">
                    <Section>
                        <AnimItem className="text-center mb-14">
                            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#C8102E" }}>Perjalanan Kami</span>
                            <h2 className="text-3xl md:text-4xl font-extrabold mt-2" style={{ color: "#1B2B5E" }}>
                                Rekam Jejak Gamawisata
                            </h2>
                        </AnimItem>
                        <div className="relative">
                            <div className="absolute left-8 top-0 bottom-0 w-0.5" style={{ background: "#E9ECEF" }} />
                            <div className="space-y-8">
                                {milestones.map((m, i) => (
                                    <AnimItem key={m.year}>
                                        <div className="flex gap-6 items-start">
                                            <div
                                                className="w-16 h-16 rounded-full flex items-center justify-center shrink-0 font-bold text-sm text-white z-10 relative shadow-md"
                                                style={{ background: i === milestones.length - 1 ? "#C8102E" : "#1B2B5E" }}
                                            >
                                                {m.year}
                                            </div>
                                            <div
                                                className="flex-1 rounded-xl p-5 mt-2"
                                                style={{ background: "#F8F9FF", border: "1px solid #E9ECEF" }}
                                            >
                                                <p className="text-gray-700">{m.event}</p>
                                            </div>
                                        </div>
                                    </AnimItem>
                                ))}
                            </div>
                        </div>
                    </Section>
                </div>
            </section>

            {/* ── TESTIMONIAL / TRUST SECTION ── */}
            <section
                className="py-20"
                style={{ background: "linear-gradient(135deg,#C8102E,#9B0D24)" }}
            >
                <div className="max-w-7xl mx-auto px-6">
                    <Section>
                        <AnimItem className="text-center">
                            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
                                Dipercaya oleh Institusi & Komunitas Terkemuka
                            </h2>
                            <p className="mt-4 text-red-100 max-w-2xl mx-auto">
                                Dari unit kerja UGM, lembaga perbankan, pelajar SMA, hingga komunitas runners  Gamawisata hadir sebagai mitra perjalanan yang dapat diandalkan.
                            </p>
                        </AnimItem>
                        <AnimItem className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { icon: FaUniversity, label: "Unit Kerja & Fakultas UGM" },
                                { icon: FaBriefcase, label: "Lembaga Perbankan & Korporat" },
                                { icon: FaGraduationCap, label: "Sekolah Menengah Atas" },
                                { icon: FaUsers, label: "Komunitas & Organisasi" },
                            ].map((t) => (
                                <div
                                    key={t.label}
                                    className="rounded-xl p-5 text-center"
                                    style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)" }}
                                >
                                    <t.icon className="text-3xl text-white mx-auto mb-3" />
                                    <p className="text-white text-sm font-medium">{t.label}</p>
                                </div>
                            ))}
                        </AnimItem>
                    </Section>
                </div>
            </section>

            {/* ── PROSES KERJA ── */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-5xl mx-auto px-6">
                    <Section>
                        <AnimItem className="text-center mb-14">
                            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#C8102E" }}>Cara Kerja Kami</span>
                            <h2 className="text-3xl md:text-4xl font-extrabold mt-2" style={{ color: "#1B2B5E" }}>
                                Proses Mudah, Perjalanan Nyaman
                            </h2>
                        </AnimItem>
                        <div className="grid sm:grid-cols-4 gap-6 text-center">
                            {[
                                { step: "01", title: "Konsultasi", desc: "Hubungi tim CS kami via WhatsApp, telepon, atau langsung ke kantor. Ceritakan kebutuhan perjalanan Anda." },
                                { step: "02", title: "Perencanaan", desc: "Kami menyusun itinerary, anggaran, dan detail logistik sesuai kebutuhan spesifik Anda." },
                                { step: "03", title: "Konfirmasi", desc: "Review proposal, konfirmasi detail, dan selesaikan pembayaran dengan skema yang fleksibel." },
                                { step: "04", title: "Perjalanan", desc: "Nikmati perjalanan Anda. Tim kami siap mendampingi selama program berlangsung." },
                            ].map((p, i) => (
                                <AnimItem key={p.step}>
                                    <div className="relative">
                                        {i < 3 && (
                                            <div className="hidden sm:block absolute top-6 left-full w-full h-0.5 z-0" style={{ background: "#E9ECEF" }} />
                                        )}
                                        <div
                                            className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold mx-auto mb-4 relative z-10"
                                            style={{ background: "#1B2B5E" }}
                                        >
                                            {p.step}
                                        </div>
                                        <h3 className="font-bold mb-2" style={{ color: "#1B2B5E" }}>{p.title}</h3>
                                        <p className="text-gray-500 text-sm">{p.desc}</p>
                                    </div>
                                </AnimItem>
                            ))}
                        </div>
                    </Section>
                </div>
            </section>

            {/* ── KONTAK ── */}
            <section id="kontak" className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <Section>
                        <AnimItem className="text-center mb-14">
                            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#C8102E" }}>Hubungi Kami</span>
                            <h2 className="text-3xl md:text-4xl font-extrabold mt-2" style={{ color: "#1B2B5E" }}>
                                Siap Merencanakan Perjalanan Anda?
                            </h2>
                            <p className="mt-3 text-gray-500">
                                Tim kami siap melayani konsultasi gratis  baik untuk perjalanan dinas, program edukasi, maupun wisata komunitas.
                            </p>
                        </AnimItem>
                        <div className="grid md:grid-cols-2 gap-10">
                            {/* info kontak */}
                            <AnimItem className="space-y-6">
                                {offices.map((o) => (
                                    <div
                                        key={o.name}
                                        className="rounded-2xl p-6"
                                        style={{ border: "2px solid #E9ECEF" }}
                                    >
                                        <h3 className="font-bold mb-2" style={{ color: "#1B2B5E" }}>{o.name}</h3>
                                        <div className="flex gap-2 text-gray-500 text-sm mb-1">
                                            <MdLocationOn className="mt-0.5 shrink-0" style={{ color: "#C8102E" }} />
                                            <span>{o.address}</span>
                                        </div>
                                        <div className="flex gap-2 text-gray-500 text-sm">
                                            <FaPhoneAlt className="mt-0.5 shrink-0" style={{ color: "#C8102E" }} />
                                            <span>{o.phone}</span>
                                        </div>
                                    </div>
                                ))}
                                <div className="flex gap-4">
                                    {[
                                        { icon: FaWhatsapp, label: "WhatsApp", href: "https://wa.me/6274555178" },
                                        { icon: FaInstagram, label: "Instagram", href: "https://instagram.com/gama_wisata" },
                                        { icon: FaEnvelope, label: "Email", href: "mailto:info@gamawisata.com" },
                                    ].map((s) => (
                                        <a
                                            key={s.label}
                                            href={s.href}
                                            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white transition-transform hover:scale-105"
                                            style={{ background: "#1B2B5E" }}
                                        >
                                            <s.icon /> {s.label}
                                        </a>
                                    ))}
                                </div>
                            </AnimItem>

                            {/* CTA card */}
                            <AnimItem>
                                <div
                                    className="rounded-2xl p-8 h-full flex flex-col justify-between text-white"
                                    style={{ background: "linear-gradient(135deg,#1B2B5E,#0f1e45)" }}
                                >
                                    <div>
                                        <h3 className="text-2xl font-bold mb-4">Konsultasikan Kebutuhan Perjalanan Anda</h3>
                                        <p className="text-blue-200 mb-6">
                                            Apakah Anda mewakili institusi yang membutuhkan pengelolaan perjalanan dinas, atau komunitas yang ingin program wisata yang berkesan? Kami siap membantu.
                                        </p>
                                        <ul className="space-y-2 mb-8">
                                            {[
                                                "Konsultasi tanpa biaya tambahan",
                                                "Proposal siap dalam 1×24 jam",
                                                "Skema pembayaran fleksibel",
                                                "Pendampingan selama perjalanan",
                                            ].map((item) => (
                                                <li key={item} className="flex gap-2 items-center text-sm text-blue-100">
                                                    <FaCheckCircle className="text-green-400 shrink-0" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <a
                                        href="https://wa.me/6274555178"
                                        className="w-full py-4 rounded-xl font-bold text-center text-white flex items-center justify-center gap-2 transition-transform hover:scale-105"
                                        style={{ background: "#C8102E" }}
                                    >
                                        <FaWhatsapp className="text-xl" />
                                        Hubungi via WhatsApp Sekarang
                                    </a>
                                </div>
                            </AnimItem>
                        </div>
                    </Section>
                </div>
            </section>

            {/* ── FOOTER ── */}
            <footer style={{ background: "#0f1e45" }} className="text-white py-12">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-4 gap-8 mb-10">
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm" style={{ background: "#C8102E" }}>
                                    GW
                                </div>
                                <div>
                                    <div className="font-bold">GAMA<span style={{ color: "#E5172F" }}>WISATA</span></div>
                                    <div className="text-xs text-blue-300">Tour & Travel</div>
                                </div>
                            </div>
                            <p className="text-blue-300 text-sm leading-relaxed">
                                Unit usaha resmi PT Gama Multi Usaha Mandiri  UGM. Berpengalaman sejak 2002 dalam menghadirkan perjalanan yang bermakna.
                            </p>
                            <p className="text-blue-400 text-xs mt-3 italic">#YourTripIsGoingWell</p>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Layanan</h4>
                            <ul className="space-y-2 text-blue-300 text-sm">
                                {["Perjalanan Dinas", "Study Tour & Edukasi", "Paket Wisata", "MICE Arranger", "Umroh & Religi"].map((item) => (
                                    <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Perusahaan</h4>
                            <ul className="space-y-2 text-blue-300 text-sm">
                                {["Tentang Kami", "Rekam Jejak", "Mengapa Kami", "Proses Kerja", "Kontak"].map((item) => (
                                    <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Kontak</h4>
                            <div className="space-y-3 text-blue-300 text-sm">
                                <div className="flex gap-2"><FaPhoneAlt className="mt-0.5 shrink-0 text-red-400" /><span>+62 274 555 178</span></div>
                                <div className="flex gap-2"><FaEnvelope className="mt-0.5 shrink-0 text-red-400" /><span>info@gamawisata.com</span></div>
                                <div className="flex gap-2"><MdLocationOn className="mt-0.5 shrink-0 text-red-400" /><span>Lobby UC Hotel UGM, Yogyakarta</span></div>
                            </div>
                            <div className="flex gap-3 mt-4">
                                <a href="https://instagram.com/gama_wisata" className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:bg-red-600" style={{ background: "rgba(255,255,255,0.1)" }}>
                                    <FaInstagram />
                                </a>
                                <a href="https://facebook.com/gamawisatajogja" className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:bg-red-600" style={{ background: "rgba(255,255,255,0.1)" }}>
                                    <FaFacebook />
                                </a>
                                <a href="https://wa.me/6274555178" className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:bg-red-600" style={{ background: "rgba(255,255,255,0.1)" }}>
                                    <FaWhatsapp />
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-blue-400 text-xs">
                        <span>© 2025 PT Gama Wisata  Unit Usaha PT Gama Multi Usaha Mandiri (UGM)</span>
                        <span>Anggota Resmi ASITA & IATA</span>
                    </div>
                </div>
            </footer>

        </div>
    )
}
