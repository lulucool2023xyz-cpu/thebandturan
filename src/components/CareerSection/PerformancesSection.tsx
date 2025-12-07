import { motion, AnimatePresence } from "framer-motion";
import { Calendar, MapPin, Users, Zap, X, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useState, useEffect } from "react";

interface EventPhoto {
    src: string;
    alt: string;
}

interface Performance {
    id: number;
    name: string;
    venue: string;
    date: string;
    year: string;
    description: string;
    photos: EventPhoto[];
    highlight: boolean;
}

const performances: Performance[] = [
    {
        id: 1,
        name: "MORPHO FEST VOL.1",
        venue: "SMA Mathlaul Anwar",
        date: "19 Desember 2023",
        year: "2023",
        description: "Untuk pertama kalinya, Bandturan mendapat kesempatan tampil di SMA Mathlaul Anwar pada tanggal 19 Desember 2023 di acara Morpho Fest. Momen ini menjadi langkah awal yang berarti dalam perjalanan kami, karena sambutan hangat serta antusiasme para siswa benar-benar memberikan energi baru bagi Bandturan.",
        photos: [
            { src: "/Event/1. MORPHO FEST VOL.1/IMG_9951.JPG", alt: "Morpho Fest 1" },
            { src: "/Event/1. MORPHO FEST VOL.1/IMG_9975.JPG", alt: "Morpho Fest 2" },
            { src: "/Event/1. MORPHO FEST VOL.1/IMG_9977.JPG", alt: "Morpho Fest 3" },
            { src: "/Event/1. MORPHO FEST VOL.1/IMG_9984.JPG", alt: "Morpho Fest 4" },
            { src: "/Event/1. MORPHO FEST VOL.1/IMG_9997.JPG", alt: "Morpho Fest 5" },
        ],
        highlight: true
    },
    {
        id: 2,
        name: "Artefax SMAN 22 Bandung",
        venue: "SMAN 22 Bandung",
        date: "22 Desember 2023",
        year: "2023",
        description: "Tiga hari setelah penampilan kami di SMA Mathlaul Anwar, Bandturan kembali mendapatkan kesempatan istimewa untuk hadir di acara Artefax SMAN 22 Bandung. Suasana yang penuh kreativitas dan energi khas anak muda membuat pengalaman ini semakin berkesan.",
        photos: [
            { src: "/Event/2. Artefax SMAN 22 Bandung/DSC02856.JPG", alt: "Artefax 1" },
            { src: "/Event/2. Artefax SMAN 22 Bandung/DSC02878.JPG", alt: "Artefax 2" },
            { src: "/Event/2. Artefax SMAN 22 Bandung/DSC02899.JPG", alt: "Artefax 3" },
            { src: "/Event/2. Artefax SMAN 22 Bandung/DSC02995.JPG", alt: "Artefax 4" },
            { src: "/Event/2. Artefax SMAN 22 Bandung/IMG_0081.JPG", alt: "Artefax 5" },
            { src: "/Event/2. Artefax SMAN 22 Bandung/IMG_0086.JPG", alt: "Artefax 6" },
        ],
        highlight: false
    },
    {
        id: 3,
        name: "BRO DO FEST",
        venue: "Bandung",
        date: "27 April 2024",
        year: "2024",
        description: "Bandturan berlayar ke panggung BRO DO FEST yang mengusung tema bajak laut penuh imajinasi dan energi liar khas anak muda Bandung. Suasana festival terasa seperti pelayaran besar - penuh sorak, tawa, dan semangat penonton yang siap \"menghantam ombak\" bersama musik kami.",
        photos: [
            { src: "/Event/3. BRO DO FEST/IMG_2210.JPG", alt: "Bro Do Fest 1" },
            { src: "/Event/3. BRO DO FEST/IMG_2268.JPG", alt: "Bro Do Fest 2" },
            { src: "/Event/3. BRO DO FEST/IMG_2279.JPG", alt: "Bro Do Fest 3" },
            { src: "/Event/3. BRO DO FEST/IMG_2300.JPG", alt: "Bro Do Fest 4" },
            { src: "/Event/3. BRO DO FEST/IMG_2305.JPG", alt: "Bro Do Fest 5" },
        ],
        highlight: true
    },
    {
        id: 4,
        name: "SEPANGGUNG ROMA SARI GANDUM",
        venue: "SMA Margaasih",
        date: "8 Mei 2024",
        year: "2024",
        description: "Bandturan kembali mendapat kesempatan untuk tampil di acara Sepanggung Roma Sari Gandum yang diselenggarakan di SMA Margaasih. Suasana sekolah yang penuh semangat, dibalut kreativitas khas anak muda, membuat panggung terasa hidup sejak awal kami melangkah.",
        photos: [
            { src: "/Event/4. SEPANGGUNG ROMA SARI GANDUM MARGAASIH/IMG-20240508-WA0064.jpg", alt: "Sepanggung 1" },
            { src: "/Event/4. SEPANGGUNG ROMA SARI GANDUM MARGAASIH/IMG_1067.JPG", alt: "Sepanggung 2" },
            { src: "/Event/4. SEPANGGUNG ROMA SARI GANDUM MARGAASIH/IMG_1076.JPG", alt: "Sepanggung 3" },
            { src: "/Event/4. SEPANGGUNG ROMA SARI GANDUM MARGAASIH/IMG_1084.JPG", alt: "Sepanggung 4" },
            { src: "/Event/4. SEPANGGUNG ROMA SARI GANDUM MARGAASIH/IMG_1088.JPG", alt: "Sepanggung 5" },
        ],
        highlight: false
    },
    {
        id: 5,
        name: "PSYCHOFEST UNISBA",
        venue: "Universitas Islam Bandung",
        date: "9 Juli 2024",
        year: "2024",
        description: "Bandturan mendapat kesempatan untuk tampil di Psychofest UNISBA, sebuah acara yang dipenuhi semangat kreatif dan antusiasme mahasiswa. Suasana kampus yang dinamis, ditambah energi luar biasa dari para penonton, membuat setiap lagu yang kami bawakan terasa semakin hidup.",
        photos: [
            { src: "/Event/5. PSYCHOFEST UNISBA/IMG_3174.JPG", alt: "Psychofest 1" },
            { src: "/Event/5. PSYCHOFEST UNISBA/IMG_3178.JPG", alt: "Psychofest 2" },
            { src: "/Event/5. PSYCHOFEST UNISBA/IMG_3195.JPG", alt: "Psychofest 3" },
            { src: "/Event/5. PSYCHOFEST UNISBA/IMG_3204.JPG", alt: "Psychofest 4" },
        ],
        highlight: true
    }
];

// Image Gallery Modal Component
const ImageGalleryModal = ({
    event,
    isOpen,
    onClose
}: {
    event: Performance | null;
    isOpen: boolean;
    onClose: () => void;
}) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Reset index when event changes
    useEffect(() => {
        setCurrentIndex(0);
    }, [event?.id]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    // Early return if no event or not open
    if (!event || !isOpen || !event.photos || event.photos.length === 0) return null;

    const currentPhoto = event.photos[currentIndex];
    if (!currentPhoto) return null;

    const nextImage = () => {
        setCurrentIndex((prev) => (prev + 1) % event.photos.length);
    };

    const prevImage = () => {
        setCurrentIndex((prev) => (prev - 1 + event.photos.length) % event.photos.length);
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
                onClick={onClose}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-50 w-12 h-12 rounded-full bg-white/10 
          flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                >
                    <X size={24} />
                </button>

                {/* Event Title */}
                <div className="absolute top-4 left-4 z-50">
                    <h3 className="text-white text-xl font-bold" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                        {event.name}
                    </h3>
                    <p className="text-white/70 text-sm">{event.date}</p>
                </div>

                {/* Main Image */}
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="relative max-w-5xl max-h-[80vh] w-full flex items-center justify-center"
                    onClick={(e) => e.stopPropagation()}
                >
                    <img
                        src={currentPhoto.src}
                        alt={currentPhoto.alt}
                        className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
                        loading="eager"
                        onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                        }}
                    />
                </motion.div>

                {/* Navigation Arrows */}
                {event.photos.length > 1 && (
                    <>
                        <button
                            onClick={(e) => { e.stopPropagation(); prevImage(); }}
                            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full 
              bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); nextImage(); }}
                            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full 
              bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                        >
                            <ChevronRight size={24} />
                        </button>
                    </>
                )}

                {/* Thumbnail Strip */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 overflow-x-auto max-w-full px-4">
                    {event.photos.map((photo, idx) => (
                        <button
                            key={idx}
                            onClick={(e) => { e.stopPropagation(); setCurrentIndex(idx); }}
                            className={`w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all
                ${idx === currentIndex ? 'border-red-500 scale-110' : 'border-transparent opacity-60 hover:opacity-100'}`}
                        >
                            <img src={photo.src} alt={photo.alt} className="w-full h-full object-cover" loading="lazy" />
                        </button>
                    ))}
                </div>

                {/* Counter */}
                <div className="absolute bottom-24 left-1/2 -translate-x-1/2 text-white/70 text-sm">
                    {currentIndex + 1} / {event.photos.length}
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export const PerformancesSection = () => {
    const [selectedEvent, setSelectedEvent] = useState<Performance | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openGallery = (event: Performance) => {
        setSelectedEvent(event);
        setIsModalOpen(true);
    };

    return (
        <>
            <motion.section
                id="performances"
                className="py-16 px-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                <div className="max-w-6xl mx-auto">
                    {/* Section Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2
                            className="text-4xl md:text-5xl font-bold mb-2"
                            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                        >
                            <span className="text-red-500">PENAMPILAN</span> KAMI
                        </h2>
                        <p className="text-muted-foreground text-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>
                            Jejak panggung The Bandturan di berbagai event
                        </p>
                        <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-orange-500 rounded-full mx-auto mt-4"></div>
                    </motion.div>

                    {/* Video Showcase */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <div className="grid md:grid-cols-2 gap-6">
                            {/* Performance Video */}
                            <div className="relative group rounded-2xl overflow-hidden">
                                <video
                                    src="https://storage.googleapis.com/thebandturan/BAHAN-BAHAN%20UNTUK%20WEB-20251207T063312Z-1-001/BAHAN-BAHAN%20UNTUK%20WEB/Lagu%20Pertama.mp4"
                                    className="w-full h-64 object-cover"
                                    controls
                                    preload="metadata"
                                    poster="https://storage.googleapis.com/thebandturan/BAHAN-BAHAN%20UNTUK%20WEB-20251207T063312Z-1-001/BAHAN-BAHAN%20UNTUK%20WEB/FOTO-FOTO/PERKENALAN%20APA%20ITU%20BANDTURAN/PERSONIL%20BAND.jpeg"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
                                <div className="absolute bottom-4 left-4 pointer-events-none">
                                    <p className="text-white font-bold" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                                        🎸 Live Performance
                                    </p>
                                </div>
                            </div>

                            {/* Personil Video */}
                            <div className="relative group rounded-2xl overflow-hidden">
                                <video
                                    src="https://storage.googleapis.com/thebandturan/BAHAN-BAHAN%20UNTUK%20WEB-20251207T063312Z-1-001/BAHAN-BAHAN%20UNTUK%20WEB/VIDEO%20PERSONIL.mp4"
                                    className="w-full h-64 object-cover"
                                    controls
                                    preload="metadata"
                                    poster="https://storage.googleapis.com/thebandturan/BAHAN-BAHAN%20UNTUK%20WEB-20251207T063312Z-1-001/BAHAN-BAHAN%20UNTUK%20WEB/FOTO-FOTO/PERKENALAN%20APA%20ITU%20BANDTURAN/PERSONIL%20BAND.jpeg"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
                                <div className="absolute bottom-4 left-4 pointer-events-none">
                                    <p className="text-white font-bold" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                                        👥 Meet The Band
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
                    >
                        {[
                            { icon: <Zap className="w-6 h-6" />, value: "5+", label: "Events" },
                            { icon: <Users className="w-6 h-6" />, value: "1000+", label: "Penonton" },
                            { icon: <Calendar className="w-6 h-6" />, value: "2022", label: "Debut" },
                            { icon: <MapPin className="w-6 h-6" />, value: "Bandung", label: "Base" }
                        ].map((stat, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.05, y: -5 }}
                                className="text-center p-5 bg-gradient-to-br from-card to-card/50 rounded-xl
                border border-border hover:border-red-500/30 transition-all duration-300 group"
                            >
                                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-red-600/10 flex items-center
                justify-center text-red-500 group-hover:bg-red-500 group-hover:text-white transition-colors">
                                    {stat.icon}
                                </div>
                                <p
                                    className="text-3xl font-bold text-foreground"
                                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                                >
                                    {stat.value}
                                </p>
                                <p className="text-sm text-muted-foreground" style={{ fontFamily: "'Poppins', sans-serif" }}>
                                    {stat.label}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Events Grid */}
                    <div className="space-y-8">
                        {performances.map((event, index) => (
                            <motion.div
                                key={event.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group"
                            >
                                <div className={`rounded-2xl overflow-hidden border transition-all duration-300 
                  ${event.highlight
                                        ? 'bg-gradient-to-br from-red-600/10 to-orange-500/10 border-red-500/30 hover:border-red-500/50'
                                        : 'bg-gradient-to-br from-card to-card/50 border-border hover:border-red-500/30'
                                    }`}>

                                    <div className="grid md:grid-cols-2 gap-6 p-6">
                                        {/* Left - Info */}
                                        <div className="space-y-4">
                                            <div className="flex items-center gap-3">
                                                {event.highlight && <Zap className="w-5 h-5 text-red-500" />}
                                                <span className={`px-3 py-1 text-xs font-bold rounded-full
                          ${event.highlight
                                                        ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white'
                                                        : 'bg-card border border-border text-muted-foreground'
                                                    }`}
                                                >
                                                    {event.year}
                                                </span>
                                            </div>

                                            <h3
                                                className="text-2xl md:text-3xl font-bold text-foreground"
                                                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                                            >
                                                {event.name}
                                            </h3>

                                            <p className="flex items-center gap-2 text-red-500 text-sm">
                                                <MapPin className="w-4 h-4" />
                                                {event.venue} • {event.date}
                                            </p>

                                            <p
                                                className="text-muted-foreground text-sm leading-relaxed"
                                                style={{ fontFamily: "'Poppins', sans-serif" }}
                                            >
                                                {event.description}
                                            </p>

                                            <motion.button
                                                onClick={() => openGallery(event)}
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white 
                        rounded-full text-sm font-semibold hover:bg-red-700 transition-colors"
                                                style={{ fontFamily: "'Poppins', sans-serif" }}
                                            >
                                                <Play className="w-4 h-4" />
                                                Lihat {event.photos.length} Foto
                                            </motion.button>
                                        </div>

                                        {/* Right - Photo Preview */}
                                        <div className="grid grid-cols-3 gap-2">
                                            {event.photos.slice(0, 3).map((photo, idx) => (
                                                <motion.div
                                                    key={idx}
                                                    whileHover={{ scale: 1.05 }}
                                                    onClick={() => openGallery(event)}
                                                    className="relative aspect-square rounded-lg overflow-hidden cursor-pointer group/photo"
                                                >
                                                    <img
                                                        src={photo.src}
                                                        alt={photo.alt}
                                                        className="w-full h-full object-cover group-hover/photo:scale-110 transition-transform duration-500"
                                                        loading="lazy"
                                                    />
                                                    {idx === 2 && event.photos.length > 3 && (
                                                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                                            <span className="text-white font-bold text-lg">+{event.photos.length - 3}</span>
                                                        </div>
                                                    )}
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Call to Action */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="text-center mt-16"
                    >
                        <div className="inline-block p-8 bg-gradient-to-r from-red-600/10 via-transparent to-orange-500/10
            rounded-2xl border border-red-500/20">
                            <h3
                                className="text-2xl md:text-3xl font-bold text-foreground mb-2"
                                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                            >
                                INGIN MENGUNDANG KAMI?
                            </h3>
                            <p className="text-muted-foreground mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
                                Kami siap menghidupkan acara Anda dengan musik Rock N Roll!
                            </p>
                            <motion.a
                                href="https://wa.me/6283136100886"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-600 to-red-700
                text-white font-semibold rounded-full shadow-lg hover:shadow-red-500/30 transition-all"
                                style={{ fontFamily: "'Poppins', sans-serif" }}
                            >
                                <Calendar className="w-5 h-5" />
                                Book The Bandturan
                            </motion.a>
                        </div>
                    </motion.div>
                </div>
            </motion.section>

            {/* Image Gallery Modal */}
            <ImageGalleryModal
                event={selectedEvent}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    );
};
