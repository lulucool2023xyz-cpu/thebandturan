import { Badge } from "../lightswind/badge";
import { motion } from "framer-motion";
import { Instagram, Phone } from "lucide-react";

export const HeroSection = () => {
  return (
    <motion.div
      id="hero"
      className="text-foreground bg-transparent flex flex-col md:flex-row 
      items-center justify-center max-w-7xl mx-auto w-full py-12"
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: {
          delayChildren: 0.3,
          staggerChildren: 0.2,
        },
      }}
    >
      {/* Left Section - Band Info */}
      <motion.div
        className="flex-1 space-y-6 p-6 text-left md:text-left"
        initial={false}
      >
        {/* Band Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="/Logo/LOGO BANDTURAN MERAH (1).png"
            alt="The Bandturan Logo"
            className="h-20 md:h-28 object-contain"
          />
        </motion.div>

        <motion.h1
          className="text-5xl md:text-6xl font-bold tracking-tight"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { duration: 0.8, ease: "easeOut" },
          }}
        >
          THE BANDTURAN
          <motion.span
            className="text-lg md:text-xl text-red-500 font-semibold block mt-2"
            style={{ fontFamily: "'Poppins', sans-serif" }}
            initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
            animate={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: { duration: 0.8, ease: "easeOut", delay: 0.2 },
            }}
          >
            🎸 Rock N Roll • Bandung Selatan • Est. 2022
          </motion.span>
        </motion.h1>

        <motion.h2
          className="text-xl md:text-2xl text-muted-foreground mt-1"
          style={{ fontFamily: "'Poppins', sans-serif" }}
          initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { duration: 0.8, ease: "easeOut", delay: 0.3 },
          }}
        >
          "TURAN" - Mentalitas Kuat, Berjuang untuk Kemajuan
        </motion.h2>

        <motion.p
          className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-lg"
          style={{ fontFamily: "'Poppins', sans-serif" }}
          initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { duration: 0.8, ease: "easeOut", delay: 0.4 },
          }}
        >
          The Bandturan adalah band Rock N Roll asal Bandung Selatan yang berdiri pada 31 Juli 2022.
          Beranggotakan <strong className="text-red-500">Geri</strong> (Vokal), <strong className="text-red-500">Abay</strong> & <strong className="text-red-500">Luqman</strong> (Gitar),
          <strong className="text-red-500"> Fazri</strong> (Bass), dan <strong className="text-red-500">Genta</strong> (Drum).
          Nama "TURAN" melambangkan mentalitas kuat dan semangat untuk menjadi positif serta bermanfaat bagi banyak orang.
        </motion.p>

        <motion.div
          className="flex flex-wrap justify-center md:justify-start gap-3"
          initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { duration: 0.8, ease: "easeOut", delay: 0.5 },
          }}
        >
          <Badge className="text-xs bg-red-600 hover:bg-red-700 text-white px-4 py-2">
            🎤 Rock N Roll
          </Badge>
          <Badge className="text-xs bg-red-600 hover:bg-red-700 text-white px-4 py-2">
            🎵 Single: MANIPULATIF
          </Badge>
          <Badge className="text-xs bg-red-600 hover:bg-red-700 text-white px-4 py-2">
            🔥 5 Personil
          </Badge>
        </motion.div>

        {/* Social Links */}
        <motion.div
          className="flex flex-wrap gap-4 pt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <a
            href="https://instagram.com/thebandturan"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 
            rounded-full text-white text-sm font-medium hover:scale-105 transition-transform"
          >
            <Instagram size={16} />
            @thebandturan
          </a>
          <a
            href="https://wa.me/6283136100886"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-green-600 
            rounded-full text-white text-sm font-medium hover:scale-105 transition-transform"
          >
            <Phone size={16} />
            Hubungi Kami
          </a>
        </motion.div>
      </motion.div>

      {/* Right Section - Band Photo */}
      <motion.div
        className="flex-1 flex justify-center p-6"
        initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
        animate={{
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
        }}
        transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
      >
        <div className="relative group">
          {/* Glow effect */}
          <div className="absolute -inset-4 bg-gradient-to-r from-red-600 via-red-500 to-orange-500 
          rounded-2xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500"></div>

          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-2xl overflow-hidden shadow-2xl 
          border-4 border-red-600/30 group-hover:border-red-500/50 transition-all duration-500">
            <img
              src="https://storage.googleapis.com/thebandturan/BAHAN-BAHAN%20UNTUK%20WEB-20251207T063312Z-1-001/BAHAN-BAHAN%20UNTUK%20WEB/FOTO-FOTO/PERKENALAN%20APA%20ITU%20BANDTURAN/PERSONIL%20BAND.jpeg"
              alt="The Bandturan - Full Personil"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />

            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

            {/* Band name overlay */}
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-white font-bold text-lg" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                THE BANDTURAN
              </p>
              <p className="text-red-400 text-sm">Rock N Roll Band • Bandung</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
