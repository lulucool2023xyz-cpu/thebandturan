import { motion } from "framer-motion";
import { Mic, Guitar, Music, Drum, ChevronDown } from "lucide-react";
import { useState } from "react";

interface Personil {
    name: string;
    role: string;
    image: string;
    description: string;
    icon: React.ReactNode;
}

const personilData: Personil[] = [
    {
        name: "GERI",
        role: "Vokal",
        image: "https://storage.googleapis.com/thebandturan/BAHAN-BAHAN%20UNTUK%20WEB-20251207T063312Z-1-001/BAHAN-BAHAN%20UNTUK%20WEB/FOTO-FOTO/PERKENALAN%20PERSONIL/1.%20Geri.jpeg",
        description: "Tampil dengan kekuatan vokal yang memukau dan gaya panggung yang lincah dan energik. Dia adalah jantung dari band kami. Dikenal dengan gaya vokalnya yang kuat untuk menghidupkan setiap lagu dan membakar semangat para penonton dengan penampilan yang mendalam. Dia adalah pusat dan jiwa dari setiap penampilan, membawa nuansa dan keberanian dalam setiap nada yang dinyanyikan.",
        icon: <Mic className="w-5 h-5" />
    },
    {
        name: "ABAY",
        role: "Gitar",
        image: "https://storage.googleapis.com/thebandturan/BAHAN-BAHAN%20UNTUK%20WEB-20251207T063312Z-1-001/BAHAN-BAHAN%20UNTUK%20WEB/FOTO-FOTO/PERKENALAN%20PERSONIL/2.%20Abay.jpeg",
        description: "Memainkan irama dengan kecemerlangan musikalnya, menyalurkan semangatnya melalui tali-tali gitar yang menciptakan harmoni yang menakjubkan. Dengan sentuhan magisnya, ia suka memberikan ide yang menarik terhadap musik juga menghidupkan setiap lagu dengan nuansa yang khas dan melodi yang menghanyutkan.",
        icon: <Guitar className="w-5 h-5" />
    },
    {
        name: "LUQMAN",
        role: "Gitar",
        image: "https://storage.googleapis.com/thebandturan/BAHAN-BAHAN%20UNTUK%20WEB-20251207T063312Z-1-001/BAHAN-BAHAN%20UNTUK%20WEB/FOTO-FOTO/PERKENALAN%20PERSONIL/3.%20Luqman.jpeg",
        description: "Salah satu personil yang cukup pendiam di setiap momen apapun, namun di sisi lain dia bisa menciptakan sebuah alunan berirama dan memperkaya harmoni nada. Tidak hanya memperkaya harmoni nada, dia juga menambah dimensi baru pada setiap penampilan dengan sentuhan yang ajaib bisa membuat nuansa yang apik dan dinamik.",
        icon: <Guitar className="w-5 h-5" />
    },
    {
        name: "FAZRI",
        role: "Bass",
        image: "https://storage.googleapis.com/thebandturan/BAHAN-BAHAN%20UNTUK%20WEB-20251207T063312Z-1-001/BAHAN-BAHAN%20UNTUK%20WEB/FOTO-FOTO/PERKENALAN%20PERSONIL/4.%20Aji.jpeg",
        description: "Mengisi di bagian Gitar Bass, salah satu peran penting dalam menciptakan ritme dan pondasi harmonis dalam musik. Dia sering bekerja sama dengan drummer untuk menjaga ketukan dan groove lagu, memberikan dasar yang kuat bagi instrumen melodi dan vokal, menambahkan variasi dan kreativitas melalui garis bass yang dinamis dan berirama.",
        icon: <Music className="w-5 h-5" />
    },
    {
        name: "GENTA",
        role: "Drum",
        image: "https://storage.cloud.google.com/thebandturan/BAHAN-BAHAN%20UNTUK%20WEB-20251207T063312Z-1-001/BAHAN-BAHAN%20UNTUK%20WEB/FOTO-FOTO/PERKENALAN%20PERSONIL/5.%20Genta.jpeg",
        description: "Seorang drummer yang selalu berhasil menghidupkan setiap panggung dengan ketukan yang energik dan ritme yang sempurna. Dengan gaya bermain yang dinamis dan kemampuan untuk memadukan berbagai genre musik, ia adalah jiwa dari band kami yang selalu memastikan setiap pertunjukan menjadi pengalaman yang tak terlupakan.",
        icon: <Drum className="w-5 h-5" />
    }
];

// Individual PersonilCard component with click toggle for mobile
const PersonilCard = ({ member, index }: { member: Personil; index: number }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div
            key={member.name}
            className="group relative animate-fadeIn"
            style={{ animationDelay: `${index * 100}ms` }}
        >
            {/* Card */}
            <div className="relative bg-gradient-to-b from-card to-card/80 rounded-2xl overflow-hidden 
            border border-border hover:border-red-500/50 transition-colors duration-300 shadow-lg">

                {/* Image Container */}
                <div className="relative h-72 overflow-hidden">
                    <img
                        src={member.image}
                        alt={`${member.name} - ${member.role}`}
                        className="w-full h-full object-cover object-top transition-transform duration-500"
                        loading="lazy"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>

                    {/* Role Badge */}
                    <div className="absolute top-4 left-4">
                        <span className="flex items-center gap-2 px-3 py-1 bg-red-600 text-white text-sm 
                        font-semibold rounded-full shadow-lg">
                            {member.icon}
                            {member.role}
                        </span>
                    </div>

                    {/* Name Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                        <h3
                            className="text-3xl font-bold text-white drop-shadow-lg"
                            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                        >
                            {member.name}
                        </h3>
                    </div>
                </div>

                {/* Description - Click to expand on mobile */}
                <div className="p-5">
                    <p
                        className={`text-sm text-muted-foreground leading-relaxed overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-96' : 'max-h-20'
                            }`}
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                        {member.description}
                    </p>
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="flex items-center gap-1 text-xs text-red-500 mt-2 hover:text-red-400 transition-colors cursor-pointer"
                    >
                        <span>{isExpanded ? 'Tutup' : 'Lihat Selengkapnya'}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export const PersonilSection = () => {
    return (
        <motion.section
            id="personil"
            className="space-y-12 py-16 px-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
        >
            {/* Section Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                viewport={{ once: true }}
                className="text-center"
            >
                <h2
                    className="text-4xl md:text-5xl font-bold mb-2"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                    <span className="text-red-500">PERSONIL</span> BAND
                </h2>
                <p className="text-muted-foreground text-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    Lima jiwa, satu musik, semangat Rock N Roll
                </p>
                <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-orange-500 rounded-full mx-auto mt-4"></div>
            </motion.div>

            {/* Personil Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {personilData.map((member, index) => (
                    <PersonilCard key={member.name} member={member} index={index} />
                ))}
            </div>

            {/* Band Quote */}
            <div className="text-center pt-8">
                <p
                    className="text-2xl text-muted-foreground italic"
                    style={{ fontFamily: "'Rock Salt', cursive" }}
                >
                    "Lima jiwa, satu tujuan"
                </p>
            </div>
        </motion.section>
    );
};
