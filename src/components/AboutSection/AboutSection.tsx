import { Separator } from "../lightswind/separator";
import { motion } from "framer-motion";
import { Music, Guitar, Mic, Zap } from "lucide-react";

export const AboutSection = () => {
  const highlights = [
    { icon: <Music className="w-6 h-6" />, label: "Rock N Roll", value: "Genre" },
    { icon: <Zap className="w-6 h-6" />, label: "31 Juli 2022", value: "Didirikan" },
    { icon: <Mic className="w-6 h-6" />, label: "5 Anggota", value: "Personil" },
    { icon: <Guitar className="w-6 h-6" />, label: "Bandung Selatan", value: "Asal" },
  ];

  return (
    <motion.div
      id="about"
      className="text-foreground max-w-7xl mx-auto w-full px-6 py-16 space-y-8"
      initial={{ opacity: 0, y: 50, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center md:text-left"
      >
        <h2
          className="text-4xl md:text-5xl font-bold mb-2"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          <span className="text-red-500">TENTANG</span> KAMI
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-orange-500 rounded-full mx-auto md:mx-0"></div>
      </motion.div>

      {/* Main Content */}
      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* Left - Description */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <p
            className="text-muted-foreground text-base leading-relaxed"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            <strong className="text-red-500">The Bandturan</strong> adalah band Rock N Roll asal Bandung Selatan
            yang berdiri pada <strong>31 Juli 2022</strong>. Beranggotakan <strong className="text-foreground">Geri</strong> (Vokal),
            <strong className="text-foreground"> Abay</strong> dan <strong className="text-foreground">Luqman</strong> (Gitar),
            <strong className="text-foreground"> Fazri</strong> (Bass), dan <strong className="text-foreground">Genta</strong> (Drum).
          </p>

          <p
            className="text-muted-foreground text-base leading-relaxed"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Nama <strong className="text-red-500">"Bandturan"</strong> diambil dari lakon <em>"BENTURAN"</em>.
            Kata <strong>"TURAN"</strong> berarti memiliki mentalitas yang kuat dan berjuang untuk kemajuan hidup.
            Nama ini mencerminkan semangat untuk menjadi kelompok atau individu yang positif serta berusaha
            menjadikan hidupnya bermanfaat bagi banyak orang.
          </p>

          <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-red-600/10 to-orange-500/10 
          rounded-xl border border-red-600/20">
            <Music className="w-10 h-10 text-red-500 flex-shrink-0" />
            <div>
              <p className="font-semibold text-foreground" style={{ fontFamily: "'Poppins', sans-serif" }}>
                Single Terbaru
              </p>
              <p className="text-2xl font-bold text-red-500" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                "MANIPULATIF"
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right - Highlights Grid */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 gap-4"
        >
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="p-6 bg-gradient-to-br from-card to-card/50 rounded-xl border border-border 
              hover:border-red-500/50 transition-all duration-300 text-center group cursor-default"
            >
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-red-600/10 flex items-center 
              justify-center text-red-500 group-hover:bg-red-500 group-hover:text-white transition-colors">
                {item.icon}
              </div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">{item.value}</p>
              <p className="font-bold text-lg text-foreground" style={{ fontFamily: "'Poppins', sans-serif" }}>
                {item.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Quote Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="relative mt-12 p-8 bg-gradient-to-r from-red-600/5 via-transparent to-orange-500/5 
        rounded-2xl border border-red-600/10"
      >
        <div className="absolute -top-4 left-8">
          <span className="text-6xl text-red-500/30" style={{ fontFamily: "'Rock Salt', cursive" }}>"</span>
        </div>
        <blockquote
          className="text-xl md:text-2xl text-center text-muted-foreground italic pt-4"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          Kami ingin menciptakan nada dan menghasilkan senyuman untuk para pendengar.
          Band dengan ambisi tinggi untuk mencapai mimpi.
        </blockquote>
        <p className="text-center mt-4 text-red-500 font-semibold">— The Bandturan</p>
      </motion.div>

      <Separator className="mt-8" />
    </motion.div>
  );
};
