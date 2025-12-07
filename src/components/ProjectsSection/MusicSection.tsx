"use client";

import { motion } from "framer-motion";
import { Play, Music, Heart, Share2 } from "lucide-react";
import { useState } from "react";

export const MusicSection = () => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
        >
            <section className="max-w-6xl mx-auto px-6 py-16">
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
                        <span className="text-red-500">MUSIK</span> KAMI
                    </h2>
                    <p className="text-muted-foreground text-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>
                        Dengarkan karya terbaru The Bandturan
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-orange-500 rounded-full mx-auto mt-4"></div>
                </motion.div>

                {/* Featured Song - MANIPULATIF */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="relative group"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    {/* Glow Effect */}
                    <div className="absolute -inset-4 bg-gradient-to-r from-red-600 via-orange-500 to-red-600 
          rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>

                    <div className="relative grid md:grid-cols-2 gap-8 bg-gradient-to-br from-card via-card to-card/80 
          rounded-3xl p-8 border border-border group-hover:border-red-500/30 transition-all duration-500 
          shadow-2xl overflow-hidden">

                        {/* Background Pattern */}
                        <div className="absolute inset-0 opacity-5">
                            <div className="absolute inset-0" style={{
                                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23dc2626' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                            }}></div>
                        </div>

                        {/* Left - Cover Art */}
                        <motion.div
                            className="relative"
                            animate={{ rotateY: isHovered ? 5 : 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl 
              border-4 border-red-600/20 group-hover:border-red-500/40 transition-all">
                                <img
                                    src="https://storage.googleapis.com/thebandturan/BAHAN-BAHAN%20UNTUK%20WEB-20251207T063312Z-1-001/BAHAN-BAHAN%20UNTUK%20WEB/FOTO-FOTO/COVER%20FOTO%20SONG%20MANIPULATIF/COVER%20MANIPULATIF.jpeg"
                                    alt="MANIPULATIF - The Bandturan"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />

                                {/* Play Overlay */}
                                <motion.div
                                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 
                  group-hover:opacity-100 transition-opacity duration-300"
                                    whileHover={{ scale: 1.05 }}
                                >
                                    <motion.div
                                        whileHover={{ scale: 1.2 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="w-20 h-20 rounded-full bg-red-600 flex items-center justify-center 
                    cursor-pointer shadow-2xl shadow-red-600/50"
                                    >
                                        <Play className="w-10 h-10 text-white ml-1" fill="white" />
                                    </motion.div>
                                </motion.div>

                                {/* Badge */}
                                <div className="absolute top-4 left-4">
                                    <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full 
                  uppercase tracking-wider shadow-lg">
                                        Single Terbaru
                                    </span>
                                </div>
                            </div>

                            {/* Vinyl Record Effect */}
                            <motion.div
                                animate={{ rotate: isHovered ? 360 : 0 }}
                                transition={{ duration: 3, repeat: isHovered ? Infinity : 0, ease: "linear" }}
                                className="absolute -right-8 top-1/2 -translate-y-1/2 w-48 h-48 rounded-full 
                bg-gradient-to-r from-gray-900 to-gray-800 hidden lg:block shadow-2xl -z-10"
                            >
                                <div className="absolute inset-4 rounded-full bg-gradient-to-r from-gray-800 to-gray-700"></div>
                                <div className="absolute inset-1/3 rounded-full bg-red-600"></div>
                                <div className="absolute inset-[42%] rounded-full bg-gray-900"></div>
                            </motion.div>
                        </motion.div>

                        {/* Right - Song Info */}
                        <div className="flex flex-col justify-center space-y-6 relative z-10">
                            <div>
                                <motion.span
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className="text-red-500 text-sm font-semibold uppercase tracking-widest"
                                    style={{ fontFamily: "'Poppins', sans-serif" }}
                                >
                                    The Bandturan • 2024
                                </motion.span>
                                <motion.h3
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 }}
                                    className="text-5xl md:text-6xl font-bold text-foreground mt-2"
                                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                                >
                                    MANIPULATIF
                                </motion.h3>
                            </div>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="text-muted-foreground leading-relaxed"
                                style={{ fontFamily: "'Poppins', sans-serif" }}
                            >
                                Lagu "Manipulatif" merupakan refleksi dari hubungan toksik dan pengaruh negatif
                                dalam situasi ketika seseorang atau sekelompok orang mencoba mengendalikan
                                orang lain untuk kepentingan pribadi. Lagu ini menggambarkan sosok manipulator
                                yang menggunakan senyum manisnya untuk mengendalikan orang lain.
                            </motion.p>

                            {/* Lyrics Preview */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="p-4 bg-gradient-to-r from-red-600/10 to-orange-500/10 rounded-xl 
                border-l-4 border-red-600"
                            >
                                <p
                                    className="text-sm italic text-muted-foreground"
                                    style={{ fontFamily: "'Poppins', sans-serif" }}
                                >
                                    "Dia datang dengan senyum manisnya, tapi hatinya dingin tak kenal simpati,
                                    pandai memutar memanipulasi kata, dia seperti predator siap memangsa..."
                                </p>
                                <p className="text-xs text-red-500 mt-2">— Lirik MANIPULATIF</p>
                            </motion.div>

                            {/* Action Buttons */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4 }}
                                className="flex flex-wrap gap-4 pt-4"
                            >
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 
                  text-white font-semibold rounded-full shadow-lg hover:shadow-red-500/30 transition-shadow"
                                    style={{ fontFamily: "'Poppins', sans-serif" }}
                                >
                                    <Play className="w-5 h-5" fill="white" />
                                    Dengarkan Sekarang
                                </motion.button>

                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex items-center gap-2 px-6 py-3 border border-red-600/50 
                  text-red-500 font-semibold rounded-full hover:bg-red-600/10 transition-colors"
                                    style={{ fontFamily: "'Poppins', sans-serif" }}
                                >
                                    <Share2 className="w-5 h-5" />
                                    Share
                                </motion.button>

                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="w-12 h-12 flex items-center justify-center rounded-full 
                  border border-border hover:border-red-500 hover:text-red-500 transition-colors"
                                >
                                    <Heart className="w-5 h-5" />
                                </motion.button>
                            </motion.div>

                            {/* Message */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 }}
                                className="pt-4 border-t border-border/50"
                            >
                                <p className="text-xs text-muted-foreground" style={{ fontFamily: "'Poppins', sans-serif" }}>
                                    <strong className="text-red-500">Pesan Lagu:</strong> "Kini aku bebas dari tipu dayamu" —
                                    Kesadaran akan manipulasi dan kemampuan untuk bebas dari tipu daya.
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>

                {/* Coming Soon */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className="mt-16 text-center"
                >
                    <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-card to-card/50 
          rounded-full border border-border">
                        <Music className="w-5 h-5 text-red-500 animate-pulse" />
                        <span className="text-muted-foreground" style={{ fontFamily: "'Poppins', sans-serif" }}>
                            Single baru akan segera hadir...
                        </span>
                    </div>
                </motion.div>
            </section>
        </motion.div>
    );
};
